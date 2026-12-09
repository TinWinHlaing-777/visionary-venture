import { expect, test } from "@playwright/test";

test("About preserves the complete reference in responsive, reusable sections", async ({
  page,
  isMobile,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const response = await page.goto("/about");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle("About | Visionary Venture");
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 1 })).toHaveText(
    "Independent Thinking. Clearer Business Direction.",
  );
  await expect(main.getByText("Development preview")).toHaveCount(0);
  await expect(main.locator(":scope > section")).toHaveCount(7);
  await expect(page.getByRole("banner")).toHaveCount(1);
  await expect(page.getByRole("contentinfo")).toHaveCount(1);
  if (isMobile)
    await page.getByRole("button", { name: "Open navigation" }).click();
  const nav = page.getByRole("navigation", {
    name: isMobile ? "Mobile navigation" : "Main navigation",
  });
  await expect(
    nav.getByRole("link", { name: "About", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  if (isMobile) await page.keyboard.press("Escape");

  const introduction = main.getByRole("region", {
    name: "About the consultancy",
  });
  await introduction.scrollIntoViewIfNeeded();
  const carousel = introduction.getByRole("region", {
    name: "Consultancy perspectives",
  });
  const interior = carousel.getByRole("img");
  await expect(interior).toHaveJSProperty("complete", true);
  expect(
    await interior.evaluate(
      (image) => (image as HTMLImageElement).naturalWidth,
    ),
  ).toBeGreaterThan(0);
  await expect(interior).toHaveCSS("object-position", "50% 50%");
  const lead = carousel.getByRole("heading", { name: "See where you stand." });
  if (isMobile)
    expect((await lead.boundingBox())!.y).toBeGreaterThan(
      (await interior.boundingBox())!.y +
        (await interior.boundingBox())!.height,
    );
  else
    expect((await lead.boundingBox())!.x).toBeGreaterThan(
      (await interior.boundingBox())!.x + (await interior.boundingBox())!.width,
    );
  await carousel.getByRole("button", { name: "Show slide 3: Scope" }).click();
  await carousel
    .getByRole("group", { name: "3 of 4: Scope" })
    .getByText("Read full context")
    .click();
  await expect(
    introduction.getByText(/^Engagements are deliberately scoped\./),
  ).toBeVisible();
  await carousel
    .getByRole("button", { name: "Show slide 4: Evidence" })
    .click();
  await carousel
    .getByRole("group", { name: "4 of 4: Evidence" })
    .getByText("Read full context")
    .click();
  await expect(
    introduction.getByText(/^Where evidence is limited,/),
  ).toBeVisible();
  await expect(
    main.getByRole("list", { name: "How We Work" }).getByRole("listitem"),
  ).toHaveCount(3);
  const values = main.getByRole("list", { name: "Values", exact: true });
  await expect(values.getByRole("heading", { level: 3 })).toHaveText([
    "Clarity",
    "Integrity",
    "Practicality",
  ]);
  const cards = await values.getByRole("listitem").all();
  const first = (await cards[0].boundingBox())!;
  const second = (await cards[1].boundingBox())!;
  if (isMobile) expect(second.y).toBeGreaterThanOrEqual(first.y + first.height);
  else expect(second.y).toBeCloseTo(first.y, 0);

  const founder = main.getByRole("region", {
    name: "Tin Win Hlaing",
    exact: true,
  });
  await founder.scrollIntoViewIfNeeded();
  const portrait = founder.getByRole("img");
  await portrait.scrollIntoViewIfNeeded();
  await expect(portrait).toHaveJSProperty("complete", true);
  expect(
    await portrait.evaluate(
      (image) => (image as HTMLImageElement).naturalWidth,
    ),
  ).toBeGreaterThan(0);
  const photoBox = (await portrait.boundingBox())!;
  expect(photoBox.width / photoBox.height).toBeCloseTo(853 / 1280, 2);
  const founderTitle = (await founder
    .getByRole("heading", { level: 2 })
    .boundingBox())!;
  if (isMobile)
    expect(founderTitle.y).toBeGreaterThan(photoBox.y + photoBox.height);
  else expect(founderTitle.x).toBeGreaterThan(photoBox.x + photoBox.width);
  await expect(
    founder.getByRole("list", { name: "Focus areas" }).getByRole("listitem"),
  ).toHaveCount(3);
  await expect(
    main.getByRole("list", { name: "Engagement Terms" }).getByRole("listitem"),
  ).toHaveCount(4);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
  ).toBe(false);
  await main.screenshot({ path: testInfo.outputPath("about-page.png") });
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex, nofollow",
  );
});

