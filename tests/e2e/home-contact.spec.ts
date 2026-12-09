import { expect, test } from "@playwright/test";

test("contact follows FAQ with the supplied form layout and disabled delivery", async ({
  page,
  isMobile,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const section = page.getByRole("region", {
    name: "Let's Explore Your Next Opportunity.",
  });
  const faq = page.getByRole("region", {
    name: "Questions, Answered Honestly.",
  });
  const previousBox = (await faq.boundingBox())!;
  expect((await section.boundingBox())!.y).toBeGreaterThanOrEqual(
    previousBox.y + previousBox.height - 1,
  );
  const form = section.getByRole("form", {
    name: "Business enquiry form",
  });
  const heading = section.getByRole("heading", { level: 2 });
  await heading.scrollIntoViewIfNeeded();
  for (const label of [
    "Full name *",
    "Business email *",
    "Company or brand *",
    "Website URL",
    "Industry *",
    "Preferred package *",
    "Primary business challenge *",
    "Business objective *",
    "Additional details",
  ]) {
    await expect(form.getByLabel(label, { exact: true })).toBeEnabled();
  }
  await expect(
    form.getByRole("button", { name: "Submit Enquiry" }),
  ).toBeDisabled();
  await expect(form.getByRole("checkbox")).toBeEnabled();
  await expect(form.getByLabel("Additional details")).toHaveAttribute(
    "maxlength",
    "500",
  );
  await expect(form.getByText("0/500")).toBeVisible();
  await expect(form.getByRole("status")).toContainText(
    "Sending is not available yet",
  );
  const name = (await form.getByLabel("Full name *").boundingBox())!;
  const email = (await form.getByLabel("Business email *").boundingBox())!;
  const formBox = (await form.boundingBox())!;
  const headingBox = (await heading.boundingBox())!;
  if (isMobile) {
    expect(formBox.y).toBeGreaterThan(headingBox.y + headingBox.height);
    expect(email.y).toBeGreaterThanOrEqual(name.y + name.height);
  } else {
    expect(formBox.x).toBeGreaterThan(headingBox.x + headingBox.width);
    expect(email.y).toBeCloseTo(name.y, 0);
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
  ).toBe(false);
  await page.screenshot({ path: testInfo.outputPath("home-contact.png") });
  await section.getByRole("link", { name: "Full contact page" }).click();
  await expect(page).toHaveURL("/contact");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Let's Explore Your Next Opportunity.",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Submit Enquiry" }),
  ).toBeDisabled();
});

test("contact introduction stays pinned while the form scrolls and ends with its section", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const section = page.getByRole("region", {
    name: "Let's Explore Your Next Opportunity.",
  });
  const sidebar = section.getByRole("complementary", {
    name: "Contact introduction",
  });
  const form = section.getByRole("form", {
    name: "Business enquiry form",
  });
  await form.scrollIntoViewIfNeeded();
  if (isMobile) {
    await expect(sidebar).toHaveCSS("position", "static");
    const before = (await sidebar.boundingBox())!.y;
    await page.evaluate(() => scrollBy(0, 100));
    await expect
      .poll(async () => (await sidebar.boundingBox())!.y)
      .toBeLessThan(before - 80);
    return;
  }
  const geometry = await sidebar.evaluate((element) => {
    const frame = element.parentElement!.lastElementChild!;
    return {
      start: frame.getBoundingClientRect().top + scrollY,
      end: frame.getBoundingClientRect().bottom + scrollY,
      height: element.getBoundingClientRect().height,
      top: parseFloat(getComputedStyle(element).top),
    };
  });
  expect(geometry.height + geometry.top).toBeLessThanOrEqual(
    page.viewportSize()!.height,
  );
  const range = geometry.end - geometry.start - geometry.height;
  expect(range).toBeGreaterThan(100);
  const formPositions: number[] = [];
  for (const fraction of [0.05, 0.5, 0.95]) {
    await page.evaluate(
      (top) => scrollTo(0, top),
      geometry.start - geometry.top + range * fraction,
    );
    await expect
      .poll(async () => (await sidebar.boundingBox())!.y)
      .toBeCloseTo(geometry.top, 0);
    formPositions.push((await form.boundingBox())!.y);
  }
  expect(formPositions[2]).toBeLessThan(formPositions[0] - range * 0.8);
  await page.evaluate(
    (top) => scrollTo(0, top),
    geometry.end - geometry.top - geometry.height + 60,
  );
  await expect
    .poll(async () => (await sidebar.boundingBox())!.y)
    .toBeLessThan(geometry.top - 20);
  const bounds = await sidebar.evaluate((element) => ({
    bottom: element.getBoundingClientRect().bottom,
    parentBottom: element.parentElement!.getBoundingClientRect().bottom,
  }));
  expect(bounds.bottom).toBeLessThanOrEqual(bounds.parentBottom + 1);
});
