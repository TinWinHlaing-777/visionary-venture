import { expect, test } from "@playwright/test";

test("all six service summaries and panels scroll together in the original layout", async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/services");
  const summaries = page.getByRole("main").getByRole("group");
  await expect(summaries).toHaveCount(6);
  await expect(
    page.getByRole("link", { name: "Discuss this engagement", exact: true }),
  ).toHaveCount(6);
  for (const [index, summary] of (await summaries.all()).entries()) {
    const title = await summary.getByRole("heading", { level: 2 }).innerText();
    const section = page.getByRole("region", { name: title, exact: true });
    const included = section.getByRole("list", {
      name: `${title}: What Is Included`,
    });
    await section.scrollIntoViewIfNeeded();
    await expect(summary).toHaveCSS("opacity", "1");
    await expect(summary).toHaveCSS("position", "static");
    await expect(summary).toHaveCSS("transform", "none");
    const beforeLeft = (await summary.boundingBox())!;
    const beforeRight = (await included.boundingBox())!;
    await page.evaluate(() => scrollBy({ top: 120, behavior: "instant" }));
    await expect
      .poll(async () => (await summary.boundingBox())!.y)
      .toBeCloseTo(beforeLeft.y - 120, 0);
    expect((await included.boundingBox())!.y).toBeCloseTo(
      beforeRight.y - 120,
      0,
    );
    if (index < 2)
      await page.screenshot({
        path: testInfo.outputPath(`original-service-${index + 1}.png`),
      });
  }
});

test("native service anchors retain their destinations on reload and history navigation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/services#market-research");
  const market = page.getByRole("heading", {
    name: "Market & Commercial Opportunity Research",
    exact: true,
  });
  await expect(market).toBeInViewport();
  await page.reload();
  await expect(market).toBeInViewport();
  const nav = page.getByRole("navigation", {
    name: "Explore consulting services",
  });
  await nav
    .getByRole("link", { name: "Digital Business Analysis", exact: true })
    .click();
  await expect(
    page.getByRole("heading", {
      name: "Digital Business Analysis",
      exact: true,
    }),
  ).toBeInViewport();
  await nav
    .getByRole("link", { name: "Strategic Business Advisory", exact: true })
    .click();
  await expect(
    page.getByRole("heading", {
      name: "Strategic Business Advisory",
      exact: true,
    }),
  ).toBeInViewport();
  await page.goBack();
  await expect(page).toHaveURL(/#digital-business-analysis$/);
  await expect(
    page.getByRole("heading", {
      name: "Digital Business Analysis",
      exact: true,
    }),
  ).toBeInViewport();
});
