# Olga Tislina Piano Studio: project rules

Website for Olga Tislina's classical piano studio in Falls Church, VA (replacing olgatislinapianostudio.com on Weebly).
"Concert grand" style: black and ivory like piano keys, one burgundy accent. Must look clearly different from her
art site (`../Olga_Website`), even though both use the same stack. See PLAN.md for status and open questions.

## Working with the user
- The user is a student newer to git and the terminal: explain steps plainly.
- Commit in small steps. **Ask before every `git push`** and before any Vercel deploy.
- Don't invent facts about the studio (testimonials, student numbers, awards, prices). She teaches children and adults (confirmed by the user). Content comes from
  her current site; anything new goes on the "Confirm with Olga" list in PLAN.md.
- No photos of children (her students) on the site.

## Stack & commands
- React 19 + Vite (JavaScript), plain CSS next to each component, `react-router-dom`, `motion` (`motion/react`).
- `npm run dev`: local site. `npm run check`: lint + unit tests + build. `npm run test:e2e`: browser tests.
- **All studio facts live in `src/data/studio.js`** (contact, tuition, calendar, policies, bio). Each school year,
  update `tuition` and `calendar` there **and** the pinned values in `e2e/content.spec.js`.
- Menu links and tab titles: `src/data/nav.js`. Routes: `src/AppRoutes.jsx`.
- SEO: page titles/descriptions, structured data and the sitemap come from `src/data/seo.js` (+ titles in `nav.js`).
  `npm run build` also runs `scripts/prerender.mjs`, which writes one finished HTML file per page (`lessons.html`…),
  `404.html` and `sitemap.xml`. Adding a page means adding it to `AppRoutes.jsx`, `nav.js`, `seo.js` **and** the
  page list in `.htaccess` (the `(lessons|about|contact)` rules). Domain: `https://olgatislinapianostudio.com`.
- Hosting: **Hostinger** (upload the contents of `dist/` to `public_html`). `public/.htaccess` handles page
  routing and old-Weebly redirects there; `vercel.json` mirrors it for Vercel. Change both together
  (`src/test/hosting.test.js` checks they match). `VITE_*` values from `.env` are baked in at build time.

## Design rules
- Colors (`src/styles/global.css`): ivory `#faf8f3` page, white surfaces, piano black `#0e0e10`, ink `#1b1b1d`,
  graphite `#5f5f66`, burgundy `#7a1f2b` (the one accent: buttons, links), brass `#b08d57` / `#d4b37c`
  (details on dark backgrounds only, never text on ivory).
- Fonts: Cormorant Garamond (`--font-display`) for headings at display sizes only (it's too thin small); system sans
  for body text and prices.
- Musical motifs: `KeyBand` (CSS piano keys), `Staff` (five-line divider), arched photo frames, note-head bullets.
  Don't add the art site's paint washes, palette strip, or per-item colors.
- Dark or burgundy sections need `data-nav-dark` so the menu bar switches to its dark style.
- One primary (burgundy) button per view; button text says what happens ("Book a first meeting", "Send message").

## Motion & sound
- `<MotionConfig reducedMotion="user">` wraps the app; CSS keyframes are turned off in
  `@media (prefers-reduced-motion: reduce)`. Animate only `transform` and `opacity`.
- The only load animation is the hero key-band arpeggio (silent).
- Sound only from the mini keyboard, and only after a press: the AudioContext is created inside the press handler
  (`src/lib/synth.js`). Letter shortcuts work only while focus is inside the keyboard (WCAG 2.1.4).

## Tests (keep them green; add tests with new features)
- Unit (Vitest + Testing Library, `src/**/*.test.{js,jsx}`): music math, data consistency, form validation,
  tuition toggle, contact form (pass `formspreeId` as a prop), mini keyboard (pass a fake `play`).
- Browser (Playwright, `e2e/`): runs on the production build with a dummy `VITE_FORMSPREE_ID`; intercepts Formspree.
  Desktop 1440px + Pixel 390px, Chromium only. Includes an axe accessibility scan with reduced motion.
- CI: `.github/workflows/ci.yml` runs lint, unit, build and browser tests on every push.

## Before calling something done
- `npm run check` and `npm run test:e2e` pass.
- Look at it in the browser at 1440px and 390px wide, with the nav over light and dark sections.
