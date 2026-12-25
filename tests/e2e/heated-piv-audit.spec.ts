import { expect, test } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const SHOTS = "/Users/davidshelley/jobs/sb-wired-piv-preview-2026-12-25/shots";

mkdirSync(SHOTS, { recursive: true });

function assertNoHorizontalOverflow(page: import("@playwright/test").Page) {
  return page.evaluate(() => {
    const doc = document.documentElement;
    return doc.scrollWidth <= doc.clientWidth + 1;
  });
}

test.describe("Heated PIV preview audit", () => {
  test.beforeEach(async ({ page }) => {
    await page.route("**/api/lead", async (route) => {
      if (route.request().method() !== "POST") return route.continue();
      const body = route.request().postDataJSON() as { name?: string; _simulate?: string };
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

  test("heated PIV page visuals and form states", async ({ page }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error" && !/status of 502/.test(msg.text())) errors.push(msg.text());
    });

    await page.goto("/heated-piv");
    const cookieAccept = page.getByRole("button", { name: /Accept/i });
    if (await cookieAccept.isVisible().catch(() => false)) await cookieAccept.click();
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

    await page.getByRole("button", { name: "Ask for a heated PIV quote" }).click();
    await expect(page.getByRole("alert").first()).toBeVisible();

    await page.getByLabel("Name *").fill("Stub User");
    await page.getByLabel("Town or postcode *").fill("Douglas");
    await page.getByLabel("Phone", { exact: true }).fill("07624489966");
    await page.locator("#piv-consent").check();
    await page.getByRole("button", { name: "Ask for a heated PIV quote" }).click();
    await expect(page.getByText("Thanks — enquiry received")).toBeVisible();
    await expect(page.getByText("WRD-TEST-STUB")).toBeVisible();

    await page.reload();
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

  test("homepage PIV feature link", async ({ page }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error" && !/status of 502/.test(msg.text())) errors.push(msg.text());
    });

    await page.goto("/");
    const cookieAccept = page.getByRole("button", { name: /Accept/i });
    if (await cookieAccept.isVisible().catch(() => false)) await cookieAccept.click();
    const link = page.getByRole("link", { name: "Heated PIV supply and installation" });
    await expect(link).toBeVisible();
    await link.click();
    await expect(page).toHaveURL(/\/heated-piv\/?$/);

    expect(await assertNoHorizontalOverflow(page)).toBe(true);
    expect(errors).toEqual([]);

    const slug = testInfo.project.name;
    await page.goto("/#services");
    await link.scrollIntoViewIfNeeded();
    await page.screenshot({ path: join(SHOTS, `homepage-piv-feature-${slug}.png`), fullPage: false });
  });
});