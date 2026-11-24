import { expect, test } from "@playwright/test";

// Count how many audio contexts the page creates, so we can prove the site is silent until someone plays.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.__audioContexts = 0;
    const Real = window.AudioContext;
    if (Real) {
      window.AudioContext = class extends Real {
        constructor(...args) {
          super(...args);
          window.__audioContexts += 1;
        }
      };
    }
  });
  await page.goto("/");
});

const contexts = (page) => page.evaluate(() => window.__audioContexts);

// The pressed look only lasts a moment, so record every key that lights up instead of racing to see it.
async function recordPresses(page) {
  await page.evaluate(() => {
    window.__pressed = [];
    new MutationObserver((records) => {
      for (const r of records) if (r.target.classList.contains("is-down")) window.__pressed.push(r.target.dataset.note);
    }).observe(document.querySelector(".mk-board"), { subtree: true, attributeFilter: ["class"] });
  });
  return () => page.evaluate(() => window.__pressed);
}

test("the site makes no sound until a key is pressed", async ({ page }) => {
  await page.mouse.wheel(0, 3000);
  await page.waitForTimeout(300);
  expect(await contexts(page)).toBe(0);

  const key = page.getByRole("button", { name: "A4" });
  await key.scrollIntoViewIfNeeded();
  await key.click();
  expect(await contexts(page)).toBe(1);
});

test("a pressed key lights up, then releases", async ({ page }) => {
  const pressed = await recordPresses(page);
  const key = page.getByRole("button", { name: "E4" });
  await key.scrollIntoViewIfNeeded();
  await key.dispatchEvent("pointerdown", { pointerType: "touch", isPrimary: true });
  await expect.poll(pressed).toEqual(["E4"]);
  await expect(key).not.toHaveClass(/is-down/, { timeout: 2000 });
});

test("letter shortcuts only work inside the keyboard", async ({ page }) => {
  const pressed = await recordPresses(page);

  // Typing on the page itself does nothing.
  await page.locator("body").press("h");
  expect(await contexts(page)).toBe(0);
  expect(await pressed()).toEqual([]);

  // With focus on a key, typing H plays A4.
  const c4 = page.getByRole("button", { name: "C4" });
  await c4.scrollIntoViewIfNeeded();
  await c4.focus();
  await page.keyboard.press("h");
  await expect.poll(pressed).toEqual(["A4"]);
  expect(await contexts(page)).toBe(1);
});

test("the scale button plays and then becomes available again", async ({ page }) => {
  const button = page.getByRole("button", { name: "Play a C major scale" });
  await button.scrollIntoViewIfNeeded();
  await button.click();
  await expect(page.getByRole("button", { name: "Playing…" })).toBeDisabled();
  await expect(page.getByRole("button", { name: "Play a C major scale" })).toBeEnabled({ timeout: 5000 });
});
