import { describe, expect, it } from "vitest";
import { contactSchema } from "@/features/contact/schemas/contact.schema";

export const validContact = {
  name: "Test Person",
  email: "test@example.com",
  subject: "Website inquiry",
  message: "A development message with sufficient detail.",
};

describe("provisional contact contract", () => {
  it("trims valid input", () => {
    expect(
      contactSchema.parse({ ...validContact, name: " Test Person " }).name,
    ).toBe("Test Person");
  });
  it.each([
    { email: "invalid" },
    { name: " " },
    { subject: "hi" },
    { message: "short" },
    { message: "a".repeat(5001) },
    { unknownField: "unexpected" },
  ])("rejects invalid fields: %o", (fields) => {
    expect(
      contactSchema.safeParse({ ...validContact, ...fields }).success,
    ).toBe(false);
  });
});
