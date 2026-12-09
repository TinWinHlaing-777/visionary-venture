import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import AboutPage from "@/app/(marketing)/about/page";

describe("verified About page", () => {
  it("preserves the full consultancy scope, founder profile and engagement limits", async () => {
    const user = userEvent.setup();
    render(<AboutPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Independent Thinking. Clearer Business Direction.",
    );
    expect(screen.queryByText("Development preview")).not.toBeInTheDocument();
    const carousel = screen.getByRole("region", {
      name: "Consultancy perspectives",
    });
    await user.click(
      within(carousel).getByRole("button", { name: "Show slide 4: Evidence" }),
    );
    await user.click(
      within(
        within(carousel).getByRole("group", { name: "4 of 4: Evidence" }),
      ).getByText("Read full context"),
    );
    expect(
      screen.getByText(
        "Where evidence is limited, we say so. Where a conclusion depends on your analytics, we ask for the data rather than estimate. This is slower than confident-sounding guesswork, and considerably more useful.",
      ),
    ).toBeVisible();
    const approach = screen.getByRole("list", { name: "How We Work" });
    expect(
      within(approach)
        .getAllByRole("heading")
        .map((item) => item.textContent),
    ).toEqual([
      "Structure before opinion",
      "Evidence over assumption",
      "Priority over volume",
    ]);
    expect(
      within(screen.getByRole("list", { name: "Values" })).getAllByRole(
        "listitem",
      ),
    ).toHaveLength(3);
    const founder = screen.getByRole("region", { name: "Tin Win Hlaing" });
    expect(within(founder).getByRole("img")).toHaveAttribute(
      "src",
      expect.stringContaining("tin-win-hlaing.webp"),
    );
    expect(
      within(founder).getByText(
        "Based in Myanmar, I am building a consultancy focused on practical, evidence-informed recommendations that account for each business's individual goals, market conditions, and operational realities.",
      ),
    ).toBeVisible();
    expect(
      within(founder).getByRole("list", { name: "Focus areas" }).children,
    ).toHaveLength(3);
    const terms = screen.getByRole("list", { name: "Engagement Terms" });
    expect(within(terms).getAllByRole("listitem")).toHaveLength(4);
    expect(
      within(terms).getByText(
        "Implementation, advertising management and guaranteed outcomes are outside standard scope.",
      ),
    ).toBeVisible();
    expect(
      screen.getByRole("link", { name: "Request a Free Snapshot" }),
    ).toHaveAttribute("href", "/contact?package=free");
  });
});
