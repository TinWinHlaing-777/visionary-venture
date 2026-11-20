import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/(marketing)/page";
import { Navbar } from "@/components/layout/Navbar";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ContactSection } from "@/features/contact/components/ContactSection";
import { SkipToContent } from "@/components/common/SkipToContent";

describe("foundation presentation", () => {
  it("renders the home heading and explicit development state", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Visionary Venture" }),
    ).toBeVisible();
    expect(screen.getByText(/Development preview/)).toBeVisible();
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
  it("provides a skip link", () => {
    render(<SkipToContent />);
    expect(
      screen.getByRole("link", { name: "Skip to content" }),
    ).toHaveAttribute("href", "#main-content");
  });
  it("disables the form until real delivery is configured", () => {
    render(<ContactSection />);
    expect(screen.getByLabelText("Email")).toBeDisabled();
    expect(
      screen.getByRole("button", { name: "Submission unavailable" }),
    ).toBeDisabled();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Message delivery is not configured",
    );
  });
});
