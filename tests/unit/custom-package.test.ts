import { describe, expect, it } from "vitest";
import { resolveCustomPackage } from "@/features/pricing/lib/customPackage";

describe("custom package query resolution", () => {
  it("deduplicates known IDs in canonical service order", () => {
    const result = resolveCustomPackage(
      [
        "digital-growth-strategy",
        "digital-business-analysis",
        "digital-growth-strategy",
      ],
      "project",
    );
    expect(result).toContain(
      "• Digital Business Analysis\n• Digital Growth Strategy",
    );
    expect(result.match(/• Digital Growth Strategy/g)).toHaveLength(1);
    expect(result).toContain("Preferred engagement: A one-time project");
  });

  it.each([
    [undefined, undefined],
    ["<script>untrusted</script>", "untrusted"],
    [{ untrusted: "value" }, ["project", "monthly"]],
    [Array.from({ length: 7 }, () => "digital-growth-strategy"), "unknown"],
  ])(
    "uses a neutral brief for absent, unknown or excessive query values",
    (scope, cadence) => {
      const result = resolveCustomPackage(scope, cadence);
      expect(result).toContain("To be agreed during the initial conversation.");
      expect(result).toContain("Preferred engagement: Help me decide");
      expect(result).not.toMatch(/untrusted|<script>|•/);
    },
  );

  it("narrows mixed arrays without reflecting arbitrary input", () => {
    const result = resolveCustomPackage(
      [null, {}, "injected", "digital-business-analysis"],
      "monthly",
    );
    expect(result).toContain("• Digital Business Analysis");
    expect(result).toContain("Ongoing monthly support");
    expect(result).not.toContain("injected");
  });
});
