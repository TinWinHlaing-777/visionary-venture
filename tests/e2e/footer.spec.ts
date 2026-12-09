import { expect, test } from "@playwright/test";

test("shared footer preserves the reference links and adapts its columns", async ({
  page,
  isMobile,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  await expect(footer).toHaveCount(1);
  await footer.scrollIntoViewIfNeeded();
  await expect(footer).toHaveCSS("background-color", "rgb(0, 0, 0)");
  const brand = footer.getByRole("link", { name: "Visionary Venture home" });
  await expect(brand.locator("img")).toHaveJSProperty("complete", true);
  await expect(brand.locator("img")).toHaveCSS("filter", "invert(1)");
  await expect(
    footer.getByText("Strategic insight for businesses ready to grow."),
  ).toBeVisible();
  await expect(footer.getByText("Based in Myanmar")).toBeVisible();
  const pages = footer.getByRole("navigation", { name: "Footer pages" });
  const services = footer.getByRole("navigation", { name: "Footer services" });
  const legal = footer.getByRole("navigation", { name: "Footer legal" });
  for (const [label, href] of [
    ["Home", "/"],
    ["About", "/about"],
    ["Services", "/services"],
    ["Pricing", "/pricing"],
    ["Insights", "/insights"],
    ["Contact", "/contact"],
  ])
    await expect(
      pages.getByRole("link", { name: label, exact: true }),
    ).toHaveAttribute("href", href);
  await expect(services.getByRole("link")).toHaveText([
    "Digital Business Analysis",
    "E-commerce Customer Experience Strategy",
    "Brand Positioning & Competitive Research",
    "Digital Growth Strategy",
    "Market & Commercial Opportunity Research",
  ]);
  expect(
    await services
      .getByRole("link")
      .evaluateAll((links) => links.map((link) => link.getAttribute("href"))),
  ).toEqual([
    "/services#ecommerce-business-analysis",
    "/services#customer-experience-conversion",
    "/services#brand-positioning",
    "/services#digital-growth-strategy",
    "/services#market-research",
  ]);
  await expect(
    legal.getByRole("link", { name: "Privacy Policy" }),
  ).toHaveAttribute("href", "/privacy");
  await expect(
    legal.getByRole("link", { name: "Terms of Service" }),
  ).toHaveAttribute("href", "/terms");
  await expect(
    footer.getByText("Both documents are drafts pending review before launch."),
  ).toBeVisible();
  await expect(
    footer.getByText("© 2026 Visionary Venture. All rights reserved."),
  ).toBeVisible();
  await expect(
    footer.getByText("See the Opportunity. Shape the Future."),
  ).toBeVisible();
  const social = footer.getByRole("link", { name: "LinkedIn" });
  await expect(social).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/tin-win-hlaing-9a7845218/",
  );
  await expect(social).toHaveAttribute("target", "_blank");
  await expect(social).toHaveAttribute("rel", "noopener noreferrer");
  await social.focus();
  await page.keyboard.press("Tab");
  await expect(
    pages.getByRole("link", { name: "Home", exact: true }),
  ).toBeFocused();
  const focus = await pages
    .getByRole("link", { name: "Home", exact: true })
    .evaluate((element) => {
      const style = getComputedStyle(element);
      return { width: style.outlineWidth, color: style.outlineColor };
    });
  expect(focus).toEqual({ width: "2px", color: "rgb(255, 255, 255)" });
  const positions = await Promise.all(
    [brand, pages, services, legal].map((element) => element.boundingBox()),
  );
  if (isMobile) {
    for (let index = 1; index < positions.length; index++)
      expect(positions[index]!.y).toBeGreaterThan(positions[index - 1]!.y);
  } else {
    for (let index = 1; index < positions.length; index++)
      expect(positions[index]!.x).toBeGreaterThan(positions[index - 1]!.x);
    expect(positions[3]!.y).toBeCloseTo(positions[1]!.y, 0);
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
  ).toBe(false);
  const linkHeights = await footer
    .getByRole("link")
    .evaluateAll((links) =>
      links.map((link) => link.getBoundingClientRect().height),
    );
  expect(Math.min(...linkHeights)).toBeGreaterThanOrEqual(44);
  await footer.screenshot({ path: testInfo.outputPath("footer.png") });
  await footer.getByRole("link", { name: "Discuss Your Business" }).click();
  await expect(page).toHaveURL("/contact");
  await expect(page.getByRole("contentinfo")).toHaveCount(1);
  await expect(
    page.getByRole("button", { name: "Submit Enquiry" }),
  ).toBeDisabled();
  await page
    .getByRole("navigation", { name: "Footer legal" })
    .getByRole("link", { name: "Privacy Policy" })
    .click();
  await expect(page).toHaveURL("/privacy");
  await expect(page.getByRole("contentinfo")).toHaveCount(1);
  await expect(
    page.getByRole("heading", { level: 1, name: "Privacy Policy" }),
  ).toBeVisible();
});

test.describe("footer without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("navigation remains usable", async ({ page }) => {
    await page.goto("/about");
    const footer = page.getByRole("contentinfo");
    await expect(footer.getByText("Based in Myanmar")).toBeVisible();
    await footer
      .getByRole("navigation", { name: "Footer pages" })
      .getByRole("link", { name: "Contact", exact: true })
      .click();
    await expect(page).toHaveURL("/contact");
    await expect(page.getByRole("contentinfo")).toHaveCount(1);
  });
});
