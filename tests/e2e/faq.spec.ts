import { expect, test } from "@playwright/test";

test("FAQ follows principles, supports native disclosure controls and preserves resource destinations", async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const section = page.getByRole("region", {
    name: "Questions, Answered Honestly.",
  });
  const previous = page.getByRole("region", {
    name: "Built on Clarity, Integrity, and Practical Thinking.",
  });
  const previousBox = (await previous.boundingBox())!;
  expect((await section.boundingBox())!.y).toBeGreaterThanOrEqual(
    previousBox.y + previousBox.height - 1,
  );
  const summaries = section.locator("summary");
  await expect(summaries).toHaveCount(8);
  await section.getByRole("heading", { level: 2 }).scrollIntoViewIfNeeded();
  const firstAnswer = section.getByRole("region", {
    name: "What happens after I request a Free Growth Snapshot?",
  });
  await expect(firstAnswer).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath("faq-start.png") });
  await summaries.nth(1).focus();
  await summaries.nth(1).press("Enter");
  await expect(
    section.getByRole("region", {
      name: "What is the difference between Pro and Plus?",
    }),
  ).toBeVisible();
  await expect(firstAnswer).toBeHidden();
  await expect(section.locator("details[open]")).toHaveCount(1);
  await summaries.nth(1).press("Space");
  await expect(section.locator("details[open]")).toHaveCount(0);
  for (let index = 2; index < 8; index++) {
    await summaries.nth(index).click();
    await expect(section.locator("details[open]")).toHaveCount(1);
    await expect(section.locator("details").nth(index)).toHaveAttribute(
      "open",
      "",
    );
  }
  await expect(
    section.getByRole("region", {
      name: "How do you handle confidential information?",
    }),
  ).toContainText(
    "Formal privacy and confidentiality terms are being finalized",
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
  ).toBe(false);
  for (const [label, href, heading] of [
    [
      "Compare packages in detail",
      "/pricing",
      "Clear Fees. Defined Deliverables.",
    ],
    ["Privacy Policy (draft)", "/privacy", "Privacy Policy (draft)"],
    ["Terms of Service (draft)", "/terms", "Terms of Service (draft)"],
  ]) {
    await section.getByRole("link", { name: label }).click();
    await expect(page).toHaveURL(href);
    await expect(
      page.getByRole("heading", { level: 1, name: heading, exact: true }),
    ).toBeVisible();
    await page.goto("/");
  }
});

test("FAQ left column stays fixed through the desktop scroll range and releases at its boundary", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const section = page.getByRole("region", {
    name: "Questions, Answered Honestly.",
  });
  const sidebar = section.getByRole("complementary", {
    name: "FAQ introduction and resources",
  });
  const firstQuestion = section.locator("summary").first();
  await firstQuestion.scrollIntoViewIfNeeded();
  if (isMobile) {
    await expect(sidebar).toHaveCSS("position", "static");
    const before = (await sidebar.boundingBox())!.y;
    await page.evaluate(() => window.scrollBy(0, 100));
    await expect
      .poll(async () => (await sidebar.boundingBox())!.y)
      .toBeLessThan(before - 80);
    return;
  }
  await expect(sidebar).toHaveCSS("position", "sticky");
  const geometry = await sidebar.evaluate((element) => {
    const parent = element.parentElement!;
    const right = parent.lastElementChild!;
    return {
      start: right.getBoundingClientRect().top + scrollY,
      end: right.getBoundingClientRect().bottom + scrollY,
      sidebarHeight: element.getBoundingClientRect().height,
      pinnedTop: parseFloat(getComputedStyle(element).top),
    };
  });
  const distance = geometry.end - geometry.start - geometry.sidebarHeight;
  expect(distance).toBeGreaterThan(100);
  const positions: Array<{ left: number; right: number }> = [];
  for (const fraction of [0.05, 0.5, 0.95]) {
    const target = geometry.start - geometry.pinnedTop + distance * fraction;
    await page.evaluate((top) => window.scrollTo(0, top), target);
    await expect
      .poll(async () => (await sidebar.boundingBox())!.y)
      .toBeCloseTo(geometry.pinnedTop, 0);
    positions.push({
      left: (await sidebar.boundingBox())!.y,
      right: (await firstQuestion.boundingBox())!.y,
    });
  }
  expect(positions[2].right).toBeLessThan(positions[0].right - distance * 0.8);
  await page.evaluate(
    (top) => window.scrollTo(0, top),
    geometry.end - geometry.pinnedTop - geometry.sidebarHeight + 60,
  );
  await expect
    .poll(async () => (await sidebar.boundingBox())!.y)
    .toBeLessThan(geometry.pinnedTop - 20);
  const bounds = await sidebar.evaluate((element) => ({
    bottom: element.getBoundingClientRect().bottom,
    parentBottom: element.parentElement!.getBoundingClientRect().bottom,
  }));
  expect(bounds.bottom).toBeLessThanOrEqual(bounds.parentBottom + 1);
  const header = (await page.getByRole("banner").boundingBox())!;
  expect(header.y).toBeCloseTo(0, 0);
});

test.describe("FAQ without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("all original answers remain available through native disclosure controls", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const section = page.getByRole("region", {
      name: "Questions, Answered Honestly.",
    });
    const summaries = section.locator("summary");
    await expect(summaries).toHaveCount(8);
    await summaries.nth(1).click();
    await expect(
      section.getByRole("region", {
        name: "What is the difference between Pro and Plus?",
      }),
    ).toContainText("one-time $399 project");
    await expect(section.locator("details[open]")).toHaveCount(1);
    await summaries.last().focus();
    await summaries.last().press("Enter");
    await expect(
      section.getByRole("region", {
        name: "How do you handle confidential information?",
      }),
    ).toBeVisible();
  });
});
