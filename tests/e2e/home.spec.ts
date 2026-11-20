import { expect, test } from "@playwright/test";

test("home renders accessible layout and responsive styles", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Visionary Venture", level: 1 }),
  ).toBeVisible();
  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
  await expect(page.getByText(/Development preview/)).toBeVisible();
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
  expect(layout.headingSize).toBeGreaterThan(40);
  expect(layout.bodyFont.toLowerCase()).toContain("geist");
  expect(errors).toEqual([]);
  await page.screenshot({
    path: testInfo.outputPath("home.png"),
    fullPage: true,
  });
});

test("keyboard users can skip to the page content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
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
    page.getByRole("heading", { name: "About", level: 1 }),
  ).toBeVisible();
});

test("approved scaffold routes and missing projects respond correctly", async ({
  page,
}) => {
  for (const [path, heading] of [
    ["/services", "Services"],
    ["/pricing", "Pricing"],
    ["/portfolio", "Portfolio"],
    ["/contact", "Contact"],
  ]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { name: heading, exact: true, level: 1 }),
    ).toBeVisible();
  }
  await expect(
    page.getByRole("button", { name: "Submission unavailable" }),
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
    data: {
      name: "Test Person",
      email: "test@example.com",
      subject: "Website inquiry",
      message: "A development message with enough detail.",
    },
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
