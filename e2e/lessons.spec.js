import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/lessons");
});

test("policy sections open and close with the keyboard", async ({ page }) => {
  const cancellations = page.getByRole("button", { name: "Cancellations & make-ups" });
  await expect(cancellations).toHaveAttribute("aria-expanded", "false");

  await cancellations.focus();
  await page.keyboard.press("Enter");
  await expect(cancellations).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("region", { name: "Cancellations & make-ups" })).toContainText("24 hours’ notice");

  await page.keyboard.press("Space");
  await expect(cancellations).toHaveAttribute("aria-expanded", "false");
});

test("every policy is reachable", async ({ page }) => {
  for (const [title, text] of [
    ["Attendance", "Regular attendance is expected"],
    ["Cancellations & make-ups", "no make-up lessons or refunds"],
    ["Discontinuing lessons", "30 days’ notice"],
    ["Arriving for lessons", "Please arrive on time"],
  ]) {
    const button = page.getByRole("button", { name: title });
    if ((await button.getAttribute("aria-expanded")) !== "true") await button.click();
    await expect(page.getByRole("region", { name: title })).toContainText(text);
  }
});
