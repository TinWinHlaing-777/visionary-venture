import { submitContact } from "@/features/contact/server/submitContact";
import { PayloadTooLargeError, readJsonBody } from "@/lib/server/readJsonBody";
import { getContactConfig } from "@/features/contact/server/contactConfig";

export const runtime = "nodejs";
// Allow the sequential verification, limiter and email deadlines to complete.
export const maxDuration = 30;

const MAX_BODY_BYTES = 32_768;
const headers = { "Cache-Control": "no-store" };

export async function GET() {
  const config = getContactConfig();
  return Response.json(
    { available: Boolean(config), siteKey: config?.turnstileSiteKey ?? null },
    { headers },
  );
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  // Next may normalize request.url to its internal hostname. Compare against
  // the HTTP Host that the browser used; the configured origin allowlist is
  // independently enforced before any external service or email call.
  let sameHost = false;
  if (origin) {
    try {
      const parsed = new URL(origin);
      sameHost =
        parsed.origin === origin &&
        ["http:", "https:"].includes(parsed.protocol) &&
        parsed.host ===
          (request.headers.get("host") ?? new URL(request.url).host);
    } catch {
      /* Invalid Origin is rejected below. */
    }
  }
  if (
    !origin ||
    !sameHost ||
    request.headers.get("sec-fetch-site") === "cross-site"
  ) {
    return Response.json(
      { error: "Origin not allowed." },
      { status: 403, headers },
    );
  }
  if (
    request.headers.get("content-type")?.split(";")[0].trim() !==
    "application/json"
  ) {
    return Response.json(
      { error: "Use application/json." },
      { status: 415, headers },
    );
  }
  try {
    const result = await submitContact(
      await readJsonBody(request, MAX_BODY_BYTES),
      origin,
    );
    return Response.json(result.body, {
      status: result.status,
      headers: {
        ...headers,
        ...("retryAfter" in result
          ? { "Retry-After": String(result.retryAfter) }
          : {}),
      },
    });
  } catch (error) {
    if (error instanceof PayloadTooLargeError) {
      return Response.json(
        { error: "Payload too large." },
        { status: 413, headers },
      );
    }
    return Response.json(
      { error: "Unable to process the request." },
      { status: 400, headers },
    );
  }
}
