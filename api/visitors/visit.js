import { recordVisitorSession } from "../../lib/visitor-counter.js";

export default async function handler(request, response) {
  response.setHeader("Cache-Control", "no-store");

  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed." });
  }

  const sessionId = request.body && request.body.sessionId;
  if (typeof sessionId !== "string" || sessionId.trim().length === 0 || sessionId.length > 128) {
    return response.status(400).json({ error: "Invalid visitor session." });
  }

  try {
    const count = await recordVisitorSession(sessionId);
    return response.status(200).json({ count });
  } catch (error) {
    console.error("Could not record website visit.", error);
    return response.status(503).json({ error: "Visit counter is unavailable." });
  }
}
