import { useEffect } from "react";
import { headTags, pageTitle } from "../data/seo.js";

// Keeps the page title, description, canonical link and structured data in <head> in step with the current page.
// (Each page's HTML already has these written in at build time; this updates them when a visitor clicks around.)
export function useSeo(path) {
  useEffect(() => {
    document.title = pageTitle(path);
    document.head.querySelectorAll("[data-seo]").forEach((el) => el.remove());
    for (const [tag, attrs, text] of headTags(path)) {
      const el = document.createElement(tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      if (text) el.textContent = text;
      el.setAttribute("data-seo", "");
      document.head.append(el);
    }
  }, [path]);
}
