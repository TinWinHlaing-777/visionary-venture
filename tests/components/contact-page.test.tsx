import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ContactPage from "@/app/(marketing)/contact/page";
import { services } from "@/content/services";
import { resolveCustomPackage } from "@/features/pricing/lib/customPackage";

describe("Contact reference page", () => {
  it("preserves complete reference content with an editable nine-field enquiry form", async () => {
    render(await ContactPage({ searchParams: Promise.resolve({}) }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Let's Explore Your Next Opportunity.",
    );
    const form = screen.getByRole("form", {
      name: "Business enquiry form",
    });
    expect(within(form).getAllByRole("textbox")).toHaveLength(7);
    expect(within(form).getAllByRole("combobox")).toHaveLength(2);
    expect(within(form).getByRole("checkbox")).toBeEnabled();
    expect(
      within(form).getByRole("button", { name: "Submit Enquiry" }),
    ).toBeDisabled();
    expect(within(form).getByRole("status")).toHaveTextContent(
      "Sending is not available yet.",
    );
    expect(
      screen.queryByText(/Submissions are stored/),
    ).not.toBeInTheDocument();
    expect(form).toHaveAttribute("action", "/api/contact");
    expect(form).toHaveAttribute("method", "post");
    expect(screen.getByRole("link", { name: "View profile" })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/tin-win-hlaing-9a7845218/",
    );
    expect(screen.getByText("$399 / project")).toBeVisible();
    expect(screen.getByText("$1,099 / month")).toBeVisible();
    expect(
      within(
        screen.getByRole("list", { name: "What happens next" }),
      ).getAllByRole("listitem"),
    ).toHaveLength(4);
    expect(
      within(
        screen.getByRole("list", { name: "Common enquiry questions" }),
      ).getAllByRole("listitem"),
    ).toHaveLength(4);
    expect(
      screen.getByRole("link", { name: "Compare packages" }),
    ).toHaveAttribute("href", "/pricing");
    expect(
      screen.getByRole("link", { name: "Privacy Policy" }),
    ).toHaveAttribute("href", "/privacy");
  });

  it("keeps the complete largest custom brief visible while respecting the details limit", async () => {
    const scope = services.map((service) => service.id);
    const brief = resolveCustomPackage(scope, "monthly");
    render(
      await ContactPage({
        searchParams: Promise.resolve({
          package: "custom",
          scope,
          cadence: "monthly",
        }),
      }),
    );
    const selection = screen.getByRole("region", {
      name: "Custom package selection",
    });
    for (const service of services)
      expect(selection).toHaveTextContent(service.title);
    expect(
      screen.getByRole("combobox", { name: "Preferred package *" }),
    ).toHaveValue("Custom");
    expect(screen.getByLabelText("Additional details")).toHaveValue(
      brief.length <= 500 ? brief : "",
    );
    expect(screen.getByLabelText("Additional details")).toHaveAttribute(
      "maxlength",
      "500",
    );
    expect(selection.textContent).toContain(
      "Deliverables, timing and fees are confirmed in a written scope before work begins.",
    );
  });
});
