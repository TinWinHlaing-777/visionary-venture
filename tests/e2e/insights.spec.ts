import { expect, test } from "@playwright/test";
import { insightArticles, insightCategories } from "../../src/content/insights";

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
});

test("all six cards link to complete responsive outlines and related pages", async ({
  page,
  isMobile,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/insights");
  const listing = page.getByRole("region", { name: "Insight outlines" });
  const cards = listing
    .getByRole("list", { name: "Insight outlines" })
    .getByRole("link");
  await expect(cards).toHaveCount(6);
  const boxes = await cards.evaluateAll((elements) =>
    elements.map((el) => {
      const { x, y } = el.getBoundingClientRect();
      return { x, y };
    }),
  );
  if (isMobile) expect(boxes[1].y).toBeGreaterThan(boxes[0].y);
  else {
    expect(boxes[2].y).toBeCloseTo(boxes[0].y, 0);
    expect(boxes[2].x).toBeGreaterThan(boxes[0].x);
  }
  await listing.screenshot({
    path: testInfo.outputPath("insights-listing.png"),
  });
  for (const article of insightArticles) {
    await page.goto("/insights");
    const card = page.getByRole("link", { name: article.title, exact: true });
    await card.focus();
    await card.press("Enter");
    await expect(page).toHaveURL(`/insights/${article.slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      article.title,
    );
    const body = page.getByRole("article");
    await expect(body.getByText(article.intro, { exact: true })).toBeVisible();
    for (const section of article.sections)
      await expect(
        body.getByRole("heading", { name: section.heading, exact: true }),
      ).toHaveCount(1);
    await expect(
      body
        .getByRole("region", { name: "References & basis" })
        .getByRole("listitem"),
    ).toHaveCount(article.references.length);
    const related = body.getByRole("navigation", { name: "Related outlines" });
    await expect(related.getByRole("link")).toHaveCount(2);
    const image = body.getByRole("img");
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveJSProperty("complete", true);
    expect(
      await image.evaluate((el) => (el as HTMLImageElement).naturalWidth),
    ).toBeGreaterThan(0);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex, nofollow",
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
    ).toBe(false);
    if (article === insightArticles[0]) {
      await page.screenshot({ path: testInfo.outputPath("outline-body.png") });
      await related.getByRole("link").first().click();
      await expect(page).toHaveURL(`/insights/${article.related[0]}`);
      await page
        .getByRole("link", { name: "All insights", exact: true })
        .click();
      await expect(page).toHaveURL("/insights");
    }
  }
  expect(errors).toEqual([]);
});

test("category filters retain their selection through reload and browser history", async ({
  page,
}) => {
  await page.goto("/insights");
  const filters = page.getByRole("navigation", {
    name: "Filter insights by category",
  });
  const listing = page.getByRole("region", { name: "Insight outlines" });
  for (const category of insightCategories.slice(1)) {
    await filters
      .getByRole("link", { name: category.label, exact: true })
      .click();
    await expect(page.getByRole("status")).toHaveText("1 outline");
    await expect(
      filters.getByRole("link", { name: category.label, exact: true }),
    ).toHaveAttribute("aria-current", "true");
    await expect(listing.getByRole("heading", { level: 2 })).toHaveCount(1);
  }
  await page.reload();
  await expect(page.getByRole("status")).toHaveText("1 outline");
  await filters.getByRole("link", { name: "All", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("6 outlines");
  await page.goBack();
  await expect(page.getByRole("status")).toHaveText("1 outline");
  await page.goto("/insights?category=unknown");
  await expect(page.getByRole("status")).toHaveText("6 outlines");
  await page.goto(
    "/insights?category=business-growth&category=customer-experience",
  );
  await expect(page.getByRole("status")).toHaveText("6 outlines");
  const response = await page.goto("/insights/unknown-outline");
  expect(response?.status()).toBe(404);
});

test("article sidebar sticks within its article and releases before the next step", async ({
  page,
  isMobile,
}) => {
  await page.setViewportSize(
    isMobile ? { width: 412, height: 915 } : { width: 1440, height: 777 },
  );
  await page.goto("/insights/five-customer-experience-gaps");
  const sidebar = page.getByRole("complementary", {
    name: "Apply this thinking and related outlines",
  });
  await expect(sidebar).toHaveCSS("position", isMobile ? "static" : "sticky");
  if (isMobile) return;
  for (const article of insightArticles) {
    await page.goto(`/insights/${article.slug}`);
    const top = await sidebar.evaluate((el) =>
      parseFloat(getComputedStyle(el).top),
    );
    const bodyTop = await sidebar.evaluate(
      (el) => el.getBoundingClientRect().top + scrollY,
    );
    for (const offset of [200, 600]) {
      await page.evaluate((y) => scrollTo(0, y), bodyTop + offset);
      await expect
        .poll(async () => (await sidebar.boundingBox())!.y)
        .toBeCloseTo(top, 0);
    }
    expect((await sidebar.boundingBox())!.y).toBeGreaterThanOrEqual(
      (await page.getByRole("banner").boundingBox())!.height,
    );
    await page
      .getByRole("region", {
        name: "Discuss how this applies to your business.",
      })
      .scrollIntoViewIfNeeded();
    expect((await sidebar.boundingBox())!.y).toBeLessThan(top);
  }
  await page.setViewportSize({ width: 1440, height: 650 });
  await page.goto("/insights/prioritizing-improvement-opportunities");
  await page
    .getByRole("heading", { name: "Score impact in customer terms" })
    .scrollIntoViewIfNeeded();
  await expect(sidebar).toHaveCSS("position", "sticky");
  const bounds = (await sidebar.boundingBox())!;
  expect(bounds.y + bounds.height).toBeLessThanOrEqual(650 - 30);
  const pageScroll = await page.evaluate(() => scrollY);
  const lastLink = sidebar
    .getByRole("navigation", { name: "Related outlines" })
    .getByRole("link")
    .last();
  await lastLink.focus();
  await expect(lastLink).toBeInViewport();
  expect(await page.evaluate(() => scrollY)).toBeCloseTo(pageScroll, 0);
});

test.describe("Insights without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("filters, complete outline content and inquiry links remain usable", async ({
    page,
  }) => {
    await page.goto("/insights");
    await page
      .getByRole("navigation", { name: "Filter insights by category" })
      .getByRole("link", { name: "Customer Experience", exact: true })
      .click();
    await expect(page.getByRole("status")).toHaveText("1 outline");
    await page
      .getByRole("link", { name: insightArticles[0].title, exact: true })
      .click();
    await expect(
      page.getByRole("heading", { name: "Using this outline", exact: true }),
    ).toBeVisible();
    const sidebar = page.getByRole("complementary");
    await sidebar
      .getByRole("link", { name: "Request a Free Snapshot" })
      .click();
    await expect(page).toHaveURL("/contact?package=free");
    await expect(
      page.getByRole("button", { name: "Submit Enquiry" }),
    ).toBeDisabled();
  });
});
