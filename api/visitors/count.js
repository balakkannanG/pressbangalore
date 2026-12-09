import { getTotalVisitorCount } from "../../lib/visitor-counter.js";

export default async function handler(request, response) {
  response.setHeader("Cache-Control", "no-store");

  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).json({ error: "Method not allowed." });
  }

  try {
    const count = await getTotalVisitorCount();
    return response.status(200).json({ count });
  } catch (error) {
    console.error("Could not load website visit count.", error);
    return response.status(503).json({ error: "Visit counter is unavailable." });
  }
}
