import { expect, test } from "@playwright/test";
import { PAGES, openFromMenu, watchErrors } from "./helpers.js";

test("every menu link opens the right page", async ({ page }, testInfo) => {
  await page.goto("/");
  for (const [label, path, heading] of [
    ["Lessons & tuition", "/lessons", "Lessons & tuition"],
    ["About", "/about", "About Olga"],
    ["Contact", "/contact", "Book a first meeting"],
  ]) {
    await openFromMenu(page, testInfo, label);
    await expect(page).toHaveURL(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
  }
});

test("the studio name in the bar returns home", async ({ page }) => {
  await page.goto("/about");
  await page.getByRole("banner").getByRole("link", { name: /Olga Tislina/ }).click();
  await expect(page).toHaveURL("/");
});

test("the main call to action leads to the contact form", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("main").getByRole("link", { name: "Book a first meeting" }).first().click();
  await expect(page).toHaveURL("/contact");
  await expect(page.getByRole("form", { name: "Contact Olga" })).toBeVisible();
});

test("each page has its own browser-tab title", async ({ page }) => {
  const titles = new Set();
  for (const { path } of PAGES) {
    await page.goto(path);
    titles.add(await page.title());
  }
  expect(titles.size).toBe(PAGES.length);
});

test("unknown addresses show the not-found page", async ({ page }) => {
  await page.goto("/no-such-page");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page isn’t here.");
});

test.describe("mobile menu", () => {
  test.skip(({ isMobile }) => !isMobile, "phone-only menu");

  test("opens, then closes with the button and with Escape", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open menu" });
    await toggle.click();
    await expect(page.locator("#mobile-menu")).toBeVisible();
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");

    await page.keyboard.press("Escape");
    await expect(page.locator("#mobile-menu")).toBeHidden();

    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("button", { name: "Close menu" }).click();
    await expect(page.locator("#mobile-menu")).toBeHidden();
  });
});

for (const { path } of PAGES) {
  test(`${path} has no horizontal scrolling and no errors`, async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}
