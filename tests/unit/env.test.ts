import { describe, expect, it } from "vitest";
import { parseSiteUrl } from "@/lib/env";

describe("canonical origin configuration", () => {
  it("allows an unset origin without fabricating a domain", () => {
    expect(parseSiteUrl("")).toBeUndefined();
  });
  it("accepts an HTTPS origin", () => {
    expect(parseSiteUrl("https://example.com")?.origin).toBe(
      "https://example.com",
    );
  });
  it.each([
    "http://example.com",
    "https://example.com/path",
    "https://user:pass@example.com",
    "invalid",
    "https://example.com?q=1",
  ])("rejects invalid origin %s", (value) => {
    expect(() => parseSiteUrl(value)).toThrow();
  });
});
