import "server-only";
import { z } from "zod";

const localHosts = new Set(["localhost", "127.0.0.1", "[::1]"]);
const originSchema = z.string().transform((value, ctx) => {
  try {
    const url = new URL(value);
    if (
      (url.protocol !== "https:" &&
        !(url.protocol === "http:" && localHosts.has(url.hostname))) ||
      url.username ||
      url.password ||
      url.pathname !== "/" ||
      url.search ||
      url.hash
    )
      throw new Error();
    return url.origin;
  } catch {
    ctx.addIssue({
      code: "custom",
      message: "Use an HTTPS origin, or HTTP localhost.",
    });
    return z.NEVER;
  }
});
const configSchema = z.object({
  apiKey: z.string().trim().min(1),
  from: z.email(),
  to: z.email(),
  redisUrl: z.url().refine((value) => {
    try {
      const url = new URL(value);
      return (
        url.protocol === "https:" &&
        !url.username &&
        !url.password &&
        url.pathname === "/" &&
        !url.search &&
        !url.hash
      );
    } catch {
      return false;
    }
  }),
  redisToken: z.string().trim().min(1),
  turnstileSecret: z.string().trim().min(1),
  turnstileSiteKey: z.string().trim().min(1),
  origins: z.array(originSchema).min(1),
});
export type ContactConfig = z.infer<typeof configSchema>;

export function getContactConfig(): ContactConfig | null {
  const result = configSchema.safeParse({
    apiKey: process.env.RESEND_API_KEY,
    from: process.env.CONTACT_EMAIL_FROM,
    to: process.env.CONTACT_EMAIL_TO,
    redisUrl: process.env.UPSTASH_REDIS_REST_URL,
    redisToken: process.env.UPSTASH_REDIS_REST_TOKEN,
    turnstileSecret: process.env.TURNSTILE_SECRET_KEY,
    turnstileSiteKey: process.env.TURNSTILE_SITE_KEY,
    origins: process.env.CONTACT_ALLOWED_ORIGINS?.split(",").map((origin) =>
      origin.trim(),
    ),
  });
  if (!result.success) return null;
  const config = result.data;
  const isPublic = config.origins.some(
    (origin) => !localHosts.has(new URL(origin).hostname),
  );
  // Sandbox senders and Turnstile test keys must never activate a public form.
  if (
    isPublic &&
    (config.from.endsWith("@resend.dev") ||
      /^[123]x0/.test(config.turnstileSiteKey) ||
      /^[123]x0/.test(config.turnstileSecret))
  )
    return null;
  return config;
}
