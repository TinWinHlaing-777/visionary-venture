import { expect, test } from "@playwright/test";

test("disclosures, glass cards and navigation use fades without geometric animation", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    const permitted = new Set([
      "offset",
      "computedOffset",
      "easing",
      "composite",
      "opacity",
      "color",
      "backgroundColor",
      "borderTopColor",
      "borderRightColor",
      "borderBottomColor",
      "borderLeftColor",
      "textDecorationColor",
      "outlineColor",
    ]);
    const sample = () => {
      for (const animation of document.getAnimations()) {
        if (!(animation.effect instanceof KeyframeEffect)) continue;
        // The user explicitly restored the hero's continuous decorative orbit.
        if (
          animation.effect.target instanceof Element &&
          animation.effect.target.matches('[data-testid="hero-orbit"]')
        )
          continue;
        // Navigation underlines explicitly draw left to right on interaction.
        if (
          animation instanceof CSSTransition &&
          animation.transitionProperty === "transform" &&
          animation.effect.target instanceof Element &&
          animation.effect.target.matches('nav[aria-label$="navigation"] a')
        )
          continue;
        const disallowed = animation.effect
          .getKeyframes()
          .flatMap((frame) => Object.keys(frame))
          .filter((property) => !permitted.has(property));
        if (
          disallowed.length ||
          animation.effect.getTiming().iterations === Infinity
        )
          document.documentElement.setAttribute(
            "data-non-fade-animation",
            disallowed.join(",") || "infinite",
          );
      }
      for (const element of document.querySelectorAll(
        ".fade-surface, [data-fade-answer]",
      )) {
        const opacity = Number(getComputedStyle(element).opacity);
        if (opacity > 0.1 && opacity < 0.9)
          element.setAttribute("data-fade-frame", "true");
      }
      const card = document.querySelector(
        '[aria-label="Consulting plans"] > li',
      );
      if (card) {
        const opacity = Number(getComputedStyle(card, "::before").opacity);
        if (opacity > 0.1 && opacity < 0.9)
          card.setAttribute("data-glass-fade", "true");
      }
      requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
  });
  await page.goto("/");
  const faq = page.getByRole("region", {
    name: "Questions, Answered Honestly.",
  });
  const question = faq.locator("summary").nth(1);
  await question.scrollIntoViewIfNeeded();
  const answer = faq
    .locator("details")
    .nth(1)
    .getByRole("region", { includeHidden: true });
  await answer.evaluate((element) =>
    element.setAttribute("data-fade-answer", ""),
  );
  await question.click();
  await expect(answer).toHaveAttribute("data-fade-frame", "true");
  const answerHeight = (await answer.boundingBox())!.height;
  await expect(answer).toHaveCSS("opacity", "1");
  expect((await answer.boundingBox())!.height).toBeCloseTo(answerHeight, 0);
  await question.press("Enter");
  await expect(answer).not.toBeVisible();

  const card = page
    .getByRole("list", { name: "Consulting plans" })
    .locator(":scope > li")
    .first();
  const action = card.getByRole("link");
  await action.scrollIntoViewIfNeeded();
  const before = (await card.boundingBox())!;
  if (isMobile) await action.focus();
  else await card.hover();
  await expect(card).toHaveAttribute("data-glass-fade", "true");
  await expect
    .poll(() =>
      card.evaluate((element) => getComputedStyle(element, "::before").opacity),
    )
    .toBe("1");
  expect((await card.boundingBox())!.width).toBeCloseTo(before.width, 0);
  expect((await card.boundingBox())!.height).toBeCloseTo(before.height, 0);
  await expect(card).toHaveCSS("box-shadow", "none");

  if (isMobile) {
    await page.getByRole("button", { name: "Open navigation" }).click();
    const dialog = page.getByRole("dialog", { name: "Navigation" });
    await expect(dialog).toHaveAttribute("data-fade-frame", "true");
    await expect(dialog).toHaveCSS("opacity", "1");
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
  }
  await expect(page.locator("html")).not.toHaveAttribute(
    "data-non-fade-animation",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await question.scrollIntoViewIfNeeded();
  await question.click();
  await expect(answer).toHaveCSS("opacity", "1");
  expect(
    await answer.evaluate((element) => element.getAnimations().length),
  ).toBe(0);
});
