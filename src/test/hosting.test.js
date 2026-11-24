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
  for (const m of htaccess.matchAll(/^RewriteRule \^(.+?)\$ (\S+) \[R=301,L\]$/gm)) {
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
    });
  });

  it("uses the same redirects on Vercel", () => {
    const fromVercel = Object.fromEntries(
      vercel.redirects.filter((r) => r.source !== "/index.html").map((r) => [r.source, r.destination]),
    );
    expect(fromVercel).toEqual(htaccessRedirects());
  });

  it("sends every other address to the app so pages work when opened directly", () => {
    expect(htaccess).toMatch(/^RewriteRule \^ index\.html \[L\]$/m);
    expect(htaccess).toMatch(/RewriteCond %\{REQUEST_FILENAME\} -f/);
  });
});
