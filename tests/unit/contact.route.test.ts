import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/contact/route";
import { validSubmission as valid } from "../fixtures/contact";

function request(body: string, headers: Record<string, string> = {}) {
  return new Request("https://example.com/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "https://example.com",
      ...headers,
    },
    body,
  });
}

describe("contact endpoint", () => {
  it("handles Next's internal hostname normalization without blocking the browser host", async () => {
    const response = await POST(
      new Request("http://localhost:3100/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          host: "127.0.0.1:3100",
          origin: "http://127.0.0.1:3100",
        },
        body: JSON.stringify(valid),
      }),
    );
    expect(response.status).toBe(503);
  });
  it("never reports delivery for valid input", async () => {
    const response = await POST(request(JSON.stringify(valid)));
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({
      error: "Message delivery is not configured.",
    });
  });
  it("rejects malformed JSON", async () => {
    expect((await POST(request("{"))).status).toBe(400);
  });
  it("rejects invalid fields", async () => {
    expect((await POST(request("{}"))).status).toBe(422);
  });
  it("bounds bodies without trusting content-length", async () => {
    expect(
      (await POST(request(JSON.stringify({ message: "a".repeat(33_000) }))))
        .status,
    ).toBe(413);
  });
  it("rejects unsupported media types", async () => {
    expect(
      (await POST(request("text", { "content-type": "text/plain" }))).status,
    ).toBe(415);
  });
  it("rejects cross-origin requests", async () => {
    expect(
      (await POST(request("{}", { origin: "https://elsewhere.example" })))
        .status,
    ).toBe(403);
  });
});
