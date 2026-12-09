import { describe, expect, it } from "vitest";
import { contactSchema } from "@/features/contact/schemas/contact.schema";
import { validContact } from "../fixtures/contact";

describe("business enquiry contract", () => {
  it("trims valid input", () => {
    expect(
      contactSchema.parse({ ...validContact, name: " Test Person " }).name,
    ).toBe("Test Person");
  });
  it.each([
    { email: "invalid" },
    { name: " " },
    { company: "" },
    { challenge: "hi" },
    { objective: "no" },
    { details: "a".repeat(501) },
    { website: "javascript:alert(1)" },
    { website: "https://user:pass@example.com" },
    { industry: "Invented option" },
    { package: "Unknown" },
    { consent: false },
    { email: "person@example.com\r\nBcc:evil@example.com" },
    { name: "Test\r\nPerson" },
    { unknownField: "unexpected" },
  ])("rejects invalid fields: %o", (fields) => {
    expect(
      contactSchema.safeParse({ ...validContact, ...fields }).success,
    ).toBe(false);
  });
});
