import { expect, test } from "@playwright/test";

test("navigation underlines draw from the left and preserve the current page", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  if (isMobile)
    await page.getByRole("button", { name: "Open navigation" }).click();
  const navigation = page.getByRole("navigation", {
    name: isMobile ? "Mobile navigation" : "Main navigation",
  });
  const home = navigation.getByRole("link", { name: "Home", exact: true });
  const about = navigation.getByRole("link", { name: "About", exact: true });
  await expect(home).toHaveAttribute("aria-current", "page");
  const scale = () =>
    about.evaluate(
      (element) =>
        new DOMMatrixReadOnly(getComputedStyle(element, "::after").transform).a,
    );
  expect(await scale()).toBe(0);
  await about.evaluate((element) => {
    const sample = () => {
      const style = getComputedStyle(element, "::after");
      const scale = new DOMMatrixReadOnly(style.transform).a;
      if (scale > 0 && scale < 1 && style.opacity === "1")
        element.setAttribute("data-underline-drawing", "true");
      if (scale < 1) requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
  });
  if (isMobile) {
    await home.focus();
    await page.keyboard.press("Tab");
    await expect(about).toBeFocused();
  } else await about.hover();
  await expect(about).toHaveAttribute("data-underline-drawing", "true");
  await expect.poll(scale).toBe(1);
  const origin = await about.evaluate(
    (element) => getComputedStyle(element, "::after").transformOrigin,
  );
  expect(origin.startsWith("0px ")).toBe(true);
  expect(
    await home.evaluate(
      (element) =>
        new DOMMatrixReadOnly(getComputedStyle(element, "::after").transform).a,
    ),
  ).toBe(1);
  await home.focus();
  await home.hover();
  await expect.poll(scale).toBe(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.keyboard.press("Tab");
  await expect(about).toBeFocused();
  await expect.poll(scale).toBe(1);
  expect(
    await about.evaluate((element) =>
      Number.parseFloat(
        getComputedStyle(element, "::after").transitionDuration,
      ),
    ),
  ).toBeLessThanOrEqual(0.00001);
});
