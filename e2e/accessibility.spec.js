import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { PAGES } from "./helpers.js";

// Reduced motion makes every fade finish instantly, so axe measures final colors, not half-faded ones.
test.use({ reducedMotion: "reduce" });

for (const { path, heading } of PAGES) {
  test(`${path} has no serious accessibility problems`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
    await page.evaluate(() => document.fonts.ready);

    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    const serious = results.violations.filter((v) => ["serious", "critical"].includes(v.impact));
    const summary = serious.map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(" ")).join(", ")})`);
    expect(summary).toEqual([]);
  });
}

test("the not-found page has no serious accessibility problems", async ({ page }) => {
  await page.goto("/missing-page");
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(results.violations.filter((v) => ["serious", "critical"].includes(v.impact))).toEqual([]);
});

test("reduced motion turns off the opening piano-key animation", async ({ page }) => {
  await page.goto("/");
  const animation = await page
    .locator(".keyband-animate .kb-white")
    .first()
    .evaluate((el) => getComputedStyle(el).animationName);
  expect(animation).toBe("none");
});

test("the skip link jumps to the main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});
