import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomeContactSection } from "@/features/contact/components/HomeContactSection";

describe("homepage contact preview", () => {
  it("preserves the supplied enquiry fields and clearly keeps delivery unavailable", () => {
    render(<HomeContactSection />);
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Let's Explore Your Next Opportunity.",
      }),
    ).toBeVisible();
    const form = screen.getByRole("form", {
      name: "Business enquiry form",
    });
    for (const label of [
      "Full name *",
      "Business email *",
      "Company or brand *",
      "Website URL",
      "Industry *",
      "Preferred package *",
      "Primary business challenge *",
      "Business objective *",
      "Additional details",
    ]) {
      expect(within(form).getByLabelText(label, { exact: true })).toBeEnabled();
    }
    expect(within(form).getByLabelText("Business email *")).toHaveAttribute(
      "type",
      "email",
    );
    expect(within(form).getByLabelText("Website URL")).toHaveAttribute(
      "placeholder",
      "https://",
    );
    const industry = within(form).getByRole("combobox", { name: "Industry *" });
    expect(
      within(industry)
        .getAllByRole("option")
        .map((option) => option.textContent),
    ).toEqual([
      "Select industry",
      "Fashion & Apparel",
      "Beauty & Personal Care",
      "Lifestyle & Home",
      "Food & Beverage",
      "General E-commerce / Retail",
      "Professional Services",
      "Other",
    ]);
    const packages = within(form).getByRole("combobox", {
      name: "Preferred package *",
    });
    expect(
      within(packages)
        .getAllByRole("option")
        .map((option) => option.textContent),
    ).toEqual([
      "Select package",
      "Free",
      "Pro ($399/project)",
      "Plus ($1,099/month)",
      "Custom",
    ]);
    expect(within(form).getByLabelText("Additional details")).toHaveAttribute(
      "maxlength",
      "500",
    );
    expect(within(form).getByText("0/500")).toBeVisible();
    expect(within(form).getByRole("checkbox")).toBeEnabled();
    expect(
      within(form).getByRole("button", { name: "Submit Enquiry" }),
    ).toBeDisabled();
    expect(within(form).getByRole("status")).toHaveTextContent(
      "Sending is not available yet. No payment is taken through this website.",
    );
    expect(
      screen.queryByText(/Submissions are stored in the built-in Forms panel/),
    ).not.toBeInTheDocument();
    expect(screen.getByText(/Prefer to start small/)).toHaveTextContent(
      "Prefer to start small? Choose Free as your package to request a Growth Snapshot — no obligation to purchase.",
    );
    expect(
      screen.getByRole("link", { name: "Full contact page" }),
    ).toHaveAttribute("href", "/contact");
  });
});
