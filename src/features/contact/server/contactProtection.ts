import "server-only";
import { createHmac } from "node:crypto";
import { z } from "zod";
import type { ContactConfig } from "@/features/contact/server/contactConfig";

export function privateDigest(config: ContactConfig, value: string) {
  return createHmac("sha256", config.redisToken).update(value).digest("hex");
}
export async function verifyContactChallenge(
  config: ContactConfig,
  token: string,
  origin: string,
): Promise<boolean> {
  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: config.turnstileSecret, response: token }),
      cache: "no-store",
      signal: AbortSignal.timeout(5_000),
    },
  );
  if (!response.ok) return false;
  const result = z
    .object({ success: z.boolean(), hostname: z.string(), action: z.string() })
    .safeParse(await response.json());
  return (
    result.success &&
    result.data.success &&
    result.data.action === "contact" &&
    result.data.hostname === new URL(origin).hostname
  );
}

// Atomic across instances: 3 verified attempts/email/15min, 100/hour total,
// plus a one-use token. Only keyed hashes and counters reach Redis.
const limitScript = `
if redis.call('EXISTS', KEYS[3]) == 1 then return {-1, 300} end
for i = 1, 2 do
  local count = tonumber(redis.call('GET', KEYS[i]) or '0')
  if count >= tonumber(ARGV[i]) then return {0, math.max(redis.call('TTL', KEYS[i]), 1)} end
end
redis.call('SET', KEYS[3], '1', 'EX', 300)
for i = 1, 2 do
  local count = redis.call('INCR', KEYS[i])
  if count == 1 then redis.call('EXPIRE', KEYS[i], ARGV[i + 2]) end
end
return {1, 0}`;

export async function limitContact(
  config: ContactConfig,
  email: string,
  token: string,
): Promise<{ allowed: boolean; retryAfter: number; replay: boolean }> {
  const response = await fetch(config.redisUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.redisToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify([
      "EVAL",
      limitScript,
      3,
      `contact:v1:email:${privateDigest(config, email.toLowerCase())}`,
      "contact:v1:global",
      `contact:v1:token:${privateDigest(config, token)}`,
      3,
      100,
      900,
      3600,
    ]),
    cache: "no-store",
    signal: AbortSignal.timeout(3_000),
  });
  if (!response.ok) throw new Error("Contact protection unavailable");
  const parsed = z
    .object({ result: z.tuple([z.number().int(), z.number().int()]) })
    .safeParse(await response.json());
  if (!parsed.success || ![-1, 0, 1].includes(parsed.data.result[0]))
    throw new Error("Invalid protection response");
  return {
    allowed: parsed.data.result[0] === 1,
    retryAfter: Math.max(1, parsed.data.result[1]),
    replay: parsed.data.result[0] === -1,
  };
}
