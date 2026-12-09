import { expect, test } from "@playwright/test";
import { validSubmission } from "../fixtures/contact";

test("principles follow pricing with an intact desk image, readable rows and consultancy link", async ({
  page,
  isMobile,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const section = page.getByRole("region", {
    name: "Built on Clarity, Integrity, and Practical Thinking.",
  });
  const pricing = page.getByRole("region", {
    name: "Transparent Pricing. Clear Deliverables.",
  });
  const previousBox = (await pricing.boundingBox())!;
  expect((await section.boundingBox())!.y).toBeGreaterThanOrEqual(
    previousBox.y + previousBox.height - 1,
  );
  const heading = section.getByRole("heading", { level: 2 });
  await heading.scrollIntoViewIfNeeded();
  const image = section.getByRole("img");
  await expect(image).toHaveJSProperty("complete", true);
  expect(
    await image.evaluate(
      (element) => (element as HTMLImageElement).naturalWidth,
    ),
  ).toBeGreaterThan(0);
  const imageBox = (await image.boundingBox())!;
  const headingBox = (await heading.boundingBox())!;
  if (isMobile)
    expect(headingBox.y).toBeGreaterThan(imageBox.y + imageBox.height);
  else expect(headingBox.x).toBeGreaterThan(imageBox.x + imageBox.width);
  await expect(
    section.getByRole("list", { name: "Our Principles" }).getByRole("listitem"),
  ).toHaveCount(3);
  await expect(section.getByRole("heading", { level: 3 })).toHaveText([
    "Clarity",
    "Integrity",
    "Practicality",
  ]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
  ).toBe(false);
  await section.screenshot({ path: testInfo.outputPath("principles.png") });
  await section
    .getByRole("link", { name: "More about the consultancy" })
    .click();
  await expect(page).toHaveURL("/about");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Independent Thinking. Clearer Business Direction.",
    }),
  ).toBeVisible();
});

test("pricing follows the process with complete plans and working inquiry context", async ({
  page,
  isMobile,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const section = page.getByRole("region", {
    name: "Transparent Pricing. Clear Deliverables.",
  });
  const previous = page.getByRole("region", {
    name: "A Clear Process. A More Focused Direction.",
  });
  const previousBox = (await previous.boundingBox())!;
  expect((await section.boundingBox())!.y).toBeGreaterThanOrEqual(
    previousBox.y + previousBox.height - 1,
  );
  await section.getByRole("heading", { level: 2 }).scrollIntoViewIfNeeded();
  const cards = section
    .getByRole("list", { name: "Consulting plans" })
    .locator(":scope > li");
  await expect(cards).toHaveCount(3);
  await expect(cards.nth(1).getByText("Recommended Start")).toBeVisible();
  await expect(cards.nth(1)).toHaveCSS("background-color", "rgb(21, 21, 21)");
  await expect(cards.nth(1)).toHaveCSS("box-shadow", "none");
  const boxes = await cards.evaluateAll((elements) =>
    elements.map((element) => {
      const { x, y, width, height } = element.getBoundingClientRect();
      return { x, y, width, height };
    }),
  );
  if (isMobile)
    expect(boxes[1].y).toBeGreaterThanOrEqual(boxes[0].y + boxes[0].height - 1);
  else {
    expect(boxes[2].y).toBeCloseTo(boxes[0].y, 0);
    expect(boxes[2].height).toBeCloseTo(boxes[0].height, 0);
    const actions = await Promise.all(
      [0, 1, 2].map((index) =>
        cards.nth(index).getByRole("link").boundingBox(),
      ),
    );
    expect(actions[2]!.y).toBeCloseTo(actions[0]!.y, 0);
  }
  await expect(section.getByText(/Online payment is not active/)).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
  ).toBe(false);
  await section.screenshot({ path: testInfo.outputPath("pricing.png") });
  await expect(
    section.getByRole("link", { name: "Full pricing detail" }),
  ).toHaveAttribute("href", "/pricing");
  for (const [label, id, subject] of [
    ["Request a Free Snapshot", "growth-snapshot", "Growth Snapshot"],
    ["Choose Pro", "strategic-audit", "Strategic Audit"],
    ["Apply for Plus Advisory", "growth-advisory", "Growth Advisory"],
  ]) {
    await section.getByRole("link", { name: label }).click();
    await expect(page).toHaveURL(`/contact?plan=${id}`);
    await expect(
      page.getByRole("region", { name: "Enquiry context" }),
    ).toContainText(subject);
    await expect(
      page.getByRole("combobox", { name: "Preferred package *" }),
    ).toBeEnabled();
    await page.goto("/");
  }
  await section
    .getByRole("link", { name: "Discuss a Custom Engagement" })
    .click();
  await expect(
    page.getByRole("region", { name: "Enquiry context" }),
  ).toContainText("Discuss a Custom Engagement");
  await expect(
    page.getByRole("button", { name: "Submit Enquiry" }),
  ).toBeDisabled();
  for (const query of [
    "plan=unknown",
    "plan=strategic-audit&plan=growth-advisory",
    "inquiry=unverified",
  ]) {
    await page.goto(`/contact?${query}`);
    await expect(
      page.getByRole("region", { name: "Enquiry context" }),
    ).toHaveCount(0);
  }
});

