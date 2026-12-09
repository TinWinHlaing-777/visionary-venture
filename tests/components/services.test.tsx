import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ServicesPage from "@/app/(marketing)/services/page";

describe("Services reference page", () => {
  it("preserves six full engagements, scope, local context and inquiry destinations", () => {
    const { container } = render(<ServicesPage />);
    expect(container.querySelectorAll("section")).toHaveLength(10);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Strategic Insight. Practical Direction.",
    );
    expect(screen.queryByText("Development preview")).not.toBeInTheDocument();
    const navigation = screen.getByRole("navigation", {
      name: "Explore consulting services",
    });
    expect(within(navigation).getAllByRole("link")).toHaveLength(6);
    expect(
      screen.getAllByRole("heading", { name: "What Is Included", level: 3 }),
    ).toHaveLength(6);
    const included = screen.getAllByRole("list", {
      name: /: What Is Included$/,
    });
    expect(
      included.flatMap((list) => within(list).getAllByRole("listitem")),
    ).toHaveLength(38);
    const questions = screen.getAllByRole("list", {
      name: /: Questions We Ask$/,
    });
    expect(
      questions.flatMap((list) => within(list).getAllByRole("listitem")),
    ).toHaveLength(18);
    expect(
      screen
        .getAllByRole("link", { name: "Discuss this engagement" })
        .map((link) => link.getAttribute("href")),
    ).toEqual([
      "/contact?service=digital-business-analysis",
      "/contact?service=ecommerce-customer-experience-strategy",
      "/contact?service=brand-positioning-competitive-research",
      "/contact?service=digital-growth-strategy",
      "/contact?service=market-commercial-opportunity-research",
      "/contact?service=strategic-business-advisory",
    ]);
    expect(
      within(
        screen.getByRole("list", { name: "Engagement stages" }),
      ).getAllByRole("listitem"),
    ).toHaveLength(4);
    expect(
      within(
        screen.getByRole("list", { name: "Myanmar Context" }),
      ).getAllByRole("listitem"),
    ).toHaveLength(8);
    expect(
      screen.getByRole("link", { name: "See how engagements are priced" }),
    ).toHaveAttribute("href", "/pricing");
    expect(
      screen.getByRole("link", { name: "Request a Free Snapshot" }),
    ).toHaveAttribute("href", "/contact?package=free");
    expect(
      container.querySelector("#ecommerce-business-analysis"),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /The output is a prioritized list of friction points, not a promise about conversion rates/,
      ),
    ).toBeVisible();
    expect(
      screen.getByText(
        /We do not build websites, develop applications, or manage advertising campaigns/,
      ),
    ).toBeVisible();
  });
});
