import { expect, test } from "@playwright/test";

// Pins the exact facts copied from Olga's current website, as a parent would see them.
// If a price or date is mistyped in src/data/studio.js, these fail.

test.describe("Lessons page facts", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/lessons");
  });

  test("shows the 2026–2027 in-studio tuition", async ({ page }) => {
    await expect(page.getByTestId("price-30")).toHaveText("$212");
    await expect(page.getByTestId("price-45")).toHaveText("$300");
    await expect(page.getByTestId("price-60")).toHaveText("$400");
  });

  test("shows the 2026–2027 in-home tuition", async ({ page }) => {
    await page.getByRole("button", { name: "At your home" }).click();
    await expect(page.getByTestId("price-30")).toHaveText("$252");
    await expect(page.getByTestId("price-45")).toHaveText("$340");
    await expect(page.getByTestId("price-60")).toHaveText("$440");
  });

  test("shows the school-year dates and breaks", async ({ page }) => {
    const main = page.getByRole("main");
    await expect(main).toContainText("September 1, 2026");
    await expect(main).toContainText("June 5, 2027");
    await expect(main).toContainText("November 22 – November 29");
    await expect(main).toContainText("December 20 – January 3");
    await expect(main).toContainText("March 28 – April 4");
  });

  test("shows the payment terms", async ({ page }) => {
    const main = page.getByRole("main");
    await expect(main).toContainText("9 equal monthly payments");
    await expect(main).toContainText("36 weekly lessons a year");
    await expect(main).toContainText("10% after a 5-day grace period");
    await expect(main).toContainText("Zelle preferred");
  });
});

test("the home page shows the same tuition as the Lessons page", async ({ page }) => {
  await page.goto("/");
  const main = page.getByRole("main");
  for (const price of ["$212/mo", "$252/mo", "$300/mo", "$340/mo", "$400/mo", "$440/mo"]) {
    await expect(main).toContainText(price);
  }
});

test("contact details are correct everywhere they appear", async ({ page }) => {
  await page.goto("/contact");
  for (const link of await page.locator('a[href^="tel:"]').all()) {
    await expect(link).toHaveAttribute("href", "tel:+17039191736");
  }
  for (const link of await page.locator('a[href^="mailto:"]').all()) {
    await expect(link).toHaveAttribute("href", "mailto:olga_tislina@yahoo.com");
  }
  await expect(page.getByRole("main")).toContainText("Falls Church City, VA 22046");
});