test("consulting process follows audiences with four readable stages", async ({
  page,
  isMobile,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const section = page.getByRole("region", {
    name: "A Clear Process. A More Focused Direction.",
  });
  const previous = page.getByRole("region", {
    name: "Built for Businesses Ready to Think Ahead.",
  });
  const previousBox = (await previous.boundingBox())!;
  expect((await section.boundingBox())!.y).toBeGreaterThanOrEqual(
    previousBox.y + previousBox.height - 1,
  );
  await section.getByRole("heading", { level: 2 }).scrollIntoViewIfNeeded();
  const stages = section
    .getByRole("list", { name: "Consulting Process" })
    .getByRole("listitem");
  await expect(stages).toHaveCount(4);
  await expect(section.getByRole("heading", { level: 3 })).toHaveText([
    "Discovery",
    "Assessment",
    "Strategy",
    "Advisory & Review",
  ]);
  const boxes = await stages.evaluateAll((elements) =>
    elements.map((element) => {
      const { x, y, width, height } = element.getBoundingClientRect();
      return { x, y, width, height };
    }),
  );
  if (isMobile) {
    for (let i = 1; i < boxes.length; i++)
      expect(boxes[i].y).toBeGreaterThanOrEqual(
        boxes[i - 1].y + boxes[i - 1].height - 1,
      );
  } else {
    for (let i = 1; i < boxes.length; i++) {
      expect(boxes[i].y).toBeCloseTo(boxes[0].y, 0);
      expect(boxes[i].x).toBeGreaterThan(boxes[i - 1].x);
    }
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
  ).toBe(false);
  await section.screenshot({ path: testInfo.outputPath("process.png") });
});

test("audiences follow consulting services with an intact image and responsive dark layout", async ({
  page,
  isMobile,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const section = page.getByRole("region", {
    name: "Built for Businesses Ready to Think Ahead.",
  });
  const services = page.getByRole("region", {
    name: "Strategic Insight. Practical Direction.",
  });
  const servicesBox = (await services.boundingBox())!;
  expect((await section.boundingBox())!.y).toBeGreaterThanOrEqual(
    servicesBox.y + servicesBox.height - 1,
  );
  const heading = section.getByRole("heading", { level: 2 });
  const image = section.getByRole("img");
  const list = section.getByRole("list", { name: "Who We Work With" });
  await heading.scrollIntoViewIfNeeded();
  await expect(list.getByRole("listitem")).toHaveCount(4);
  await expect(image).toHaveJSProperty("complete", true);
  expect(
    await image.evaluate(
      (element) => (element as HTMLImageElement).naturalWidth,
    ),
  ).toBeGreaterThan(0);
  const headingBox = (await heading.boundingBox())!;
  const imageBox = (await image.boundingBox())!;
  const listBox = (await list.boundingBox())!;
  if (isMobile)
    expect(listBox.y).toBeGreaterThanOrEqual(imageBox.y + imageBox.height);
  else expect(listBox.x).toBeGreaterThan(headingBox.x + headingBox.width);
  await expect(heading).toHaveCSS("color", "rgb(255, 255, 255)");
  await expect(
    section.getByText(/Myanmar businesses are the primary focus/),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
  ).toBe(false);
  await section.screenshot({ path: testInfo.outputPath("audiences.png") });
});

test("six consulting services follow the approach and preserve inquiry context", async ({
  page,
  isMobile,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const section = page.getByRole("region", {
    name: "Strategic Insight. Practical Direction.",
  });
  const approach = page.getByRole("region", {
    name: "Better Decisions Begin With Better Insights.",
  });
  const previous = await approach.boundingBox();
  expect((await section.boundingBox())!.y).toBeGreaterThanOrEqual(
    previous!.y + previous!.height - 1,
  );
  await section.getByRole("heading", { level: 2 }).scrollIntoViewIfNeeded();
  const cards = section
    .getByRole("list", { name: "Consulting Services" })
    .getByRole("listitem");
  await expect(cards).toHaveCount(6);
  await expect(section.getByText("The Problem", { exact: true })).toHaveCount(
    6,
  );
  await expect(
    section.getByText("Potential Value", { exact: true }),
  ).toHaveCount(6);
  const boxes = await cards.evaluateAll((elements) =>
    elements.map((element) => {
      const { x, y, width, height } = element.getBoundingClientRect();
      return { x, y, width, height };
    }),
  );
  if (isMobile)
    expect(boxes[1].y).toBeGreaterThanOrEqual(boxes[0].y + boxes[0].height - 1);
  else {
    expect(boxes[2].y).toBeCloseTo(boxes[0].y, 0);
    expect(boxes[3].y).toBeGreaterThanOrEqual(boxes[0].y + boxes[0].height - 1);
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
  ).toBe(false);
  await section.screenshot({ path: testInfo.outputPath("services.png") });
  await cards
    .nth(4)
    .getByRole("link", {
      name: "Discuss this service: Market & Commercial Opportunity Research",
    })
    .click();
  await expect(page).toHaveURL(
    /\/contact\?service=market-commercial-opportunity-research$/,
  );
  await expect(
    page.getByRole("region", { name: "Enquiry context" }),
  ).toContainText("Market & Commercial Opportunity Research");
  await expect(
    page.getByRole("button", { name: "Submit Enquiry" }),
  ).toBeDisabled();
  await page.goto("/contact?service=unverified-service");
  await expect(
    page.getByRole("region", { name: "Enquiry context" }),
  ).toHaveCount(0);
});

test("section entrances run on arrival, settle, and respect reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  // Observe rendered motion frames, rather than depending on animation-library internals.
  await page.addInitScript(() => {
    const sample = () => {
      for (const element of document.querySelectorAll("[data-scroll-reveal]")) {
        const style = getComputedStyle(element);
        if (Number(style.opacity) < 0.99 || style.transform !== "none") {
          element.setAttribute("data-motion-observed", "true");
        }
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
  await page.goto("/");
  const header = page.getByRole("banner").locator("[data-scroll-reveal]");
  await expect(header).toHaveAttribute("data-fade-observed", "true");
  const hero = page.getByRole("region", {
    name: "See the Opportunity. Shape the Future.",
  });
  await expect(hero.locator("[data-scroll-reveal]").first()).toHaveAttribute(
    "data-motion-observed",
    "true",
  );
  const approach = page.getByRole("region", {
    name: "Better Decisions Begin With Better Insights.",
  });
  const intro = approach.locator("[data-scroll-reveal]").first();
  await approach.getByRole("heading", { level: 2 }).scrollIntoViewIfNeeded();
  await expect(intro).toHaveAttribute("data-motion-observed", "true");
  await expect(intro).toHaveCSS("opacity", "1");
  await expect(intro).toHaveCSS("transform", "none");
  await expect(intro).toHaveAttribute("data-fade-observed", "true");
  const services = page.getByRole("region", {
    name: "Strategic Insight. Practical Direction.",
  });
  const servicesIntro = services.locator("[data-scroll-reveal]").first();
  await services.getByRole("heading", { level: 2 }).scrollIntoViewIfNeeded();
  await expect(servicesIntro).toHaveAttribute("data-motion-observed", "true");
  await expect(servicesIntro).toHaveCSS("opacity", "1");
  await expect(servicesIntro).toHaveCSS("transform", "none");
  await expect(servicesIntro).toHaveAttribute("data-fade-observed", "true");
  const audience = page.getByRole("region", {
    name: "Built for Businesses Ready to Think Ahead.",
  });
  const audienceIntro = audience.locator("[data-scroll-reveal]").first();
  await audience.getByRole("heading", { level: 2 }).scrollIntoViewIfNeeded();
  await expect(audienceIntro).toHaveAttribute("data-fade-observed", "true");
  await expect(audienceIntro).toHaveCSS("opacity", "1");
  await expect(audienceIntro).toHaveCSS("transform", "none");
  const process = page.getByRole("region", {
    name: "A Clear Process. A More Focused Direction.",
  });
  const processIntro = process.locator("[data-scroll-reveal]").first();
  await process.getByRole("heading", { level: 2 }).scrollIntoViewIfNeeded();
  await expect(processIntro).toHaveAttribute("data-fade-observed", "true");
  await expect(processIntro).toHaveCSS("opacity", "1");
  const firstStage = process.getByRole("listitem").first();
  await firstStage.scrollIntoViewIfNeeded();
  await expect(firstStage).toHaveAttribute("data-fade-observed", "true");
  await expect(firstStage).toHaveCSS("opacity", "1");
  await expect(firstStage).toHaveCSS("transform", "none");
  const pricing = page.getByRole("region", {
    name: "Transparent Pricing. Clear Deliverables.",
  });
  const pricingIntro = pricing.locator("[data-scroll-reveal]").first();
  await pricing.getByRole("heading", { level: 2 }).scrollIntoViewIfNeeded();
  await expect(pricingIntro).toHaveAttribute("data-fade-observed", "true");
  await expect(pricingIntro).toHaveCSS("opacity", "1");
  const principles = page.getByRole("region", {
    name: "Built on Clarity, Integrity, and Practical Thinking.",
  });
  const principlesHeading = principles.getByRole("heading", { level: 2 });
  const principlesIntro = principles.locator("[data-scroll-reveal]").filter({
    has: page.getByRole("heading", {
      level: 2,
      name: "Built on Clarity, Integrity, and Practical Thinking.",
    }),
  });
  await principlesHeading.scrollIntoViewIfNeeded();
  await expect(principlesIntro).toHaveAttribute("data-fade-observed", "true");
  await expect(principlesIntro).toHaveCSS("opacity", "1");
  const firstPrinciple = principles.getByRole("listitem").first();
  await firstPrinciple.scrollIntoViewIfNeeded();
  await expect(firstPrinciple).toHaveAttribute("data-fade-observed", "true");
  await expect(firstPrinciple).toHaveCSS("opacity", "1");
  for (const name of [
    "Questions, Answered Honestly.",
    "Let's Explore Your Next Opportunity.",
  ]) {
    const section = page.getByRole("region", { name, exact: true });
    const heading = section.getByRole("heading", { level: 2 });
    const reveal = section.locator("[data-scroll-reveal]").filter({
      has: page.getByRole("heading", { level: 2, name, exact: true }),
    });
    await heading.scrollIntoViewIfNeeded();
    await expect(reveal).toHaveAttribute("data-fade-observed", "true");
    await expect(reveal).toHaveCSS("opacity", "1");
    await expect(reveal).toHaveCSS("transform", "none");
  }
  const footer = page.getByRole("contentinfo");
  await footer.scrollIntoViewIfNeeded();
  await expect(footer.locator("[data-scroll-reveal]").first()).toHaveAttribute(
    "data-fade-observed",
    "true",
  );
  await expect(footer.locator("[data-scroll-reveal]").first()).toHaveCSS(
    "opacity",
    "1",
  );
  await intro.evaluate((element) =>
    element.removeAttribute("data-motion-observed"),
  );
  await page.evaluate(() => window.scrollTo(0, 0));
  await approach.getByRole("heading", { level: 2 }).scrollIntoViewIfNeeded();
  await page.evaluate(
    () =>
      new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      ),
  );
  await expect(intro).not.toHaveAttribute("data-motion-observed", "true");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await approach.getByRole("heading", { level: 2 }).scrollIntoViewIfNeeded();
  await expect(intro).toHaveCSS("opacity", "1");
  await expect(intro).toHaveCSS("transform", "none");
  await expect(page.locator("[data-motion-observed]")).toHaveCount(0);
});

test.describe("progressive enhancement", () => {
  test.use({ javaScriptEnabled: false });
  test("section content remains readable without JavaScript", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const approach = page.getByRole("region", {
      name: "Better Decisions Begin With Better Insights.",
    });
    await expect(approach.getByRole("heading", { level: 2 })).toBeVisible();
    await expect(approach.getByRole("listitem")).toHaveCount(3);
    for (const reveal of await page.locator("[data-scroll-reveal]").all()) {
      await expect(reveal).toHaveCSS("opacity", "1");
      await expect(reveal).toHaveCSS("transform", "none");
    }
  });
});

test("approach follows the hero with readable steps on every screen", async ({
  page,
  isMobile,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const section = page.getByRole("region", {
    name: "Better Decisions Begin With Better Insights.",
  });
  const hero = page.getByRole("region", {
    name: "See the Opportunity. Shape the Future.",
  });
  const heroBox = await hero.boundingBox();
  const sectionBox = await section.boundingBox();
  expect(sectionBox!.y).toBeGreaterThanOrEqual(
    heroBox!.y + heroBox!.height - 1,
  );
  await section.scrollIntoViewIfNeeded();
  await expect(section.getByRole("heading", { level: 2 })).toBeVisible();
  const steps = section
    .getByRole("list", { name: "Our Approach" })
    .getByRole("listitem");
  await expect(steps).toHaveCount(3);
  await expect(section.getByRole("heading", { level: 3 })).toHaveText([
    "Understand",
    "Identify",
    "Prioritize",
  ]);
  const boxes = await steps.evaluateAll((elements) =>
    elements.map((element) => {
      const { x, y, width, height } = element.getBoundingClientRect();
      return { x, y, width, height };
    }),
  );
  if (isMobile) {
    expect(boxes[1].y).toBeGreaterThanOrEqual(boxes[0].y + boxes[0].height - 1);
    expect(boxes[2].y).toBeGreaterThanOrEqual(boxes[1].y + boxes[1].height - 1);
  } else {
    expect(boxes[1].x).toBeGreaterThanOrEqual(boxes[0].x + boxes[0].width - 1);
    expect(boxes[2].x).toBeGreaterThanOrEqual(boxes[1].x + boxes[1].width - 1);
    expect(boxes[2].y).toBeCloseTo(boxes[0].y, 0);
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    ),
  ).toBe(false);
  await section.screenshot({ path: testInfo.outputPath("approach.png") });
});

test("home renders accessible layout and responsive styles", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "See the Opportunity. Shape the Future.",
      level: 1,
    }),
  ).toBeVisible();
  await expect(page.getByRole("banner")).toBeVisible();
  const logo = page
    .getByRole("banner")
    .getByRole("link", { name: "Visionary Venture home" })
    .locator("img");
  await expect(logo).toBeVisible();
  await expect(logo).toHaveJSProperty("complete", true);
  expect(
    await logo.evaluate((image) => (image as HTMLImageElement).naturalWidth),
  ).toBeGreaterThan(0);
  await expect(page.getByRole("contentinfo")).toBeVisible();
  await expect(
    page.getByText("Clarity in strategy. Confidence in execution."),
  ).toBeVisible();
  const heroImage = page.getByRole("img", {
    name: "Intersecting black architectural planes against a pale gray sky",
  });
  await expect(heroImage).toBeVisible();
  await expect(heroImage).toHaveJSProperty("complete", true);
  expect(
    await heroImage.evaluate(
      (image) => (image as HTMLImageElement).naturalWidth,
    ),
  ).toBeGreaterThan(0);
  await expect(page).toHaveTitle("Home | Visionary Venture");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
  // The foundation has no approved canonical origin configured.
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(0);
  const layout = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth > window.innerWidth,
    headingSize: parseFloat(
      getComputedStyle(document.querySelector("h1")!).fontSize,
    ),
    bodyFont: getComputedStyle(document.body).fontFamily,
  }));
  expect(layout.overflow).toBe(false);
  expect(layout.headingSize).toBeGreaterThanOrEqual(32);
  expect(layout.bodyFont.toLowerCase()).toContain("geist");
  expect(errors).toEqual([]);
  await page.screenshot({
    path: testInfo.outputPath("home.png"),
    fullPage: true,
  });
});

