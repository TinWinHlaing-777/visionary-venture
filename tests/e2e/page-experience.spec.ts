import { expect, test } from "@playwright/test";

test("text-heavy sections stay line-free and selected heroes retain masked grids", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of [
    "/",
    "/about",
    "/services",
    "/pricing",
    "/insights",
    "/contact",
    "/portfolio",
    "/privacy",
    "/terms",
  ]) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    const sections = page.getByRole("main").locator(":scope > section");
    expect(await sections.count(), route).toBeGreaterThan(0);
    const surfaces = [
      ...(await sections.all()),
      page.getByRole("banner"),
      page.getByRole("contentinfo"),
    ];
    for (const [index, surface] of surfaces.entries()) {
      const decoration = await surface.evaluate((element) => {
        const style = getComputedStyle(element, "::before");
        return {
          image: style.backgroundImage,
          input: style.pointerEvents,
          layer: style.zIndex,
          mask: style.maskImage,
          display: style.display,
        };
      });
      const decorativeHero =
        (["/", "/contact"].includes(route) && index === 0) ||
        (["/about", "/services", "/pricing", "/insights"].includes(route) &&
          (index === 0 || index === surfaces.length - 3));
      if (decorativeHero) {
        expect(decoration.image, route).toContain("linear-gradient");
        expect(decoration.mask, route).toContain("60%");
        expect(decoration.mask, route).toContain("80%");
        expect(decoration.input, route).toBe("none");
        expect(decoration.layer, route).toBe("-1");
        expect(decoration.display, route).toBe(isMobile ? "none" : "block");
      } else {
        expect(decoration.image, `${route} section ${index}`).toBe("none");
      }
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      route,
    ).toBe(false);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex, nofollow",
    );
  }
});

test("scroll progress and the keyboard back-to-top action work across navigation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/about");
  const progress = page.locator("[data-reading-progress] > span");
  const top = page.getByRole("button", { name: "Back to top" });
  const fraction = () =>
    progress.evaluate(
      (element) => element.getBoundingClientRect().width / innerWidth,
    );
  await expect.poll(fraction).toBe(0);
  await expect(top).toHaveCount(0);
  await page.evaluate(() =>
    scrollTo(0, (document.documentElement.scrollHeight - innerHeight) / 2),
  );
  await expect.poll(fraction).toBeCloseTo(0.5, 2);
  await expect(top).toBeVisible();
  const bounds = (await top.boundingBox())!;
  expect(bounds.width).toBeGreaterThanOrEqual(44);
  expect(bounds.height).toBeGreaterThanOrEqual(44);
  await top.focus();
  await top.press("Enter");
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(page.getByRole("main")).toBeFocused();
  await expect(top).toHaveCount(0);

  await page.getByRole("contentinfo").scrollIntoViewIfNeeded();
  await expect.poll(fraction).toBeGreaterThan(0.7);
  await page
    .getByRole("contentinfo")
    .getByRole("link", { name: "Services", exact: true })
    .click();
  await expect(page).toHaveURL("/services");
  await expect.poll(fraction).toBe(0);
  await expect(top).toHaveCount(0);
});

test("surface reflections cross-fade on hover and action focus without moving cards", async ({
  page,
  isMobile,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const service = page
    .getByRole("region", { name: "Strategic Insight. Practical Direction." })
    .getByRole("listitem")
    .first();
  await service.scrollIntoViewIfNeeded();
  const bounds = (await service.boundingBox())!;
  await service.getByRole("link").focus();
  await expect
    .poll(() =>
      service.evaluate(
        (element) => getComputedStyle(element, "::after").opacity,
      ),
    )
    .toBe("1");
  expect((await service.boundingBox())!.height).toBeCloseTo(bounds.height, 0);
  expect((await service.boundingBox())!.width).toBeCloseTo(bounds.width, 0);
  await service.getByRole("link").blur();
  if (!isMobile) {
    await page.mouse.move(0, 0);
    await expect
      .poll(() =>
        service.evaluate(
          (element) => getComputedStyle(element, "::after").opacity,
        ),
      )
      .toBe("0");
    await service.hover();
    await expect
      .poll(() =>
        service.evaluate(
          (element) => getComputedStyle(element, "::after").opacity,
        ),
      )
      .toBe("1");
  }
  await page.screenshot({ path: testInfo.outputPath("page-surface.png") });
  await page.goto("/about");
  await page.screenshot({ path: testInfo.outputPath("about-grid.png") });
});

test.describe("shared backgrounds without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("lines and native page actions remain available", async ({ page }) => {
    await page.goto("/about");
    const hero = page.getByRole("main").locator(":scope > section").first();
    expect(
      await hero.evaluate(
        (element) => getComputedStyle(element, "::before").backgroundImage,
      ),
    ).toContain("linear-gradient");
    await expect(page.getByRole("button", { name: "Back to top" })).toHaveCount(
      0,
    );
    await page.getByRole("link", { name: "View Pricing" }).click();
    await expect(page).toHaveURL("/pricing");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Clear Fees. Defined Deliverables.",
      }),
    ).toBeVisible();
  });
});
