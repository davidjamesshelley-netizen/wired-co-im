import { expect, test } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const SHOTS = "/Users/davidshelley/jobs/sb-wired-piv-fixes-2026-12-25/shots";

mkdirSync(SHOTS, { recursive: true });

function assertNoHorizontalOverflow(page: import("@playwright/test").Page) {
  return page.evaluate(() => {
    const doc = document.documentElement;
    return doc.scrollWidth <= doc.clientWidth + 1;
  });
}

async function acceptCookiesIfVisible(page: import("@playwright/test").Page) {
  const cookieAccept = page.getByRole("button", { name: /Accept/i });
  if (await cookieAccept.isVisible().catch(() => false)) await cookieAccept.click();
}

async function expectPivFormInView(page: import("@playwright/test").Page) {
  await expect(page).toHaveURL(/#piv-enquiry$/);
  await expect(page.locator("#piv-enquiry")).toBeVisible();
  await expect(page.locator("#piv-enquiry h2")).toBeInViewport({ timeout: 5000 });
}

test.describe("Heated PIV preview audit", () => {
  test.beforeEach(async ({ page }) => {
    await page.route("**/api/lead", async (route) => {
      if (route.request().method() !== "POST") return route.continue();
      const body = route.request().postDataJSON() as { name?: string; consent?: boolean; formType?: string };
      if (body?.formType === "heated-piv" && body.consent !== true) {
        await route.fulfill({
          status: 400,
          contentType: "application/json",
          body: JSON.stringify({ ok: false, error: "Please agree to be contacted about this enquiry." }),
        });
        return;
      }
      if (body?.name === "__server_error__") {
        await route.fulfill({ status: 502, contentType: "application/json", body: JSON.stringify({ ok: false, error: "Simulated server error." }) });
        return;
      }
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ok: true, reference: "WRD-TEST-STUB", delivered: true }),
      });
    });
  });

  test("heated PIV page visuals, CTA routing, and form states", async ({ page }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error" && !/status of 502/.test(msg.text())) errors.push(msg.text());
    });

    await page.goto("/heated-piv");
    await acceptCookiesIfVisible(page);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Heated positive input ventilation");

    const imgs = page.locator('img[src*="Wired-PIV-Man"]');
    await expect(imgs).toHaveCount(2);
    for (let i = 0; i < 2; i++) {
      const img = imgs.nth(i);
      await expect(img).toHaveAttribute("width", "1080");
      await expect(img).toHaveAttribute("height", "1350");
      const natural = await img.evaluate((el: HTMLImageElement) => ({ w: el.naturalWidth, h: el.naturalHeight, complete: el.complete }));
      expect(natural.complete).toBe(true);
      expect(natural.w).toBeGreaterThan(0);
    }

    await expect(page.getByText("Illustrative comparison only")).toBeVisible();
    await expect(page.locator("#piv-enquiry").getByRole("link", { name: "Privacy Policy" })).toBeVisible();
    expect(await assertNoHorizontalOverflow(page)).toBe(true);

    await page.evaluate(() => window.scrollTo(0, 0));
    await page.getByRole("link", { name: /Jump to the PIV enquiry form/i }).click();
    await expectPivFormInView(page);

    await page.evaluate(() => window.scrollTo(0, 0));
    if (testInfo.project.name === "desktop") {
      await page.getByRole("banner").getByRole("link", { name: "Get a Quote" }).click();
      await expectPivFormInView(page);
    } else {
      await page.getByRole("button", { name: "Get a Quote" }).click();
      await expectPivFormInView(page);
    }

    await page.getByLabel("Name *").fill("Stub User");
    await page.getByLabel("Town or postcode *").fill("Douglas");
    await page.getByRole("button", { name: "Ask for a heated PIV quote" }).click();
    await expect(page.locator("#piv-contact-err")).toBeVisible();
    await expect(page.locator("#piv-phone")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#piv-email")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#piv-phone")).toHaveAttribute("aria-describedby", "piv-contact-err");
    await expect(page.locator("#piv-email")).toHaveAttribute("aria-describedby", "piv-contact-err");

    await page.getByLabel("Phone", { exact: true }).fill("07624489966");
    await page.getByRole("button", { name: "Ask for a heated PIV quote" }).click();
    await expect(page.locator("#piv-consent-err")).toBeVisible();

    await page.locator("#piv-consent").check();
    await page.getByRole("button", { name: "Ask for a heated PIV quote" }).click();
    await expect(page.getByText("Thanks — enquiry received")).toBeVisible();
    await expect(page.getByText("WRD-TEST-STUB")).toBeVisible();

    await page.reload();
    await acceptCookiesIfVisible(page);
    await page.getByLabel("Name *").fill("__server_error__");
    await page.getByLabel("Town or postcode *").fill("Douglas");
    await page.getByLabel("Email", { exact: true }).fill("stub@example.com");
    await page.locator("#piv-consent").check();
    await page.getByRole("button", { name: "Ask for a heated PIV quote" }).click();
    await expect(page.getByRole("alert").filter({ hasText: "Simulated server error" })).toBeVisible();

    expect(errors).toEqual([]);

    const slug = testInfo.project.name;
    await page.screenshot({ path: join(SHOTS, `heated-piv-${slug}.png`), fullPage: true });
  });

  test("homepage PIV feature link and #quote flow unchanged", async ({ page }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error" && !/status of 502/.test(msg.text())) errors.push(msg.text());
    });

    await page.goto("/");
    await acceptCookiesIfVisible(page);
    const link = page.getByRole("link", { name: "Heated PIV supply and installation" });
    await expect(link).toBeVisible();
    await link.click();
    await expect(page).toHaveURL(/\/heated-piv\/?$/);

    await page.goto("/");
    await acceptCookiesIfVisible(page);
    await page.getByRole("link", { name: "Get a Quote" }).first().click();
    await expect(page).toHaveURL(/\/#quote$/);
    await expect(page.locator("#quote")).toBeVisible();

    if (testInfo.project.name === "mobile") {
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.getByRole("button", { name: "Get a Quote" }).click();
      await expect(page).toHaveURL(/\/#quote$/);
      await expect(page.locator("#quote")).toBeVisible();
    }

    expect(await assertNoHorizontalOverflow(page)).toBe(true);
    expect(errors).toEqual([]);

    const slug = testInfo.project.name;
    await page.goto("/#services");
    await link.scrollIntoViewIfNeeded();
    await page.screenshot({ path: join(SHOTS, `homepage-piv-feature-${slug}.png`), fullPage: false });
  });
});