test("hero actions lead to services and contact", async ({ page }) => {
  for (const [name, destination, heading] of [
    [
      "Explore Our Services",
      "/services",
      "Strategic Insight. Practical Direction.",
    ],
    [
      "Discuss Your Business",
      "/contact",
      "Let's Explore Your Next Opportunity.",
    ],
    [/Our Focus/, "/services", "Strategic Insight. Practical Direction."],
  ] as const) {
    await page.goto("/");
    await page.getByRole("main").getByRole("link", { name }).click();
    await expect(page).toHaveURL(new RegExp(`${destination}$`));
    await expect(
      page.getByRole("heading", { level: 1, name: heading }),
    ).toBeVisible();
  }
});

test("keyboard users can skip to the page content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
});

test("navbar stays visible and usable after scrolling", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight),
  );
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(0);
  const header = page.getByRole("banner");
  await expect.poll(async () => (await header.boundingBox())?.y).toBe(0);
  if (isMobile)
    await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation", {
      name: isMobile ? "Mobile navigation" : "Main navigation",
    })
    .getByRole("link", { name: "About", exact: true })
    .click();
  await expect(page).toHaveURL(/\/about$/);
});

test("hero dot orbits smoothly and stops for reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const orbit = page.getByTestId("hero-orbit");
  await expect(orbit).toHaveCSS("animation-duration", "28s");
  await expect(orbit).toHaveCSS("animation-timing-function", "linear");
  await expect(orbit).toHaveCSS("animation-iteration-count", "infinite");
  await expect(orbit).toHaveCSS("animation-play-state", "running");
  const before = await orbit.evaluate(
    (element) => getComputedStyle(element).transform,
  );
  await expect
    .poll(() =>
      orbit.evaluate((element) => getComputedStyle(element).transform),
    )
    .not.toBe(before);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect
    .poll(() => orbit.evaluate((element) => element.getAnimations().length))
    .toBe(0);
  await expect(orbit).toHaveCSS("animation-name", "none");
  const still = await orbit.evaluate(
    (element) => getComputedStyle(element).transform,
  );
  await page.evaluate(
    () =>
      new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      ),
  );
  expect(
    await orbit.evaluate((element) => getComputedStyle(element).transform),
  ).toBe(still);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(orbit).toHaveCSS("animation-play-state", "running");
  expect(
    await orbit.evaluate((element) => element.getAnimations().length),
  ).toBe(1);
});

