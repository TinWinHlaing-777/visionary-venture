import { afterEach, describe, expect, it, vi } from "vitest";
import { GET, POST } from "@/app/api/contact/route";
import { getContactConfig } from "@/features/contact/server/contactConfig";
import { validSubmission } from "../fixtures/contact";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});
function configure() {
  for (const [key, value] of Object.entries({
    RESEND_API_KEY: "test-resend-secret",
    CONTACT_EMAIL_FROM: "enquiries@example.com",
    CONTACT_EMAIL_TO: "owner@example.com",
    CONTACT_ALLOWED_ORIGINS: "https://example.com",
    UPSTASH_REDIS_REST_URL: "https://redis.example.com",
    UPSTASH_REDIS_REST_TOKEN: "test-redis-secret",
    TURNSTILE_SECRET_KEY: "test-turnstile-secret",
    TURNSTILE_SITE_KEY: "public-site-key",
  }))
    vi.stubEnv(key, value);
}
function request(
  body: unknown = validSubmission,
  origin = "https://example.com",
) {
  return new Request("https://example.com/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", origin },
    body: JSON.stringify(body),
  });
}
function services({
  challenge = { success: true, hostname: "example.com", action: "contact" },
  limit = [1, 0],
  emailStatus = 200,
  emailBody = { id: "provider-id" },
} = {}) {
  const fetcher = vi.fn(async (url: string | URL | Request) => {
    const target = String(url);
    if (target.includes("siteverify")) return Response.json(challenge);
    if (target.includes("redis.example.com"))
      return Response.json({ result: limit });
    if (target.includes("api.resend.com"))
      return Response.json(emailBody, { status: emailStatus });
    throw new Error("Unexpected service");
  });
  vi.stubGlobal("fetch", fetcher);
  return fetcher;
}
describe("protected Resend delivery", () => {
  it.each([
    "",
    "invalid",
    "http://redis.example.com",
    "https://user:password@redis.example.com",
  ])(
    "treats invalid Redis settings as unavailable without throwing: %s",
    async (url) => {
      configure();
      vi.stubEnv("UPSTASH_REDIS_REST_URL", url);
      expect(getContactConfig()).toBeNull();
      expect(await (await GET()).json()).toEqual({
        available: false,
        siteKey: null,
      });
    },
  );
  it("only exposes availability and the public site key", async () => {
    configure();
    const response = await GET();
    expect(await response.json()).toEqual({
      available: true,
      siteKey: "public-site-key",
    });
    expect(response.headers.get("cache-control")).toBe("no-store");
  });
  it("sends all requirements to the configured owner with the customer as Reply-To", async () => {
    configure();
    const fetcher = services();
    const response = await POST(request());
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true });
    const calls = fetcher.mock.calls as unknown as [string, RequestInit][];
    const email = calls.find(([url]) => url.includes("resend"))![1];
    const payload = JSON.parse(String(email.body)) as {
      to: string[];
      from: string;
      reply_to: string;
      text: string;
      subject: string;
    };
    expect(payload.to).toEqual(["owner@example.com"]);
    expect(payload.from).toBe("Visionary Venture <enquiries@example.com>");
    expect(payload.reply_to).toBe(validSubmission.email);
    for (const field of [
      "company",
      "website",
      "challenge",
      "objective",
      "details",
      "context",
    ] as const)
      expect(payload.text).toContain(validSubmission[field]);
    expect(payload.text).toContain("Privacy notice consent: Agreed");
    expect(new Headers(email.headers).get("Idempotency-Key")).toMatch(
      /^contact\/.+\/[a-f0-9]{64}$/,
    );
    const redis = calls.find(([url]) => url.includes("redis"))![1];
    expect(String(redis.body)).not.toContain(validSubmission.email);
    expect(String(redis.body)).not.toContain(validSubmission.details);
  });
  it.each([
    { success: false, hostname: "example.com", action: "contact" },
    { success: true, hostname: "evil.example", action: "contact" },
    { success: true, hostname: "example.com", action: "login" },
  ])("never sends after invalid verification %o", async (challenge) => {
    configure();
    const fetcher = services({ challenge });
    expect((await POST(request())).status).toBe(422);
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
  it.each([
    [0, 120, 429],
    [-1, 300, 422],
  ])(
    "blocks rate limits and replayed tokens",
    async (code, seconds, status) => {
      configure();
      const fetcher = services({ limit: [code, seconds] });
      const response = await POST(request());
      expect(response.status).toBe(status);
      expect(response.headers.get("retry-after")).toBe(String(seconds));
      expect(fetcher).toHaveBeenCalledTimes(2);
    },
  );
  it.each([400, 429, 500])(
    "does not claim success on Resend failure %i",
    async (emailStatus) => {
      configure();
      services({ emailStatus });
      const response = await POST(request());
      expect(response.status).toBe(502);
      expect(await response.json()).not.toHaveProperty("success");
    },
  );
  it("fails closed if the shared limiter is unavailable", async () => {
    configure();
    const fetcher = services();
    fetcher.mockImplementation(async (url) => {
      if (String(url).includes("siteverify"))
        return Response.json({
          success: true,
          hostname: "example.com",
          action: "contact",
        });
      throw new Error("Service unavailable");
    });
    expect((await POST(request())).status).toBe(503);
    expect(fetcher).toHaveBeenCalledTimes(2);
  });
  it("rejects honeypots and missing consent before external calls", async () => {
    configure();
    const fetcher = services();
    for (const body of [
      { ...validSubmission, website_alt: "bot" },
      { ...validSubmission, consent: false },
    ])
      expect((await POST(request(body))).status).toBe(422);
    expect(fetcher).not.toHaveBeenCalled();
  });
  it("rejects missing, cross-site and unapproved origins", async () => {
    configure();
    const fetcher = services();
    expect((await POST(request(validSubmission, ""))).status).toBe(403);
    expect(
      (await POST(request(validSubmission, "https://elsewhere.example")))
        .status,
    ).toBe(403);
    vi.stubEnv("CONTACT_ALLOWED_ORIGINS", "https://approved.example");
    expect((await POST(request())).status).toBe(403);
    expect(fetcher).not.toHaveBeenCalled();
  });
  it("keeps sandbox senders and dummy challenges off a public site", () => {
    configure();
    vi.stubEnv("CONTACT_EMAIL_FROM", "onboarding@resend.dev");
    expect(getContactConfig()).toBeNull();
    vi.stubEnv("CONTACT_EMAIL_FROM", "enquiries@example.com");
    vi.stubEnv("TURNSTILE_SITE_KEY", "1x00000000000000000000AA");
    expect(getContactConfig()).toBeNull();
  });
});
