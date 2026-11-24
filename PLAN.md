# Plan: Olga Tislina Piano Studio website

Rebuilding https://www.olgatislinapianostudio.com/ (Weebly) as a clean, piano-themed React site with automated tests.
Nothing on the Weebly site or the domain has been changed.

## Decisions
- **Style:** "Concert grand": black and ivory like piano keys, burgundy accent, Cormorant Garamond headings.
- **Photos:** only Olga (at the upright and at the grand piano). The students' group photo is not used.
- **Sound:** a playable one-octave keyboard that is silent until someone presses a key.
- **Contact:** Web3Forms form (emails Olga) + tap-to-call / tap-to-email.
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
- [x] Old Weebly addresses redirect to the new pages (`vercel.json`)
- [x] 51 unit tests + 67 browser tests (desktop and phone), all passing; checked 3× for flakiness
- [x] Proved the tests catch mistakes: a changed price and a renamed menu link both made browser tests fail
- [x] GitHub Actions workflow (`.github/workflows/ci.yml`)

## Confirm with Olga
- [ ] **Contact form:** get a free access key at web3forms.com (with Olga's email); put it in `.env` as `VITE_WEB3FORMS_KEY=…`
      (and in Vercel's environment variables). Until then the form points people to email and phone.
- [ ] The home page wording: "Private lessons for children and adults with a state-certified music educator, trained in the classical Russian
      piano school and teaching for more than 25 years." (based on her bio). Happy with it?
- [ ] Does she want her phone and email shown on every page (footer)? They are public on the current site.
- [ ] Is the "Arriving for lessons" policy title OK? (Her site lists these under "Additional notes".)
- [ ] A better-quality photo would help; both current photos are small (≈600px wide).
- [ ] When to switch the domain from Weebly to the new site.

## Next
- [ ] Create the private GitHub repo and push (ask first), confirm the CI run is green
- [ ] Vercel preview (ask first): one project, Vite preset, building the branch that has the site
