# Plan: Olga Tislina Piano Studio website

Rebuilding https://www.olgatislinapianostudio.com/ (Weebly) as a clean, piano-themed React site with automated tests.
Nothing on the Weebly site or the domain has been changed.

## Decisions
- **Style:** "Concert grand": black and ivory like piano keys, burgundy accent, Cormorant Garamond headings.
- **Photos:** only Olga (at the upright and at the grand piano). The students' group photo is not used.
- **Sound:** a playable one-octave keyboard that is silent until someone presses a key.
- **Contact:** Formspree form + tap-to-call / tap-to-email.
- **Tests:** Vitest unit tests + Playwright browser tests (with accessibility scan), also on GitHub Actions.
- **Hosting:** same as the art site: private GitHub repo, Vercel preview when approved.

## Done
- [x] Project setup (Vite + React), git repo, `.gitignore`
- [x] All content migrated into `src/data/studio.js`: contact, credentials, tuition, 2026–27 calendar, policies, bio
- [x] Larger originals of both photos found and converted to WebP
- [x] Home: hero with arched portrait, piano-key band with opening arpeggio, credentials, two ways to learn,
      tuition preview, "Try a scale" keyboard, first-meeting call to action
- [x] Lessons & tuition: studio/home toggle table, payment details, "tuition covers", calendar timeline, policy accordion
- [x] About: bio, "A life at the piano" timeline, her quote; Contact: form + call/email card; 404 page
- [x] Old Weebly addresses redirect to the new pages (`public/.htaccess` for Hostinger, `vercel.json` for Vercel),
      tested on a real Apache server; a unit test keeps the two in sync
- [x] 52 unit tests + 67 browser tests (desktop and phone), all passing; checked 3× for flakiness
- [x] Proved the tests catch mistakes: a changed price and a renamed menu link both made browser tests fail
- [x] GitHub Actions workflow (`.github/workflows/ci.yml`)

- [x] SEO: `robots.txt`, `sitemap.xml`, per-page titles/descriptions/canonical/social-preview tags, local-business
      structured data (JSON-LD) and finished HTML per page (`scripts/prerender.mjs`); data in `src/data/seo.js`.
      Domain is `https://olgatislinapianostudio.com` (no www; www redirects to it). Tested on a real Apache server.

## SEO to do outside the code (the user)
- [ ] Hostinger: turn on "Force HTTPS" and make sure the SSL certificate is active
- [ ] Claim and complete the Google Business Profile; add the site to Google Search Console and Bing Webmaster Tools,
      then submit `https://olgatislinapianostudio.com/sitemap.xml`
- [ ] Same name, phone and address everywhere (Google, Yelp, MTNA/NVMTA teacher finder, Thumbtack)
- [ ] Ask happy families for real Google reviews
- [ ] When the domain moves from Weebly, keep the old addresses redirecting (already set up) and check Search Console

## Confirm with Olga
- [ ] Which towns does she serve for in-home lessons (Arlington, Fairfax, Vienna…)? Needed for local search and for
      the structured data (`areaServed`). Also lets us add a short "where I teach" section.
- [ ] Is it OK to publish the studio's street address? Today only "Falls Church City, VA 22046" is shown.
- [ ] Lesson hours (days/times), if she wants them public.
- [ ] Links to her Google Business Profile / Facebook / MTNA teacher page (go in `sameAs` in `src/data/seo.js`).
- [ ] Pages for "piano lessons for adults" and "piano lessons for children" would help ranking, but need her own
      words (what she teaches, ages, how a first lesson works). Not written yet so nothing is invented.
- [x] **Contact form:** Formspree form created and tested (form ID in local `.env`). Hostinger: nothing to set there,
      the ID is built in from `.env` when you run `npm run build`.
- [ ] The home page wording: "Private lessons for children and adults with a state-certified music educator, trained in the classical Russian
      piano school and teaching for more than 25 years." (based on her bio). Happy with it?
- [ ] Does she want her phone and email shown on every page (footer)? They are public on the current site.
- [ ] Is the "Arriving for lessons" policy title OK? (Her site lists these under "Additional notes".)
- [ ] A better-quality photo would help; both current photos are small (≈600px wide).
- [ ] When to switch the domain from Weebly to the new site.

## Next
- [ ] Create the private GitHub repo and push (ask first), confirm the CI run is green
- [ ] Deploy on Hostinger: build locally (with `.env`), upload the contents of `dist/` (including `.htaccess`) to `public_html`
