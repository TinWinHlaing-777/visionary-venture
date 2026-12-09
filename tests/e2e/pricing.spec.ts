import { expect, test } from "@playwright/test";

test("packages occupy successive full-width sections with all reference details", async ({
  page,
  isMobile,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/pricing");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Clear Fees. Defined Deliverables.",
  );
  const packages = ["Growth Snapshot", "Strategic Audit", "Growth Advisory"];
  let end = 0;
  for (const [index, name] of packages.entries()) {
    const section = page.getByRole("region", { name, exact: true });
    const bounds = (await section.boundingBox())!;
    expect(bounds.y).toBeGreaterThanOrEqual(end - 1);
    expect(bounds.width).toBe(page.viewportSize()!.width);
    end = bounds.y + bounds.height;
    await expect(
      section.getByText(["$0", "$399", "$1,099"][index], { exact: true }),
    ).toBeVisible();
    await expect(
      section
        .getByRole("list", { name: `${name} deliverables` })
        .getByRole("listitem"),
    ).toHaveCount([6, 9, 10][index]);
    const detail = section.getByRole("heading", { name: "What is included" });
    const heading = (await section
      .getByRole("heading", { level: 2 })
      .boundingBox())!;
    const detailBounds = (await detail.boundingBox())!;
    if (isMobile)
      expect(detailBounds.y).toBeGreaterThan(heading.y + heading.height);
    else expect(detailBounds.x).toBeGreaterThan(heading.x + heading.width);
  }
  const pro = page.getByRole("region", {
    name: "Strategic Audit",
    exact: true,
  });
  await expect(pro).toHaveCSS("box-shadow", "none");
  await expect(
    page.getByRole("table", { name: "Package comparison" }).getByRole("row"),
  ).toHaveCount(8);
  await expect(
    page
      .getByRole("list", { name: "Package exclusions" })
      .getByRole("listitem"),
  ).toHaveCount(5);
  const viewport = page.getByRole("region", {
    name: "Scrollable package comparison",
  });
  await viewport.scrollIntoViewIfNeeded();
  await viewport.focus();
  await expect(viewport).toBeFocused();
  if (isMobile) {
    await viewport.press("ArrowRight");
    await expect
      .poll(() => viewport.evaluate((element) => element.scrollLeft))
      .toBeGreaterThan(0);
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
  ).toBe(false);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex, nofollow",
  );
  expect(errors).toEqual([]);
  await page.screenshot({
    path: testInfo.outputPath("pricing-comparison.png"),
  });
  await pro.scrollIntoViewIfNeeded();
  await page.screenshot({ path: testInfo.outputPath("pricing-pro.png") });
});

test("package anchors and actions carry the correct package to Contact", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [tier, id, action, name] of [
    ["free", "growth-snapshot", "Request a Free Snapshot", "Growth Snapshot"],
    ["pro", "strategic-audit", "Choose Pro", "Strategic Audit"],
    ["plus", "growth-advisory", "Apply for Plus Advisory", "Growth Advisory"],
  ]) {
    await page.goto("/pricing");
    await page
      .getByRole("navigation", { name: "Explore packages" })
      .getByRole("link", { name: new RegExp(tier, "i") })
      .click();
    await expect(page).toHaveURL(`/pricing#${id}`);
    await page
      .getByRole("region", { name, exact: true })
      .getByRole("link", { name: action })
      .click();
    await expect(page).toHaveURL(`/contact?package=${tier}`);
    await expect(
      page.getByRole("region", { name: "Enquiry context" }),
    ).toContainText(name);
    await expect(
      page.getByRole("button", { name: "Submit Enquiry" }),
    ).toBeDisabled();
  }
});

test("custom builder supports keyboard selection, reset and a canonical enquiry brief", async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/pricing#custom-package");
  const form = page.getByRole("form", {
    name: "Customize your consulting package",
  });
  const analysis = form.getByRole("checkbox", {
    name: /^Digital Business Analysis/,
  });
  await analysis.focus();
  await analysis.press("Space");
  await expect(analysis).toBeChecked();
  await form
    .getByRole("checkbox", { name: /^Strategic Business Advisory/ })
    .check();
  await form.getByRole("combobox").selectOption("monthly");
  await expect(form.getByRole("list")).toContainText(
    "Strategic Business Advisory",
  );
  await form.getByRole("button", { name: "Clear selections" }).click();
  await expect(analysis).not.toBeChecked();
  await expect(form.getByRole("combobox")).toHaveValue("not-sure");
  await analysis.check();
  await form
    .getByRole("checkbox", { name: /^Strategic Business Advisory/ })
    .check();
  await form.getByRole("combobox").selectOption("project");
  await page.screenshot({ path: testInfo.outputPath("custom-package.png") });
  await form
    .getByRole("button", { name: "Discuss a Custom Engagement" })
    .click();
  await expect(page).toHaveURL(
    /\/contact\?package=custom&scope=digital-business-analysis&scope=strategic-business-advisory&cadence=project$/,
  );
  const brief = page.getByRole("region", { name: "Custom package selection" });
  await expect(brief).toContainText("Digital Business Analysis");
  await expect(brief).toContainText("Strategic Business Advisory");
  await expect(brief).toContainText("A one-time project");
  await expect(page.getByLabel("Additional details")).toHaveValue(
    /Digital Business Analysis/,
  );
  await expect(
    page.getByRole("region", { name: "Enquiry context" }),
  ).toContainText("Discuss a Custom Engagement");
  await expect(
    page.getByRole("button", { name: "Submit Enquiry" }),
  ).toBeDisabled();
});

