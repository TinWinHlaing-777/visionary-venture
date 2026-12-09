import { expect, test } from "@playwright/test";

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test(`carousel hydrates cleanly with ${reducedMotion} motion on direct loads and reloads`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));
    await page.emulateMedia({ reducedMotion });
    const carousel = page.getByRole("region", {
      name: "Consultancy perspectives",
    });
    const verifyHydration = async () => {
      await expect(carousel).toHaveAttribute("data-enhanced", "true");
      await expect(carousel).toHaveAttribute(
        "data-playing",
        reducedMotion === "reduce" ? "false" : "true",
      );
      await expect(carousel.locator("[aria-live]")).toHaveAttribute(
        "aria-live",
        reducedMotion === "reduce" ? "polite" : "off",
      );
      await expect(carousel.getByRole("button")).toHaveCount(4);
      expect(errors).toEqual([]);
    };
    await page.goto("/about");
    await verifyHydration();
    await page.reload();
    await verifyHydration();
  });
}

test("progress bars track autoplay, freeze on pause and support direct and keyboard navigation", async ({
  page,
  isMobile,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.clock.install();
  await page.goto("/about");
  const carousel = page.getByRole("region", {
    name: "Consultancy perspectives",
  });
  const choice = (number: number) =>
    carousel.getByRole("button", {
      name: new RegExp(`^Show slide ${number}:`),
    });
  const slide = (number: number) =>
    carousel.getByRole("group", { name: new RegExp(`^${number} of 4:`) });
  const fraction = (number: number) =>
    choice(number)
      .locator("span > span")
      .evaluate(
        (element) =>
          new DOMMatrixReadOnly(getComputedStyle(element).transform).a,
      );
  const trackWidth = async (number: number) =>
    (await choice(number).locator(":scope > span").boundingBox())!.width;
  const compactLimit = isMobile ? 26 : 12;
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await page.clock.fastForward(10000);
  await expect(choice(1)).toHaveAttribute("aria-current", "true");
  await carousel.scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  await expect(carousel.getByRole("button")).toHaveCount(4);
  await expect(carousel.getByRole("button")).toHaveText(["", "", "", ""]);
  await expect(
    carousel.getByRole("button", {
      name: /^(Previous slide|Next slide|Pause automatic slides|Start automatic slides)$/,
    }),
  ).toHaveCount(0);
  const control = (await choice(1).boundingBox())!;
  expect(control.width).toBeGreaterThanOrEqual(isMobile ? 44 : 24);
  expect(control.height).toBeGreaterThanOrEqual(44);
  await page.clock.runFor(2000);
  await expect.poll(() => trackWidth(1)).toBeGreaterThan(48);
  await expect.poll(() => trackWidth(2)).toBeLessThanOrEqual(compactLimit);
  await expect.poll(() => trackWidth(3)).toBeLessThanOrEqual(compactLimit);
  await expect.poll(() => trackWidth(4)).toBeLessThanOrEqual(compactLimit);
  const secondTrack = (await choice(2).locator(":scope > span").boundingBox())!;
  const thirdTrack = (await choice(3).locator(":scope > span").boundingBox())!;
  expect(secondTrack.height).toBe(5);
  expect(thirdTrack.x - secondTrack.x - secondTrack.width).toBeLessThanOrEqual(
    21,
  );
  await expect.poll(() => fraction(1)).toBeGreaterThan(0.2);
  await expect.poll(() => fraction(1)).toBeLessThan(0.4);
  const before = (await carousel.boundingBox())!;
  await page.clock.fastForward(8100);
  await expect(choice(2)).toHaveAttribute("aria-current", "true");
  await expect.poll(() => trackWidth(2)).toBeGreaterThan(48);
  await expect.poll(() => trackWidth(1)).toBeLessThanOrEqual(compactLimit);
  expect((await choice(1).boundingBox())!.width).toBeGreaterThanOrEqual(
    isMobile ? 44 : 24,
  );
  await expect.poll(() => fraction(1)).toBe(1);
  await expect.poll(() => fraction(3)).toBe(0);
  await expect(slide(1)).toHaveCount(0);
  await expect(
    slide(2).getByRole("heading", { name: "Find what deserves attention." }),
  ).toBeVisible();
  expect((await carousel.boundingBox())!.height).toBeCloseTo(before.height, 0);
  if (!isMobile) {
    await page.clock.runFor(2000);
    await carousel.hover();
    const frozen = await fraction(2);
    await page.clock.fastForward(10000);
    await expect(choice(2)).toHaveAttribute("aria-current", "true");
    expect(await fraction(2)).toBeCloseTo(frozen, 2);
    await page.mouse.move(0, 0);
    await page.clock.runFor(1000);
    await expect.poll(() => fraction(2)).toBeGreaterThan(frozen + 0.1);
    await page.clock.fastForward(8100);
    await expect(choice(3)).toHaveAttribute("aria-current", "true");
  }
  const paused = isMobile ? 2 : 3;
  await choice(paused).click();
  await expect(carousel).toHaveAttribute("data-playing", "false");
  const stopped = await fraction(paused);
  await page.mouse.move(0, 0);
  await page.clock.fastForward(10000);
  await expect(choice(paused)).toHaveAttribute("aria-current", "true");
  expect(await fraction(paused)).toBeCloseTo(stopped, 2);
  await choice(paused).click();
  await expect(carousel).toHaveAttribute("data-playing", "true");
  await page.mouse.move(0, 0);
  await page.clock.fastForward(8100);
  await expect(choice(paused + 1)).toHaveAttribute("aria-current", "true");
  await choice(1).focus();
  await choice(1).press("End");
  await expect(choice(4)).toBeFocused();
  await expect(choice(4)).toHaveAttribute("aria-current", "true");
  await choice(4).press("ArrowRight");
  await expect(choice(1)).toBeFocused();
  await expect(choice(1)).toHaveAttribute("aria-current", "true");
  await expect.poll(() => fraction(4)).toBe(0);
  await page.clock.fastForward(10000);
  await expect(choice(1)).toHaveAttribute("aria-current", "true");
  await choice(4).click();
  await expect(choice(4)).toHaveAttribute("aria-current", "true");
  await slide(4).getByText("Read full context").click();
  await expect(slide(4).getByText(/^Where evidence is limited,/)).toBeVisible();
  await expect(slide(4).getByRole("img")).toHaveJSProperty("complete", true);
  await expect(slide(4)).toHaveCSS("opacity", "1");
  await page.screenshot({
    path: testInfo.outputPath("about-carousel-context.png"),
  });
  await choice(1).click();
  await choice(1).click();
  await page.mouse.move(0, 0);
  await page.clock.runFor(2500);
  await expect(slide(1)).toHaveCSS("opacity", "1");
  await carousel.screenshot({
    path: testInfo.outputPath("about-carousel.png"),
  });
  await choice(3).click();
  await expect.poll(() => fraction(1)).toBe(1);
  await choice(1).click();
  await expect.poll(() => fraction(3)).toBe(0);
  await expect.poll(() => fraction(1)).toBe(0);
});

test("reduced motion disables autoplay while every original context stays available", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.goto("/about");
  const carousel = page.getByRole("region", {
    name: "Consultancy perspectives",
  });
  await carousel.scrollIntoViewIfNeeded();
  await expect(carousel.getByRole("button")).toHaveCount(4);
  await expect(carousel).toHaveAttribute("data-playing", "false");
  expect(
    await carousel
      .getByRole("button", { name: "Show slide 1: Perspective" })
      .locator("span > span")
      .evaluate(
        (element) =>
          new DOMMatrixReadOnly(getComputedStyle(element).transform).a,
      ),
  ).toBe(1);
  await page.clock.fastForward(20000);
  await expect(
    carousel.getByRole("button", { name: "Show slide 1: Perspective" }),
  ).toHaveAttribute("aria-current", "true");
  const texts = [
    /^Through structured analysis,/,
    /^Our work sits at the intersection/,
    /^Engagements are deliberately scoped\./,
    /^Where evidence is limited,/,
  ];
  for (const [index, text] of texts.entries()) {
    await carousel
      .getByRole("button", { name: new RegExp(`^Show slide ${index + 1}:`) })
      .click();
    const slide = carousel.getByRole("group", {
      name: new RegExp(`^${index + 1} of 4:`),
    });
    await slide.getByText("Read full context").click();
    await expect(slide.getByText(text)).toBeVisible();
    expect(
      await slide.evaluate((element) => element.getAnimations().length),
    ).toBe(0);
    const image = slide.getByRole("img");
    await expect(image).toHaveJSProperty("complete", true);
    expect(
      await image.evaluate(
        (element) => (element as HTMLImageElement).naturalWidth,
      ),
    ).toBeGreaterThan(0);
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
  ).toBe(false);
});

test.describe("image stories without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("native scrolling and disclosures preserve all four stories", async ({
    page,
  }) => {
    await page.goto("/about");
    const carousel = page.getByRole("region", {
      name: "Consultancy perspectives",
    });
    await expect(carousel).toHaveAttribute("data-playing", "false");
    await expect(carousel.locator("[aria-live]")).toHaveAttribute(
      "aria-live",
      "polite",
    );
    await expect(
      carousel.getByRole("group", { name: /^\d of 4:/ }),
    ).toHaveCount(4);
    await expect(carousel.getByRole("img")).toHaveCount(4);
    const evidence = carousel.getByRole("group", { name: "4 of 4: Evidence" });
    await evidence.getByText("Read full context").click();
    await expect(
      evidence.getByText(/^Where evidence is limited,/),
    ).toBeVisible();
    await expect(
      carousel.getByText(
        "Scroll through the images to explore each perspective.",
      ),
    ).toBeVisible();
    await expect(carousel.getByRole("button")).toHaveCount(0);
  });
});
