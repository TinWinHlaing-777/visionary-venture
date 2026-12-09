import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FAQSection } from "@/features/faq/components/FAQSection";

describe("homepage FAQ", () => {
  it("preserves the supplied questions, original answers and draft resource links", () => {
    render(<FAQSection />);
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Questions, Answered Honestly.",
      }),
    ).toBeVisible();
    for (const question of [
      "What happens after I request a Free Growth Snapshot?",
      "What is the difference between Pro and Plus?",
      "Do you implement recommendations?",
      "Do you guarantee business growth or revenue increases?",
      "What information do you need from my business?",
      "Can I request a customized engagement?",
      "Where are you based, and do you work with businesses outside Myanmar?",
      "How do you handle confidential information?",
    ])
      expect(screen.getByText(question, { exact: true })).toBeVisible();
    expect(screen.getAllByRole("group")).toHaveLength(8);
    expect(
      screen.getByText(
        "We review your enquiry, confirm the website or storefront to assess, and prepare a one-page summary with three priority opportunities and suggested next steps. There is no obligation to purchase anything.",
      ),
    ).toBeVisible();
    expect(
      screen.getByText(
        "Information you share is used only to deliver the agreed work. Formal privacy and confidentiality terms are being finalized and will be published before launch.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Compare packages in detail" }),
    ).toHaveAttribute("href", "/pricing");
    expect(
      screen.getByRole("link", { name: "Privacy Policy (draft)" }),
    ).toHaveAttribute("href", "/privacy");
    expect(
      screen.getByRole("link", { name: "Terms of Service (draft)" }),
    ).toHaveAttribute("href", "/terms");
  });
});
