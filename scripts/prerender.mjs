// Runs after `vite build`. Writes one finished HTML file per page (so search engines see real content),
// plus sitemap.xml and 404.html. The browser still takes over and runs the app as usual.
import { readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const dist = resolve("dist");
const ssrDir = resolve("dist-ssr");

await build({ build: { ssr: "src/entry-server.jsx", outDir: ssrDir, emptyOutDir: true }, logLevel: "warn" });
const { render, pages, sitemapXml } = await import(pathToFileURL(resolve(ssrDir, "entry-server.js")).href);

const template = await readFile(resolve(dist, "index.html"), "utf8");
if (!template.includes("<!--app-->") || !template.includes("<!--seo-->")) {
  throw new Error("dist/index.html is missing the <!--app--> or <!--seo--> marker");
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function tagToHtml([tag, attrs, text]) {
  const a = Object.entries(attrs)
    .map(([k, v]) => ` ${k}="${esc(v)}"`)
    .join("");
  // JSON-LD must not contain "</" or the browser would end the script early
  return text ? `<${tag}${a} data-seo>${text.replace(/</g, "\\u003c")}</${tag}>` : `<${tag}${a} data-seo />`;
}

function pageHtml(path) {
  const { html, title, tags } = render(path);
  return template
    .replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace("<!--seo-->", tags.map(tagToHtml).join("\n    "))
    .replace("<!--app-->", html);
}

for (const { path } of pages) {
  // /lessons becomes lessons.html (the server maps the clean address /lessons to it)
  await writeFile(resolve(dist, path === "/" ? "index.html" : `${path.slice(1)}.html`), pageHtml(path));
}
await writeFile(resolve(dist, "404.html"), pageHtml("/page-not-found"));
await writeFile(resolve(dist, "sitemap.xml"), sitemapXml());
await rm(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${pages.length} pages, 404.html and sitemap.xml`);
