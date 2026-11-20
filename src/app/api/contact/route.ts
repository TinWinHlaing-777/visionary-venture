import { submitContact } from "@/features/contact/server/submitContact";
import { PayloadTooLargeError, readJsonBody } from "@/lib/server/readJsonBody";

const MAX_BODY_BYTES = 32_768;
const headers = { "Cache-Control": "no-store" };

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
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
    const result = submitContact(await readJsonBody(request, MAX_BODY_BYTES));
    return Response.json(result.body, { status: result.status, headers });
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
