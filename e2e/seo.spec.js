import { expect, test } from "@playwright/test";

// What search engines and link previews see: the HTML the server sends, before any JavaScript runs.
const PAGES = [
  ["/", "Classical piano lessons in Falls Church."],
  ["/lessons", "Lessons & tuition"],
  ["/about", "About Olga"],
  ["/contact", "Book a first meeting"],
];

for (const [path, heading] of PAGES) {
  test(`${path} arrives as finished HTML with its own search tags`, async ({ request }) => {
    // The preview server here has no .htaccess, so ask for the built file directly (Apache maps /lessons to it).
    const res = await request.get(path === "/" ? "/" : `${path}.html`);
    expect(res.status()).toBe(200);
    const html = await res.text();
    expect(html).toContain(heading.replace("&", "&amp;"));
    const url = path === "/" ? "https://olgatislinapianostudio.com/" : `https://olgatislinapianostudio.com${path}`;
    expect(html).toContain(`<link rel="canonical" href="${url}"`);
    expect(html).toMatch(/<meta name="description" content="[^"]{70,}"/);
    expect(html).toContain('property="og:image" content="https://olgatislinapianostudio.com/images/og-image.jpg"');
    expect(html.match(/<title>/g)).toHaveLength(1);
    expect(html.match(/<h1/g)).toHaveLength(1);
  });
}

test("home page has local business data that parses", async ({ request }) => {
  const html = await (await request.get("/")).text();
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const business = blocks.find((b) => b["@type"].includes("LocalBusiness"));
  expect(business.address.addressLocality).toBe("Falls Church");
  expect(business.telephone).toBe("+1-703-919-1736");
});

test("robots.txt and sitemap.xml are published", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Sitemap: https://olgatislinapianostudio.com/sitemap.xml");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const loc of ["/", "/lessons", "/about", "/contact"]) {
    expect(sitemap).toContain(`<loc>https://olgatislinapianostudio.com${loc === "/" ? "/" : loc}</loc>`);
  }
});

test("the tab title, canonical link and description follow the visitor between pages", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Lessons & tuition" }).first().click();
  await expect(page).toHaveTitle(/^Lessons & tuition/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://olgatislinapianostudio.com/lessons");
  await expect(page.locator('meta[name="description"]')).toHaveCount(1);
  await expect(page.locator("title")).toHaveCount(1);
});
