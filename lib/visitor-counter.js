import { createHash } from "node:crypto";

const totalKey = "pressbangalore:website-visits";
const sessionsKey = "pressbangalore:website-visit-sessions";
const startingCount = 52000;

const incrementOnceScript = `
  local current = tonumber(redis.call("GET", KEYS[2]) or "0") or 0
  if current < tonumber(ARGV[2]) then
    redis.call("SET", KEYS[2], ARGV[2])
  end
  if redis.call("SADD", KEYS[1], ARGV[1]) == 1 then
    return redis.call("INCR", KEYS[2])
  end
  return tonumber(redis.call("GET", KEYS[2]) or "0")
`;

const getTotalScript = `
  local current = tonumber(redis.call("GET", KEYS[1]) or "0") or 0
  if current < tonumber(ARGV[1]) then
    redis.call("SET", KEYS[1], ARGV[1])
  end
  return redis.call("GET", KEYS[1])
`;

const runRedisCommand = async (command) => {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new Error("Visitor counter Redis is not configured.");

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
  });
  if (!response.ok) throw new Error(`Redis request failed with ${response.status}.`);

  const result = await response.json();
  if (result.error) throw new Error("Redis rejected the visitor counter request.");
  return result.result;
};

export const recordVisitorSession = async (sessionId) => {
  const sessionHash = createHash("sha256").update(sessionId).digest("hex");
  const count = await runRedisCommand([
    "EVAL",
    incrementOnceScript,
    "2",
    sessionsKey,
    totalKey,
    sessionHash,
    String(startingCount),
  ]);
  const numericCount = Number(count);
  if (!Number.isSafeInteger(numericCount) || numericCount < 0) {
    throw new Error("Redis returned an invalid visitor count.");
  }
  return numericCount;
};

export const getTotalVisitorCount = async () => {
  const count = await runRedisCommand([
    "EVAL",
    getTotalScript,
    "1",
    totalKey,
    String(startingCount),
  ]);
  const numericCount = Number(count);
  if (!Number.isSafeInteger(numericCount) || numericCount < 0) {
    throw new Error("Redis returned an invalid visitor count.");
  }
  return numericCount;
};
