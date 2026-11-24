# Olga Tislina Piano Studio

Website for Olga Tislina's classical piano studio in Falls Church, VA.

## Run it on your computer
```
npm install      # first time only: downloads the libraries
npm run dev      # starts the site; open the address it prints
```
Press `Ctrl + C` in the terminal to stop it.

## Tests
| Command | What it does |
|---|---|
| `npm test` | Unit tests: music math, tuition data, form checks, keyboard, pages (about a second) |
| `npm run test:e2e` | Browser tests: clicks through every page on desktop and phone sizes, checks prices and dates, the contact form, the keyboard, and runs an accessibility scan |
| `npm run check` | Lint + unit tests + build: run this before committing |

The first time you run the browser tests, install the test browser with `npx playwright install chromium`.
The same tests run automatically on GitHub after every push (see the **Actions** tab).

## Updating for a new school year
1. Change `tuition` and `calendar` in `src/data/studio.js`.
2. Update the matching prices and dates in `e2e/content.spec.js` (these tests make sure the site shows exactly what you intended).
3. Run `npm run check` and `npm run test:e2e`.

## Contact form
Create a file named `.env` (it is not uploaded to GitHub):
```
VITE_FORMSPREE_ID=your-form-id
```

## Putting it online (Hostinger)
1. Make sure `.env` (with `VITE_FORMSPREE_ID`) is in the project folder: the form ID is built into the site.
2. Run `npm run check`, then `npm run build`.
3. In Hostinger's File Manager (or FTP), upload **everything inside** the `dist/` folder into `public_html`,
   replacing the old files. This includes the hidden `.htaccess` file. It makes pages work when opened directly
   and redirects the old Weebly links (`/about.html` and so on). In File Manager, turn on "show hidden files" to see it.

(`vercel.json` does the same job if the site is ever hosted on Vercel instead.)

See `PLAN.md` for what's done and what's next.
