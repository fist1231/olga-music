import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { MotionConfig } from "motion/react";
import App from "./App.jsx";
import { headTags, pageTitle } from "./data/seo.js";

export { pages, sitemapXml } from "./data/seo.js";

// Used only by the build (scripts/prerender.mjs): turns a page address into plain HTML plus its <head> tags,
// so search engines and link previews get real content without running JavaScript.
export function render(path) {
  const html = renderToString(
    <StaticRouter location={path}>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </StaticRouter>,
  );
  return { html, title: pageTitle(path), tags: headTags(path) };
}