test("founder portrait stays pinned through its section while the biography scrolls", async ({
  page,
  isMobile,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/about");
  const founder = page.getByRole("region", {
    name: "Tin Win Hlaing",
    exact: true,
  });
  const sidebar = founder.getByRole("complementary", {
    name: "Founder portrait",
  });
  const heading = founder.getByRole("heading", { level: 2 });
  if (isMobile) {
    await sidebar.scrollIntoViewIfNeeded();
    await expect(sidebar).toHaveCSS("position", "static");
    const before = (await sidebar.boundingBox())!.y;
    await page.evaluate(() => scrollBy(0, 100));
    await expect
      .poll(async () => (await sidebar.boundingBox())!.y)
      .toBeLessThan(before - 80);
    return;
  }

  for (const viewport of [
    { width: 1024, height: 600 },
    { width: 1280, height: 720 },
    { width: 2852, height: 1556 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/about");
    await page.evaluate(() => document.fonts.ready);
    await sidebar.scrollIntoViewIfNeeded();
    const geometry = await sidebar.evaluate((element) => {
      const container = element.parentElement!;
      const bounds = container.getBoundingClientRect();
      return {
        start: bounds.top + scrollY,
        end: bounds.bottom + scrollY,
        height: element.getBoundingClientRect().height,
        top: parseFloat(getComputedStyle(element).top),
      };
    });
    expect(geometry.top).toBeGreaterThanOrEqual(
      (await page.getByRole("banner").boundingBox())!.height,
    );
    expect(geometry.top + geometry.height).toBeLessThan(viewport.height);
    const range = geometry.end - geometry.start - geometry.height;
    expect(range).toBeGreaterThan(100);
    const headingPositions: number[] = [];
    for (const fraction of [0, 0.5, 1]) {
      await page.evaluate(
        (top) => scrollTo(0, top),
        geometry.start - geometry.top + range * fraction,
      );
      await expect
        .poll(async () => (await sidebar.boundingBox())!.y)
        .toBeCloseTo(geometry.top, 0);
      const portrait = (await sidebar.getByRole("img").boundingBox())!;
      expect(portrait.width / portrait.height).toBeCloseTo(853 / 1280, 2);
      headingPositions.push((await heading.boundingBox())!.y);
      if (fraction === 0.5)
        await page.screenshot({
          path: testInfo.outputPath(`founder-pinned-${viewport.width}.png`),
        });
    }
    expect(headingPositions[2]).toBeLessThan(headingPositions[0] - range * 0.9);
    await page.evaluate(
      (top) => scrollTo(0, top),
      geometry.end - geometry.top - geometry.height + 60,
    );
    await expect
      .poll(async () => (await sidebar.boundingBox())!.y)
      .toBeLessThan(geometry.top - 40);
    const bounds = await sidebar.evaluate((element) => ({
      bottom: element.getBoundingClientRect().bottom,
      sectionBottom: element.parentElement!.getBoundingClientRect().bottom,
    }));
    expect(bounds.bottom).toBeLessThanOrEqual(bounds.sectionBottom + 1);
  }
});

test("About actions retain source destinations and Free enquiry intent", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/about");
  const main = page.getByRole("main");
  const linkedin = main.getByRole("link", { name: "Connect on LinkedIn" });
  await expect(linkedin).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/tin-win-hlaing-9a7845218/",
  );
  await expect(linkedin).toHaveAttribute("target", "_blank");
  await expect(linkedin).toHaveAttribute("rel", "noopener noreferrer");
  await main.getByRole("link", { name: "Book a consultation" }).click();
  await expect(page).toHaveURL("/contact");
  await expect(
    page.getByRole("button", { name: "Submit Enquiry" }),
  ).toBeDisabled();
  await page.goto("/about");
  await main.getByRole("link", { name: "Request a Free Snapshot" }).click();
  await expect(page).toHaveURL("/contact?package=free");
  await expect(
    page.getByRole("region", { name: "Enquiry context" }),
  ).toContainText("Growth Snapshot");
  await expect(
    page.getByRole("combobox", { name: "Preferred package *" }),
  ).toBeEnabled();
  for (const query of ["package=unverified", "package=free&package=pro"]) {
    await page.goto(`/contact?${query}`);
    await expect(
      page.getByRole("region", { name: "Enquiry context" }),
    ).toHaveCount(0);
  }
  await page.goto("/about");
  await main.getByRole("link", { name: "View Pricing" }).click();
  await expect(page).toHaveURL("/pricing");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Clear Fees. Defined Deliverables.",
    }),
  ).toBeVisible();
});

test.describe("About without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("the complete page and native links stay readable", async ({ page }) => {
    await page.goto("/about");
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(
      main.getByRole("region", { name: "Tin Win Hlaing", exact: true }),
    ).toBeVisible();
    for (const group of await main.locator("[data-scroll-reveal]").all()) {
      await expect(group).toHaveCSS("opacity", "1");
      await expect(group).toHaveCSS("transform", "none");
    }
    await main.getByRole("link", { name: "View Pricing" }).click();
    await expect(page).toHaveURL("/pricing");
  });
});
