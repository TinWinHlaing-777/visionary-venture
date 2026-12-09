import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import HomePage from "@/app/(marketing)/page";
import { Navbar } from "@/components/layout/Navbar";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ContactSection } from "@/features/contact/components/ContactSection";
import { SkipToContent } from "@/components/common/SkipToContent";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

describe("foundation presentation", () => {
  it("renders the supplied hero copy and action destinations", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "See the Opportunity. Shape the Future.",
      }),
    ).toBeVisible();
    expect(
      screen.getByText("Clarity in strategy. Confidence in execution."),
    ).toBeVisible();
    expect(
      screen.getByRole("link", { name: "Explore Our Services" }),
    ).toHaveAttribute("href", "/services");
    expect(
      screen.getByRole("link", { name: "Discuss Your Business" }),
    ).toHaveAttribute("href", "/contact");
    expect(
      screen.getByRole("heading", { level: 2, name: "Our Focus" }),
    ).toBeVisible();
  });
  it("exposes the requested route navigation", () => {
    render(<Navbar />);
    expect(
      screen.getByRole("navigation", { name: "Main navigation" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "/contact",
    );
  });
  it("preserves the approach heading, ordered steps and complete descriptions", () => {
    render(<HomePage />);
    const section = screen.getByRole("region", {
      name: "Better Decisions Begin With Better Insights.",
    });
    const list = within(section).getByRole("list", { name: "Our Approach" });
    expect(within(list).getAllByRole("listitem")).toHaveLength(3);
    expect(
      within(list)
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual(["Understand", "Identify", "Prioritize"]);
    expect(
      within(list).getByText(
        "Assess the business, customer journey, competitive environment, and market position.",
      ),
    ).toBeVisible();
    expect(
      within(list).getByText(
        "Find potential growth opportunities, commercial gaps, and areas for improvement.",
      ),
    ).toBeVisible();
    expect(
      within(list).getByText(
        "Turn observations into actionable recommendations based on impact, effort, and business objectives.",
      ),
    ).toBeVisible();
  });
  it("renders a semantic reusable heading", () => {
    render(
      <SectionHeading
        title="Test section"
        description="Supporting description"
      />,
    );
    expect(
      screen.getByRole("heading", { level: 2, name: "Test section" }),
    ).toBeVisible();
    expect(screen.getByText("Supporting description")).toBeVisible();
  });
  it("renders all six consulting services with their problems, value and inquiry links", () => {
    render(<HomePage />);
    const section = screen.getByRole("region", {
      name: "Strategic Insight. Practical Direction.",
    });
    const cards = within(section).getAllByRole("listitem");
    expect(cards).toHaveLength(6);
    expect(
      within(section)
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual([
      "Digital Business Analysis",
      "E-commerce Customer Experience Strategy",
      "Brand Positioning & Competitive Research",
      "Digital Growth Strategy",
      "Market & Commercial Opportunity Research",
      "Strategic Business Advisory",
    ]);
    for (const card of cards) {
      expect(within(card).getByText("The Problem")).toBeVisible();
      expect(within(card).getByText("Potential Value")).toBeVisible();
      expect(within(card).getByRole("link")).toHaveAttribute(
        "href",
        expect.stringContaining("/contact?service="),
      );
    }
    expect(
      within(section).getByText(
        "A prioritized list of friction points. Conversion metrics require your analytics data.",
      ),
    ).toBeVisible();
    expect(
      within(section).getByText(
        "Research that separates observations from assumptions.",
      ),
    ).toBeVisible();
  });
  it("preserves the four audiences and the complete engagement scope note", () => {
    render(<HomePage />);
    const section = screen.getByRole("region", {
      name: "Built for Businesses Ready to Think Ahead.",
    });
    const list = within(section).getByRole("list", {
      name: "Who We Work With",
    });
    expect(within(list).getAllByRole("listitem")).toHaveLength(4);
    expect(
      within(list)
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual([
      "E-commerce & Online Retail in Myanmar",
      "Fashion, Beauty & Lifestyle Brands",
      "Small & Medium-Sized Businesses",
      "Founders & Business Owners",
    ]);
    expect(
      within(section).getByText(
        "Get structured analysis before committing to a costly improvement or growth initiative.",
      ),
    ).toBeVisible();
    expect(
      within(section).getByText(
        "Myanmar businesses are the primary focus at this stage. International businesses are welcome to enquire, and remote engagements are considered where the scope is a good fit.",
      ),
    ).toBeVisible();
    expect(within(section).getByRole("img")).toHaveAttribute(
      "alt",
      "Folded black, white and gray fabrics beside matte black retail packaging",
    );
  });
  it("preserves the four consulting stages and their scope qualifiers", () => {
    render(<HomePage />);
    const section = screen.getByRole("region", {
      name: "A Clear Process. A More Focused Direction.",
    });
    expect(
      within(section).getByText(
        "Four stages, agreed scope, and a written record of what was found and what we recommend.",
      ),
    ).toBeVisible();
    const list = within(section).getByRole("list", {
      name: "Consulting Process",
    });
    expect(within(list).getAllByRole("listitem")).toHaveLength(4);
    expect(
      within(list)
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual(["Discovery", "Assessment", "Strategy", "Advisory & Review"]);
    for (const description of [
      "Understand the business, objectives, challenges, customers, and available resources.",
      "Review business information, customer experiences, market context, and available performance data.",
      "Prioritize opportunities and prepare actionable recommendations.",
      "Discuss recommendations and review progress against agreed objectives where included.",
    ])
      expect(within(list).getByText(description)).toBeVisible();
  });
  it("preserves pricing, all deliverables, scope limits and inquiry actions", () => {
    render(<HomePage />);
    const section = screen.getByRole("region", {
      name: "Transparent Pricing. Clear Deliverables.",
    });
    const plans = within(section).getByRole("list", {
      name: "Consulting plans",
    });
    const cards = within(plans).getAllByRole("heading", { level: 3 });
    expect(cards.map((heading) => heading.textContent)).toEqual([
      "Growth Snapshot",
      "Strategic Audit",
      "Growth Advisory",
    ]);
    for (const [name, count] of [
      ["Growth Snapshot", 6],
      ["Strategic Audit", 9],
      ["Growth Advisory", 10],
    ] as const) {
      expect(
        within(section).getByRole("list", { name: `${name} deliverables` })
          .children,
      ).toHaveLength(count);
    }
    for (const price of ["$0", "$399", "$1,099"])
      expect(within(section).getByText(price, { exact: true })).toBeVisible();
    for (const note of [
      "An introductory screening — not a comprehensive audit or ongoing support.",
      "One-time project fee. Analytics-based conclusions require data supplied by the client.",
      "Recurring monthly advisory. Excludes implementation, advertising management, and guaranteed financial outcomes.",
      "Email support between sessions (reply within 2 business days, up to 4 requests per month)",
      "Online payment is not active. Engagements are confirmed after an initial conversation and written scope.",
    ])
      expect(within(section).getByText(note)).toBeVisible();
    expect(within(section).getByText("Recommended Start")).toBeVisible();
    expect(
      within(section).getByRole("link", { name: "Request a Free Snapshot" }),
    ).toHaveAttribute("href", "/contact?plan=growth-snapshot");
    expect(
      within(section).getByRole("link", { name: "Choose Pro" }),
    ).toHaveAttribute("href", "/contact?plan=strategic-audit");
    expect(
      within(section).getByRole("link", { name: "Apply for Plus Advisory" }),
    ).toHaveAttribute("href", "/contact?plan=growth-advisory");
    expect(
      within(section).getByRole("link", {
        name: "Discuss a Custom Engagement",
      }),
    ).toHaveAttribute("href", "/contact?inquiry=custom-engagement");
    expect(
      within(section).getByRole("link", { name: "Full pricing detail" }),
    ).toHaveAttribute("href", "/pricing");
  });
  it("preserves the principles, complete descriptions and consultancy destination", () => {
    render(<HomePage />);
    const section = screen.getByRole("region", {
      name: "Built on Clarity, Integrity, and Practical Thinking.",
    });
    const list = within(section).getByRole("list", { name: "Our Principles" });
    expect(within(list).getAllByRole("listitem")).toHaveLength(3);
    expect(
      within(list)
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual(["Clarity", "Integrity", "Practicality"]);
    for (const description of [
      "Make complex business challenges easier to understand.",
      "Distinguish facts from assumptions and communicate limitations honestly.",
      "Focus on relevant, actionable recommendations.",
    ])
      expect(within(list).getByText(description)).toBeVisible();
    expect(within(section).getByRole("img")).toHaveAttribute(
      "alt",
      "Strategy documents, a coffee cup and a black notebook arranged on a white desk",
    );
    expect(
      within(section).getByRole("link", { name: "More about the consultancy" }),
    ).toHaveAttribute("href", "/about");
  });
  it("provides a skip link", () => {
    render(<SkipToContent />);
    expect(
      screen.getByRole("link", { name: "Skip to content" }),
    ).toHaveAttribute("href", "#main-content");
  });
  it("keeps fields editable and sending unavailable until delivery is configured", () => {
    render(<ContactSection />);
    expect(screen.getByLabelText("Business email *")).toBeEnabled();
    expect(
      screen.getByRole("button", { name: "Submit Enquiry" }),
    ).toBeDisabled();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Sending is not available yet",
    );
  });
});