test("pricing FAQ keeps native keyboard accordion behavior", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/pricing");
  const faq = page.getByRole("region", { name: "Questions about fees." });
  const details = faq.locator("details");
  await expect(details).toHaveCount(8);
  await expect(details.first()).toHaveAttribute("open", "");
  const second = details.nth(1).locator("summary");
  await second.focus();
  await second.press("Enter");
  await expect(details.nth(1)).toHaveAttribute("open", "");
  await expect(details.first()).not.toHaveAttribute("open");
  await expect(details.nth(1)).toContainText("$399");
  await expect(details.nth(1)).toContainText("$1,099");
});

test("Pricing FAQ introduction stays pinned while questions scroll and releases at the section end", async ({
  page,
  isMobile,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/pricing");
  const faq = page.getByRole("region", { name: "Questions about fees." });
  const introduction = faq.getByRole("complementary", {
    name: "Pricing FAQ introduction",
  });
  const first = faq.locator("summary").first();
  await first.scrollIntoViewIfNeeded();
  if (isMobile) {
    await expect(introduction).toHaveCSS("position", "static");
    const before = (await introduction.boundingBox())!.y;
    await page.evaluate(() => scrollBy(0, 150));
    await expect
      .poll(async () => (await introduction.boundingBox())!.y)
      .toBeLessThan(before - 140);
    return;
  }
  await expect(introduction).toHaveCSS("position", "sticky");
  const geometry = await introduction.evaluate((element) => ({
    start: element.parentElement!.getBoundingClientRect().top + scrollY,
    end: element.parentElement!.getBoundingClientRect().bottom + scrollY,
    height: element.getBoundingClientRect().height,
    top: parseFloat(getComputedStyle(element).top),
  }));
  expect(geometry.top + geometry.height).toBeLessThan(
    page.viewportSize()!.height,
  );
  const range = geometry.end - geometry.start - geometry.height;
  expect(range).toBeGreaterThan(300);
  const positions: number[] = [];
  for (const fraction of [0.05, 0.5, 0.95]) {
    await page.evaluate(
      (top) => scrollTo(0, top),
      geometry.start - geometry.top + range * fraction,
    );
    await expect
      .poll(async () => (await introduction.boundingBox())!.y)
      .toBeCloseTo(geometry.top, 0);
    positions.push((await first.boundingBox())!.y);
  }
  expect(positions[2]).toBeLessThan(positions[0] - range * 0.8);
  await page.screenshot({
    path: testInfo.outputPath("pricing-faq-pinned.png"),
  });
  await page.evaluate(
    (top) => scrollTo(0, top),
    geometry.end - geometry.height - geometry.top + 80,
  );
  await expect
    .poll(async () => (await introduction.boundingBox())!.y)
    .toBeLessThan(geometry.top - 60);
  const end = await introduction.evaluate((element) => ({
    bottom: element.getBoundingClientRect().bottom,
    parentBottom: element.parentElement!.getBoundingClientRect().bottom,
  }));
  expect(end.bottom).toBeLessThanOrEqual(end.parentBottom + 1);
  await page.setViewportSize({ width: 1280, height: 450 });
  await expect(introduction).toHaveCSS("position", "static");
});

test("new pricing sections use shared opacity entrances", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    const sample = () => {
      for (const element of document.querySelectorAll("[data-scroll-reveal]")) {
        const style = getComputedStyle(element);
        if (
          Number(style.opacity) > 0.1 &&
          Number(style.opacity) < 0.9 &&
          style.transform === "none"
        ) {
          element.setAttribute("data-fade-observed", "true");
        }
      }
      requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
  });
  await page.goto("/pricing");
  const section = page.getByRole("region", {
    name: "Strategic Audit",
    exact: true,
  });
  const reveal = section.locator("[data-scroll-reveal]").first();
  await section.getByRole("heading", { level: 2 }).scrollIntoViewIfNeeded();
  await expect(reveal).toHaveAttribute("data-fade-observed", "true");
  await expect(reveal).toHaveCSS("opacity", "1");
  await expect(reveal).toHaveCSS("transform", "none");
});

test.describe("Pricing without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("keeps package content and native custom selections usable", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/pricing");
    await expect(
      page.getByRole("complementary", { name: "Pricing FAQ introduction" }),
    ).toHaveCSS("position", isMobile ? "static" : "sticky");
    const form = page.getByRole("form", {
      name: "Customize your consulting package",
    });
    await form
      .getByRole("checkbox", { name: /^Digital Growth Strategy/ })
      .check();
    await form.getByRole("combobox").selectOption("monthly");
    await form
      .getByRole("button", { name: "Discuss a Custom Engagement" })
      .click();
    await expect(page).toHaveURL(
      /package=custom&scope=digital-growth-strategy&cadence=monthly/,
    );
    await expect(
      page.getByRole("region", { name: "Custom package selection" }),
    ).toContainText("Digital Growth Strategy");
    await expect(
      page.getByRole("region", { name: "Custom package selection" }),
    ).toContainText("Ongoing monthly support");
    await expect(
      page.getByRole("button", { name: "Submit Enquiry" }),
    ).toBeDisabled();
  });
});
