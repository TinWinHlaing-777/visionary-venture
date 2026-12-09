import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import PricingPage from "@/app/(marketing)/pricing/page";
import ContactPage from "@/app/(marketing)/contact/page";
import { CustomPackageBuilder } from "@/features/pricing/components/CustomPackageBuilder";
import { services } from "@/content/services";

describe("Pricing page", () => {
  it("keeps the reference packages, comparison, exclusions and FAQs in successive sections", () => {
    const { container } = render(<PricingPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Clear Fees. Defined Deliverables.",
    );
    expect(container.querySelectorAll(":scope > section")).toHaveLength(10);
    const sections = [
      "Growth Snapshot",
      "Strategic Audit",
      "Growth Advisory",
    ].map((name) => screen.getByRole("region", { name }));
    expect(sections.map((section) => section.id)).toEqual([
      "growth-snapshot",
      "strategic-audit",
      "growth-advisory",
    ]);
    for (const [index, section] of sections.entries()) {
      expect(
        within(section).getByText(["$0", "$399", "$1,099"][index]),
      ).toBeVisible();
      expect(within(section).getAllByRole("listitem").length).toBeGreaterThan(
        5,
      );
      expect(
        within(section).getByRole("link", {
          name: /Snapshot|Choose Pro|Apply for Plus/,
        }),
      ).toHaveAttribute(
        "href",
        [
          "/contact?package=free",
          "/contact?package=pro",
          "/contact?package=plus",
        ][index],
      );
    }
    expect(
      screen
        .getAllByRole("list", { name: /deliverables$/ })
        .flatMap((list) => within(list).getAllByRole("listitem")),
    ).toHaveLength(25);
    const table = screen.getByRole("table", { name: "Package comparison" });
    expect(within(table).getAllByRole("row")).toHaveLength(8);
    expect(within(table).getAllByRole("columnheader")).toHaveLength(4);
    expect(
      within(
        screen.getByRole("list", { name: "Package exclusions" }),
      ).getAllByRole("listitem"),
    ).toHaveLength(5);
    expect(container.querySelectorAll("details")).toHaveLength(8);
    expect(container.querySelectorAll("details[open]")).toHaveLength(1);
    expect(screen.getByText(/up to 4 requests per month/)).toBeVisible();
  });

  it("lets customers select a brief, change cadence and reset without inventing a quote", async () => {
    const user = userEvent.setup();
    render(<CustomPackageBuilder options={services} />);
    const form = screen.getByRole("form", {
      name: "Customize your consulting package",
    });
    const choices = within(form).getAllByRole("checkbox");
    expect(choices).toHaveLength(6);
    await user.click(choices[0]);
    await user.click(choices[5]);
    await user.selectOptions(screen.getByRole("combobox"), "project");
    expect(within(form).getByRole("list")).toHaveTextContent(
      "Digital Business Analysis",
    );
    expect(within(form).getByRole("list")).toHaveTextContent(
      "Strategic Business Advisory",
    );
    expect(new FormData(form as HTMLFormElement).getAll("scope")).toEqual([
      "digital-business-analysis",
      "strategic-business-advisory",
    ]);
    expect(form).toHaveAttribute("action", "/contact");
    expect(form).toHaveAttribute("method", "get");
    expect(screen.getByText("Fee agreed after discussion")).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Clear selections" }));
    choices.forEach((choice) => expect(choice).not.toBeChecked());
    expect(screen.getByRole("combobox")).toHaveValue("not-sure");
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });
});

describe("custom package handoff", () => {
  it.each([{ package: "custom" }, { inquiry: "custom-engagement" }])(
    "supports current and legacy custom enquiry links",
    async (query) => {
      render(
        await ContactPage({
          searchParams: Promise.resolve({
            ...query,
            scope: "digital-growth-strategy",
            cadence: "monthly",
          }),
        }),
      );
      expect(
        screen.getByRole("region", { name: "Enquiry context" }),
      ).toHaveTextContent("Discuss a Custom Engagement");
      expect(
        screen.getByRole("region", { name: "Custom package selection" }),
      ).toHaveTextContent("Digital Growth Strategy");
      expect(
        (screen.getByLabelText("Additional details") as HTMLTextAreaElement)
          .value,
      ).toContain("Ongoing monthly support");
      expect(
        screen.getByRole("button", { name: "Submit Enquiry" }),
      ).toBeDisabled();
    },
  );

  it.each([
    { package: ["custom", "free"] },
    { package: "unknown", scope: "digital-growth-strategy" },
    { package: "custom", plan: "strategic-audit" },
    { package: "custom", service: "digital-business-analysis" },
  ])(
    "ignores ambiguous input and preserves explicit service/plan precedence",
    async (query) => {
      render(await ContactPage({ searchParams: Promise.resolve(query) }));
      expect(
        screen.queryByRole("region", { name: "Custom package selection" }),
      ).not.toBeInTheDocument();
      expect(screen.getByLabelText("Additional details")).toHaveValue("");
    },
  );
});
