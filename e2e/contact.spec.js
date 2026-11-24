import { expect, test } from "@playwright/test";

const WEB3FORMS = "https://api.web3forms.com/submit";

test.beforeEach(async ({ page }) => {
  await page.goto("/contact");
});

test("asks for the missing details instead of sending", async ({ page }) => {
  let sent = false;
  await page.route(WEB3FORMS, (route) => {
    sent = true;
    return route.fulfill({ status: 200, body: "{}" });
  });
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Enter your name.")).toBeVisible();
  await expect(page.getByText("Enter your email so Olga can reply.")).toBeVisible();
  await expect(page.getByLabel("Your name")).toBeFocused();
  expect(sent).toBe(false);
});

test("sends a completed form and confirms it", async ({ page }) => {
  let body = "";
  await page.route(WEB3FORMS, async (route) => {
    body = route.request().postData() ?? "";
    await route.fulfill({ status: 200, contentType: "application/json", body: '{"success":true}' });
  });

  await page.getByLabel("Your name").fill("Anna Smith");
  await page.getByLabel("Email", { exact: true }).fill("anna@example.com");
  await page.getByLabel("Student’s age (optional)").fill("8");
  await page.getByLabel("Lesson length").selectOption("45 minutes");
  await page.getByRole("radio", { name: "In the studio" }).check();
  await page.getByLabel("Message (optional)").fill("Beginner, weekday afternoons.");
  await page.getByRole("button", { name: "Send message" }).click();

  await expect(page.getByRole("heading", { name: "Message sent." })).toBeVisible();
  expect(body).toContain("anna@example.com");
  expect(body).toContain("45 minutes");
  expect(body).toContain("In the studio");
  expect(body).toContain("e2e-test-key");
});

test("keeps the message and explains when sending fails", async ({ page }) => {
  await page.route(WEB3FORMS, (route) => route.fulfill({ status: 500, body: "{}" }));
  await page.getByLabel("Your name").fill("Anna Smith");
  await page.getByLabel("Email", { exact: true }).fill("anna@example.com");
  await page.getByRole("button", { name: "Send message" }).click();

  await expect(page.getByRole("alert")).toContainText("didn’t send");
  await expect(page.getByLabel("Your name")).toHaveValue("Anna Smith");
});

test("offers tap-to-call and tap-to-email", async ({ page }) => {
  const direct = page.getByRole("complementary", { name: "Call or email" });
  await expect(direct.getByRole("link", { name: /703-919-1736/ })).toHaveAttribute("href", "tel:+17039191736");
  await expect(direct.getByRole("link", { name: /olga_tislina@yahoo.com/ })).toHaveAttribute(
    "href",
    "mailto:olga_tislina@yahoo.com",
  );
});
