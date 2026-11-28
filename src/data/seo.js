// Search-engine and link-preview information for every page.
// One source for: the tags in each page's <head>, the sitemap, and the structured data (JSON-LD) Google reads.
import { bio, credentials, studio, tuition } from "./studio.js";
import { notFoundTitle, titles } from "./nav.js";

export const siteUrl = "https://olgatislinapianostudio.com";
export const ogImage = { path: "/images/og-image.jpg", width: 1200, height: 630, alt: "Olga Tislina at the piano" };

// Pages that go in the sitemap. `description` is the snippet shown in search results (aim for under 160 characters).
export const pages = [
  {
    path: "/",
    title: titles["/"],
    description:
      "Classical piano lessons for children and adults in Falls Church, VA with Olga Tislina, a state-certified music educator teaching for 25+ years. In-studio or in-home.",
  },
  {
    path: "/lessons",
    title: titles["/lessons"],
    description: `Piano lesson tuition, ${tuition.year} school-year calendar and studio policies at Olga Tislina Piano Studio in Falls Church, VA. Weekly 30, 45 or 60 minute lessons.`,
  },
  {
    path: "/about",
    title: titles["/about"],
    description:
      "Meet Olga Tislina: classically trained pianist from the Russian piano school, state-certified music educator, MTNA and NVMTA member, teaching piano in Falls Church, VA.",
  },
  {
    path: "/contact",
    title: titles["/contact"],
    description:
      "Book a first meeting with Olga Tislina for piano lessons in Falls Church, VA. Call 703-919-1736, email, or send a message.",
  },
];

export function pageUrl(path) {
  return path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`;
}

const notFoundPage = { path: null, title: notFoundTitle, description: "This page isn’t here." };

// ---- Structured data -------------------------------------------------------------------------------------------

const ratesNumbers = tuition.rates.flatMap((r) => [r.studio, r.home]);

function organization() {
  return {
    "@context": "https://schema.org",
    "@type": ["MusicSchool", "LocalBusiness"],
    "@id": `${siteUrl}/#studio`,
    name: studio.name,
    url: `${siteUrl}/`,
    description: pages[0].description,
    image: `${siteUrl}${ogImage.path}`,
    telephone: "+1-703-919-1736",
    email: studio.email,
    // Only the city, state and ZIP are published (no street address), matching the site.
    address: {
      "@type": "PostalAddress",
      addressLocality: "Falls Church",
      addressRegion: "VA",
      postalCode: "22046",
      addressCountry: "US",
    },
    areaServed: { "@type": "City", name: "Falls Church", containedInPlace: { "@type": "State", name: "Virginia" } },
    priceRange: `$${Math.min(...ratesNumbers)}–$${Math.max(...ratesNumbers)} per month`,
    founder: { "@id": `${siteUrl}/#olga` },
  };
}

function teacher() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#olga`,
    name: studio.teacher,
    jobTitle: "Piano teacher",
    description: bio.intro,
    url: `${siteUrl}/about`,
    image: `${siteUrl}${ogImage.path}`,
    worksFor: { "@id": `${siteUrl}/#studio` },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Precarpathian National University" },
    memberOf: credentials
      .filter((c) => c.label === "MTNA" || c.label === "NVMTA")
      .map((c) => ({ "@type": "Organization", name: c.detail.replace(/ member$/, "") })),
    knowsAbout: ["Piano", "Classical music", "Music education"],
  };
}

function breadcrumbs(page) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: studio.name, item: pageUrl("/") },
      { "@type": "ListItem", position: 2, name: page.title.split(" — ")[0], item: pageUrl(page.path) },
    ],
  };
}

export function structuredData(path) {
  if (path === "/") return [organization(), teacher()];
  const page = pages.find((p) => p.path === path);
  return page ? [breadcrumbs(page)] : [];
}

// ---- <head> tags -----------------------------------------------------------------------------------------------

// The tags for one page as plain data: [tagName, attributes, text?]. The build writes them into each page's HTML
// and the browser updates them when the visitor moves between pages (see useSeo).
export function headTags(path) {
  const page = pages.find((p) => p.path === path) || notFoundPage;
  const tags = [["meta", { name: "description", content: page.description }]];
  if (!page.path) {
    tags.push(["meta", { name: "robots", content: "noindex" }]);
    return tags;
  }
  const url = pageUrl(page.path);
  const image = `${siteUrl}${ogImage.path}`;
  tags.push(
    ["link", { rel: "canonical", href: url }],
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:site_name", content: studio.name }],
    ["meta", { property: "og:locale", content: "en_US" }],
    ["meta", { property: "og:title", content: page.title }],
    ["meta", { property: "og:description", content: page.description }],
    ["meta", { property: "og:url", content: url }],
    ["meta", { property: "og:image", content: image }],
    ["meta", { property: "og:image:width", content: String(ogImage.width) }],
    ["meta", { property: "og:image:height", content: String(ogImage.height) }],
    ["meta", { property: "og:image:alt", content: ogImage.alt }],
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
    ["meta", { name: "twitter:title", content: page.title }],
    ["meta", { name: "twitter:description", content: page.description }],
    ["meta", { name: "twitter:image", content: image }],
  );
  for (const data of structuredData(path)) {
    tags.push(["script", { type: "application/ld+json" }, JSON.stringify(data)]);
  }
  return tags;
}

export function pageTitle(path) {
  return (pages.find((p) => p.path === path) || notFoundPage).title;
}

export function sitemapXml() {
  const urls = pages.map((p) => `  <url><loc>${pageUrl(p.path)}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
