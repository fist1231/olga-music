import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { navLinks } from "./nav.js";
import { headTags, ogImage, pageUrl, pages, sitemapXml, siteUrl, structuredData } from "./seo.js";
import { studio } from "./studio.js";

describe("search engine data", () => {
  it("uses the real domain with https and no www", () => {
    expect(siteUrl).toBe("https://olgatislinapianostudio.com");
  });

  it("covers the home page and every menu link", () => {
    expect(pages.map((p) => p.path).sort()).toEqual(["/", ...navLinks.map((l) => l.to)].sort());
  });

  it("gives every page its own title and description of a sensible length", () => {
    expect(new Set(pages.map((p) => p.title)).size).toBe(pages.length);
    expect(new Set(pages.map((p) => p.description)).size).toBe(pages.length);
    for (const p of pages) {
      expect(p.title.length).toBeLessThanOrEqual(75);
      expect(p.description.length).toBeGreaterThan(70);
      expect(p.description.length).toBeLessThanOrEqual(175);
    }
  });

  it("gives every page a canonical link to itself and absolute image links", () => {
    for (const p of pages) {
      const tags = headTags(p.path);
      expect(tags).toContainEqual(["link", { rel: "canonical", href: pageUrl(p.path) }]);
      const og = tags.find(([, a]) => a.property === "og:image")[1].content;
      expect(og).toBe(`${siteUrl}${ogImage.path}`);
    }
  });

  it("keeps the 404 page out of search results", () => {
    expect(headTags("/nope")).toContainEqual(["meta", { name: "robots", content: "noindex" }]);
  });

  it("describes the studio for local search from the studio facts", () => {
    const [business, person] = structuredData("/");
    expect(business["@type"]).toContain("LocalBusiness");
    expect(business.name).toBe(studio.name);
    expect(business.telephone).toBe("+1-703-919-1736");
    expect(studio.phoneHref).toBe("tel:+17039191736");
    expect(business.address).toMatchObject({ addressLocality: "Falls Church", addressRegion: "VA", postalCode: "22046" });
    expect(business.priceRange).toBe("$212–$440 per month");
    expect(person.name).toBe(studio.teacher);
  });

  it("emits valid JSON for structured data", () => {
    for (const p of pages) {
      for (const [tag, attrs, text] of headTags(p.path)) {
        if (tag === "script") {
          expect(attrs.type).toBe("application/ld+json");
          expect(() => JSON.parse(text)).not.toThrow();
        }
      }
    }
  });

  it("lists every page in the sitemap and robots.txt points to it", () => {
    const xml = sitemapXml();
    for (const p of pages) expect(xml).toContain(`<loc>${pageUrl(p.path)}</loc>`);
    const robots = readFileSync(resolve("public/robots.txt"), "utf8");
    expect(robots).toMatch(/^Sitemap: https:\/\/olgatislinapianostudio\.com\/sitemap\.xml$/m);
    expect(robots).toMatch(/^Allow: \/$/m);
  });
});