test("navigation opens, closes and follows a route", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  if (isMobile) {
    const trigger = page.getByRole("button", { name: "Open navigation" });
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: "Navigation" });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toBeFocused();
    await trigger.click();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "About", exact: true })
      .click();
    await expect(dialog).not.toBeVisible();
  } else {
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "About", exact: true })
      .click();
  }
  await expect(page).toHaveURL(/\/about$/);
  await expect(
    page.getByRole("heading", {
      name: "Independent Thinking. Clearer Business Direction.",
      level: 1,
    }),
  ).toBeVisible();
  if (isMobile)
    await page.getByRole("button", { name: "Open navigation" }).click();
  const navigation = page.getByRole("navigation", {
    name: isMobile ? "Mobile navigation" : "Main navigation",
  });
  await expect(
    navigation.getByRole("link", { name: "About", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  await expect(
    navigation.getByRole("link", { name: "Home", exact: true }),
  ).not.toHaveAttribute("aria-current", "page");
  await navigation.getByRole("link", { name: "Insights", exact: true }).click();
  await expect(page).toHaveURL(/\/insights$/);
  await expect(
    page.getByRole("heading", {
      name: "Thinking You Can Use Before You Commit.",
      level: 1,
    }),
  ).toBeVisible();
  if (isMobile)
    await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole(isMobile ? "dialog" : "banner")
    .getByRole("link", { name: "Discuss Your Business", exact: true })
    .click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(
    page.getByRole("heading", {
      name: "Let's Explore Your Next Opportunity.",
      level: 1,
    }),
  ).toBeVisible();
});

test("approved scaffold routes and missing projects respond correctly", async ({
  page,
}) => {
  for (const [path, heading] of [
    ["/services", "Strategic Insight. Practical Direction."],
    ["/pricing", "Clear Fees. Defined Deliverables."],
    ["/portfolio", "Portfolio"],
    ["/contact", "Let's Explore Your Next Opportunity."],
  ]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { name: heading, exact: true, level: 1 }),
    ).toBeVisible();
  }
  await expect(
    page.getByRole("button", { name: "Submit Enquiry" }),
  ).toBeDisabled();
  const missing = await page.goto("/portfolio/unverified-project");
  expect(missing?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: "Page not found" }),
  ).toBeVisible();
});

test("API never reports fake contact success and preview stays unindexed", async ({
  request,
}) => {
  const health = await request.get("/api/health");
  expect(health.status()).toBe(200);
  expect(await health.json()).toEqual({ status: "ok" });
  const response = await request.post("/api/contact", {
    headers: { origin: "http://127.0.0.1:3100" },
    data: validSubmission,
  });
  expect(response.status()).toBe(503);
  expect(await response.json()).toEqual({
    error: "Message delivery is not configured.",
  });
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "Disallow: /",
  );
  const image = await request.get("/opengraph-image");
  expect(image.status()).toBe(200);
  expect(image.headers()["content-type"]).toContain("image/png");
});
