import { createServer } from "node:http";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, extname, join, normalize } from "node:path";

const isProduction =
  process.env.NODE_ENV === "production" || process.argv.includes("--production");
const port = Number(process.env.PORT || 5173);
const startingVisitCount = 52000;
const visitDataPath =
  process.env.VISIT_COUNT_FILE ||
  join(process.cwd(), "data", "visitor-count.json");
const visitedSessions = new Set();
let totalVisits = startingVisitCount;
let visitQueue = Promise.resolve();

const json = (response, status, body) => {
  response.writeHead(status, {
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
  });
  response.end(JSON.stringify(body));
};

const loadVisitCount = async () => {
  try {
    const savedData = JSON.parse(await readFile(visitDataPath, "utf8"));
    if (!Number.isSafeInteger(savedData.totalVisits) || savedData.totalVisits < 0) {
      throw new Error("Saved visit count is invalid");
    }
    if (!Array.isArray(savedData.visitedSessions)) {
      throw new Error("Saved visit sessions are invalid");
    }
    totalVisits = Math.max(savedData.totalVisits, startingVisitCount);
    for (const sessionId of savedData.visitedSessions) {
      if (typeof sessionId === "string") visitedSessions.add(sessionId);
    }
    if (totalVisits !== savedData.totalVisits) {
      await saveVisitCount(totalVisits, [...visitedSessions]);
    }
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    await mkdir(dirname(visitDataPath), { recursive: true });
    await saveVisitCount(startingVisitCount, []);
  }
};

const saveVisitCount = async (count, sessions) => {
  await writeFile(
    visitDataPath,
    JSON.stringify({
      totalVisits: count,
      visitedSessions: sessions,
    }),
    "utf8",
  );
};

const recordVisit = (sessionId) => {
  const operation = visitQueue.then(async () => {
    if (visitedSessions.has(sessionId)) return totalVisits;

    const updatedCount = totalVisits + 1;
    const updatedSessions = [...visitedSessions, sessionId];
    await saveVisitCount(updatedCount, updatedSessions);
    visitedSessions.add(sessionId);
    totalVisits = updatedCount;
    return totalVisits;
  });
  visitQueue = operation.catch(() => undefined);
  return operation;
};

const readJsonBody = (request) =>
  new Promise((resolve, reject) => {
    let body = "";
    request.setEncoding("utf8");
    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 2048) request.destroy();
    });
    request.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
  });

const mimeTypes = {
  ".css": "text/css",
  ".html": "text/html",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "text/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

let vite;
if (!isProduction) {
  const { createServer: createViteServer } = await import("vite");
  vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "spa",
  });
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url || "/", `http://${request.headers.host}`);

  if (url.pathname === "/api/visitors/visit" && request.method === "POST") {
    let sessionId;
    try {
      ({ sessionId } = await readJsonBody(request));
      if (typeof sessionId !== "string" || !sessionId.trim()) {
        json(response, 400, { error: "sessionId is required" });
        return;
      }
    } catch {
      json(response, 400, { error: "Invalid JSON" });
      return;
    }

    try {
      const count = await recordVisit(sessionId.slice(0, 128));
      json(response, 200, { count });
    } catch (error) {
      console.error("Could not save website visit count.", error);
      json(response, 500, { error: "Could not record the visit" });
    }
    return;
  }

  if (url.pathname === "/api/visitors/count" && request.method === "GET") {
    json(response, 200, { count: totalVisits });
    return;
  }

  if (url.pathname.startsWith("/api/")) {
    json(response, 404, { error: "Not found" });
    return;
  }

  if (!isProduction) {
    vite.middlewares(request, response);
    return;
  }

  try {
    const relativePath = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
    const safePath = normalize(relativePath).replace(/^(\.\.(\/|\\|$))+/, "");
    let filePath = join(process.cwd(), "dist", safePath);
    let fileStat = await stat(filePath);

    if (!fileStat.isFile()) throw new Error("Not a file");

    const content = await readFile(filePath);
    response.writeHead(200, {
      "Content-Type": mimeTypes[extname(filePath).toLowerCase()] || "application/octet-stream",
      "Cache-Control": extname(filePath) === ".html" ? "no-cache" : "public, max-age=31536000",
    });
    response.end(content);
  } catch {
    try {
      const indexPath = join(process.cwd(), "dist", "index.html");
      const content = await readFile(indexPath);
      response.writeHead(200, {
        "Content-Type": "text/html",
        "Cache-Control": "no-cache",
      });
      response.end(content);
    } catch {
      response.writeHead(404, { "Content-Type": "text/plain" });
      response.end("Build not found. Run npm run build first.");
    }
  }
});

await loadVisitCount();

server.listen(port, () => {
  console.log(`Press Bangalore is running at http://localhost:${port}`);
});
