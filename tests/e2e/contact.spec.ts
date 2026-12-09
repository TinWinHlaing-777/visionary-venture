import { expect, test } from "@playwright/test";

test("Contact matches the reference layout and preserves all fields and content", async ({
  page,
  isMobile,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  const response = await page.goto("/contact");
  expect(response?.status()).toBe(200);
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 1 })).toHaveText(
    "Let's Explore Your Next Opportunity.",
  );
  await expect(
    main
      .getByRole("list", { name: "Enquiry assurances" })
      .getByRole("listitem"),
  ).toHaveCount(3);
  const form = main.getByRole("form", {
    name: "Business enquiry form",
  });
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
  ])
    await expect(form.getByLabel(label, { exact: true })).toBeEnabled();
  await expect(form.getByRole("checkbox")).toBeEnabled();
  await expect(
    form.getByRole("button", { name: "Submit Enquiry" }),
  ).toBeDisabled();
  await expect(form.getByRole("status")).toContainText(
    "Sending is not available yet",
  );
  await expect(form.getByText("0/500")).toBeVisible();
  const name = (await form.getByLabel("Full name *").boundingBox())!;
  const email = (await form.getByLabel("Business email *").boundingBox())!;
  const sidebar = main.getByRole("complementary");
  const formBox = (await form.boundingBox())!;
  const sideBox = (await sidebar.boundingBox())!;
  if (isMobile) {
    expect(email.y).toBeGreaterThan(name.y);
    expect(sideBox.y).toBeGreaterThan(formBox.y + formBox.height);
  } else {
    expect(email.y).toBeCloseTo(name.y, 0);
    expect(sideBox.x).toBeGreaterThan(formBox.x + formBox.width);
  }
  await expect(
    main.getByRole("list", { name: "What happens next" }).getByRole("listitem"),
  ).toHaveCount(4);
  const questions = main.getByRole("list", {
    name: "Common enquiry questions",
  });
  await expect(questions.getByRole("heading", { level: 3 })).toHaveCount(4);
  await expect(
    questions.getByText(/There is no obligation to purchase anything/),
  ).toBeVisible();
  await expect(
    main.getByRole("link", { name: "View profile" }),
  ).toHaveAttribute("rel", "noopener noreferrer");
  await expect(page.getByRole("contentinfo")).toHaveCount(1);
  await expect(main.getByText(/Submissions are stored/)).toHaveCount(0);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex, nofollow",
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
  ).toBe(false);
  await page.screenshot({
    path: testInfo.outputPath("contact.png"),
    fullPage: true,
  });
  expect(errors).toEqual([]);
});

test("current and legacy inquiry links select packages and preserve service precedence", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [query, value, context] of [
    ["package=free", "Free", "Growth Snapshot"],
    ["package=pro", "Pro ($399/project)", "Strategic Audit"],
    ["package=plus", "Plus ($1,099/month)", "Growth Advisory"],
    ["plan=strategic-audit", "Pro ($399/project)", "Strategic Audit"],
    ["package=custom", "Custom", "Discuss a Custom Engagement"],
    ["inquiry=custom-engagement", "Custom", "Discuss a Custom Engagement"],
    [
      "service=digital-business-analysis&package=custom",
      "",
      "Digital Business Analysis",
    ],
  ]) {
    await page.goto(`/contact?${query}`);
    await expect(
      page.getByRole("combobox", { name: "Preferred package *" }),
    ).toHaveValue(value);
    await expect(
      page.getByRole("region", { name: "Enquiry context" }),
    ).toContainText(context);
  }
  await page.goto("/contact?package=free&package=pro");
  await expect(
    page.getByRole("combobox", { name: "Preferred package *" }),
  ).toHaveValue("");
  await expect(
    page.getByRole("region", { name: "Enquiry context" }),
  ).toHaveCount(0);
});

test("reference navigation keeps pricing and draft legal destinations", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [label, path] of [
    ["Compare packages", "/pricing"],
    ["See all pricing questions", "/pricing"],
    ["Privacy Policy", "/privacy"],
    ["Terms of Service", "/terms"],
  ]) {
    await page.goto("/contact");
    await page
      .getByRole("main")
      .getByRole("link", { name: label, exact: true })
      .click();
    await expect(page).toHaveURL(path);
  }
});

