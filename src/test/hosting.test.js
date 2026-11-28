import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

// The site can be hosted on Hostinger (public/.htaccess) or Vercel (vercel.json).
// Both must send the old Weebly addresses to the same new pages.

// Tests run from the project folder.
const htaccess = readFileSync(resolve("public/.htaccess"), "utf8");
const vercel = JSON.parse(readFileSync(resolve("vercel.json"), "utf8"));

function htaccessRedirects() {
  const map = {};
  // Only single-address redirects count; the "/lessons/ -> /lessons" pattern is covered by `trailingSlash: false` on Vercel.
  for (const m of htaccess.matchAll(/^RewriteRule \^(.+?)\$ (\S+) \[R=301,L\]$/gm)) {
    if (m[1].includes("(")) continue;
    map["/" + m[1].replace(/\\\./g, ".")] = m[2];
  }
  return map;
}

describe("hosting configuration", () => {
  it("redirects every old Weebly page on Hostinger", () => {
    expect(htaccessRedirects()).toEqual({
      "/studio-lesson-policy-and-tuition.html": "/lessons",
      "/about.html": "/about",
      "/contact.html": "/contact",
      "/news.html": "/",
      "/lessons.html": "/lessons",
      "/index.html": "/",
    });
  });

  it("uses the same redirects on Vercel", () => {
    const fromVercel = Object.fromEntries(
      vercel.redirects.map((r) => [r.source, r.destination]),
    );
    expect(fromVercel).toEqual(htaccessRedirects());
  });

  it("serves each page as its own finished HTML file and gives unknown addresses a real 404", () => {
    expect(htaccess).toMatch(/^RewriteRule \^\(lessons\|about\|contact\)\$ \$1\.html \[L\]$/m);
    expect(htaccess).toMatch(/^ErrorDocument 404 \/404\.html$/m);
    expect(htaccess).not.toMatch(/^RewriteRule \^ index\.html \[L\]$/m);
    expect(vercel.cleanUrls).toBe(true);
    expect(vercel.rewrites).toBeUndefined();
  });

  it("sends www to the one real address", () => {
    expect(htaccess).toMatch(/RewriteCond %\{HTTP_HOST\} \^www/);
  });
});
