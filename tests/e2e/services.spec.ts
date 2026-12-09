import { expect, test } from "@playwright/test";

const engagements = [
  ["digital-business-analysis", "Digital Business Analysis"],
  [
    "ecommerce-customer-experience-strategy",
    "E-commerce Customer Experience Strategy",
  ],
  [
    "brand-positioning-competitive-research",
    "Brand Positioning & Competitive Research",
  ],
  ["digital-growth-strategy", "Digital Growth Strategy"],
  [
    "market-commercial-opportunity-research",
    "Market & Commercial Opportunity Research",
  ],
  ["strategic-business-advisory", "Strategic Business Advisory"],
] as const;

test("Services preserves the original alternating layout and responsive content", async ({
  page,
  isMobile,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const response = await page.goto("/services");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle("Services | Visionary Venture");
  const main = page.getByRole("main");
  await expect(main.locator(":scope > section")).toHaveCount(10);
  await expect(main.getByRole("heading", { level: 1 })).toHaveText(
    "Strategic Insight. Practical Direction.",
  );
  await expect(page.getByRole("banner")).toHaveCount(1);
  await expect(page.getByRole("contentinfo")).toHaveCount(1);
  if (isMobile)
    await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(
    page
      .getByRole("navigation", {
        name: isMobile ? "Mobile navigation" : "Main navigation",
      })
      .getByRole("link", { name: "Services", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  if (isMobile) await page.keyboard.press("Escape");
  await page.screenshot({ path: testInfo.outputPath("services-hero.png") });

  for (const [index, [, title]] of engagements.entries()) {
    const section = main.getByRole("region", { name: title, exact: true });
    const summary = main.getByRole("group", { name: title, exact: true });
    const heading = summary.getByRole("heading", { name: title, level: 2 });
    const included = section.getByRole("list", {
      name: `${title}: What Is Included`,
    });
    const questions = section.getByRole("list", {
      name: `${title}: Questions We Ask`,
    });
    await section.scrollIntoViewIfNeeded();
    await expect(heading).toBeVisible();
    await expect(included.getByRole("listitem")).toHaveCount(
      index === 0 || index === 4 ? 7 : 6,
    );
    await expect(questions.getByRole("listitem")).toHaveCount(3);
    const headingBox = (await heading.boundingBox())!;
    const includedBox = (await included.boundingBox())!;
    const questionsBox = (await questions.boundingBox())!;
    if (isMobile) {
      expect(includedBox.y).toBeGreaterThan(headingBox.y + headingBox.height);
      expect(questionsBox.y).toBeGreaterThan(
        includedBox.y + includedBox.height,
      );
    } else if (index % 2 === 0)
      expect(includedBox.x).toBeGreaterThan(headingBox.x + headingBox.width);
    else expect(questionsBox.x + questionsBox.width).toBeLessThan(headingBox.x);
    expect(
      await section.evaluate(
        (element) => getComputedStyle(element, "::before").backgroundImage,
      ),
    ).toBe("none");
    if (index < 2)
      await section.screenshot({
        path: testInfo.outputPath(`service-${index + 1}.png`),
      });
  }
  await expect(
    main.getByRole("list", { name: "Engagement stages" }).getByRole("listitem"),
  ).toHaveCount(4);
  await expect(
    main.getByRole("list", { name: "Myanmar Context" }).getByRole("listitem"),
  ).toHaveCount(8);
  for (const width of isMobile
    ? [320, 390, 768, 1024]
    : [1280, 1440, 1976, 2852]) {
    await page.setViewportSize({ width, height: 1000 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      `overflow at ${width}px`,
    ).toBe(false);
  }
});

test("service jump links, legacy footer anchors and inquiry context work", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/services");
  const nav = page.getByRole("navigation", {
    name: "Explore consulting services",
  });
  for (const [id, title] of engagements) {
    await nav.getByRole("link", { name: title, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    const section = page.getByRole("group", { name: title, exact: true });
    const header = (await page.getByRole("banner").boundingBox())!;
    expect((await section.boundingBox())!.y).toBeGreaterThanOrEqual(
      header.height,
    );
  }
  await page.goto("/services#customer-experience-conversion");
  await expect(
    page.getByRole("heading", { name: engagements[1][1], exact: true }),
  ).toBeInViewport();
  const section = page.getByRole("group", {
    name: engagements[2][1],
    exact: true,
  });
  await section.getByRole("link", { name: "Discuss this engagement" }).click();
  await expect(page).toHaveURL(
    "/contact?service=brand-positioning-competitive-research",
  );
  await expect(
    page.getByRole("region", { name: "Enquiry context" }),
  ).toContainText("Brand Positioning & Competitive Research");
  await expect(
    page.getByRole("button", { name: "Submit Enquiry" }),
  ).toBeDisabled();
  await page.goto("/services");
  await page
    .getByRole("main")
    .getByRole("link", { name: "Request a Free Snapshot", exact: true })
    .click();
  await expect(page).toHaveURL("/contact?package=free");
});

test.describe("server-rendered Services", () => {
  test.use({ javaScriptEnabled: false });
  test("all six engagements and native jump links remain readable", async ({
    page,
  }) => {
    await page.goto("/services");
    for (const [, title] of engagements) {
      const section = page.getByRole("group", { name: title, exact: true });
      await expect(
        section.getByRole("heading", { name: title, exact: true }),
      ).toBeVisible();
      await expect(
        section.getByRole("link", { name: "Discuss this engagement" }),
      ).toBeVisible();
    }
    await page
      .getByRole("navigation", { name: "Explore consulting services" })
      .getByRole("link", { name: engagements[5][1], exact: true })
      .click();
    await expect(
      page.getByRole("heading", { name: engagements[5][1], exact: true }),
    ).toBeInViewport();
  });
});