test.describe("Contact without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("full content and selected package render on direct loads", async ({
    page,
  }) => {
    await page.goto("/contact?package=pro");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Let's Explore Your Next Opportunity.",
    );
    await expect(
      page.getByRole("combobox", { name: "Preferred package *" }),
    ).toHaveValue("Pro ($399/project)");
    await expect(
      page.getByRole("button", { name: "Submit Enquiry" }),
    ).toBeDisabled();
    await page
      .getByRole("main")
      .getByRole("link", { name: "See all pricing questions" })
      .click();
    await expect(page).toHaveURL("/pricing");
  });
});

test("editable enquiries validate, retain details after failure, and report confirmed acceptance", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route(
    "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",
    (route) =>
      route.fulfill({
        contentType: "application/javascript",
        body: `window.turnstile = { render: function(element, options) { element.textContent = 'Verification ready'; setTimeout(function() { options.callback('test-token'); }, 0); return 'test-widget'; }, remove: function() {} };`,
      }),
  );
  const submissions: Record<string, unknown>[] = [];
  let releaseFirst: (() => void) | undefined;
  await page.route("**/api/contact", async (route) => {
    if (route.request().method() === "GET") {
      await route.fulfill({
        json: { available: true, siteKey: "test-site-key" },
      });
      return;
    }
    submissions.push(route.request().postDataJSON() as Record<string, unknown>);
    if (submissions.length === 1) {
      await new Promise<void>((resolve) => {
        releaseFirst = resolve;
      });
      await route.fulfill({ status: 502, json: { error: "Unable to send" } });
    } else await route.fulfill({ json: { success: true } });
  });
  await page.goto("/contact?package=custom&scope=digital-growth-strategy");
  const form = page.getByRole("form", { name: "Business enquiry form" });
  const submit = form.getByRole("button", { name: "Submit Enquiry" });
  await expect(submit).toBeEnabled();
  await submit.click();
  await expect(form.getByRole("alert")).toHaveText(
    "Please check the highlighted fields.",
  );
  await expect(form.getByLabel("Full name *")).toBeFocused();
  await form.getByLabel("Full name *").fill("Test Customer");
  await form.getByLabel("Business email *").fill("customer@example.com");
  await form.getByLabel("Company or brand *").fill("Example Store");
  await form.getByLabel("Website URL").fill("https://example.com");
  await form.getByLabel("Industry *").selectOption("Fashion & Apparel");
  await form
    .getByLabel("Primary business challenge *")
    .fill("Improve the mobile shopping journey");
  await form
    .getByLabel("Business objective *")
    .fill("Make checkout easier for customers");
  await form
    .getByLabel("Additional details")
    .fill("Please review our storefront.");
  await expect(form.getByText("29/500")).toBeVisible();
  await form.getByRole("checkbox").check();
  await submit.click();
  await expect(
    form.getByRole("button", { name: "Sending enquiry…" }),
  ).toBeDisabled();
  await expect(form.getByLabel("Full name *")).toBeDisabled();
  releaseFirst!();
  await expect(form.getByRole("alert")).toContainText(
    "Your enquiry could not be sent",
  );
  await expect(form.getByLabel("Full name *")).toHaveValue("Test Customer");
  await expect(form.getByLabel("Additional details")).toHaveValue(
    "Please review our storefront.",
  );
  await expect(submit).toBeEnabled();
  await submit.click();
  await expect(form.getByRole("status")).toContainText(
    "Your enquiry has been sent.",
  );
  await expect(form.getByLabel("Full name *")).toHaveValue("");
  expect(submissions).toHaveLength(2);
  expect(submissions[0].submissionId).toBe(submissions[1].submissionId);
  expect(submissions[0].engagementBrief).toContain("Digital Growth Strategy");
  expect(submissions[0].context).toBe("Discuss a Custom Engagement");
  expect(submissions[0].consent).toBe(true);
  expect(page.url()).not.toContain("customer@example.com");
});
