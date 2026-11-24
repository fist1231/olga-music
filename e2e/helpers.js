// Shared helpers for the browser tests.

export const PAGES = [
  { path: "/", heading: "Classical piano lessons in Falls Church." },
  { path: "/lessons", heading: "Lessons & tuition" },
  { path: "/about", heading: "About Olga" },
  { path: "/contact", heading: "Book a first meeting" },
];

export const isMobile = (testInfo) => testInfo.project.name === "mobile";

// Open a page from the main menu, using the hamburger menu on phones.
export async function openFromMenu(page, testInfo, label) {
  if (isMobile(testInfo)) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.locator("#mobile-menu").getByRole("link", { name: label, exact: true }).click();
  } else {
    await page.getByRole("banner").getByRole("link", { name: label, exact: true }).click();
  }
}

// Collect console errors and uncaught exceptions for a test.
export function watchErrors(page) {
  const errors = [];
  page.on("console", (msg) => msg.type() === "error" && errors.push(msg.text()));
  page.on("pageerror", (err) => errors.push(err.message));
  return errors;
}
