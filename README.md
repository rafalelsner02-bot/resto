# RecipeSecrets website

Static restaurant site built with Astro 6, TypeScript and Tailwind CSS 4. No database.

## Run locally
Requires Node.js 20 or newer.
```
npm install
npm run dev        # http://localhost:4321
npm run build      # production build into dist/
npm run preview    # serve dist/ locally
```
Regenerate placeholder images (only if you delete them): `node scripts/make-placeholders.mjs`.

## Where content lives
| File | What it controls |
| --- | --- |
| `src/data/site.json` | Name, tagline, address, phone, WhatsApp, email, socials, delivery links, booking link, announcement banner, analytics |
| `src/data/hours.json` | Weekly hours, special dates, public-holiday note (drives the Open now badge) |
| `src/data/menu.json` | Categories and dishes (price, tags, photo, `featured` shows on Home) |
| `src/data/reviews.json` | Real customer quotes |
| `src/data/gallery.json` | Gallery photos and Instagram link |
| `src/content/about.md` | Story, values, team bios |
| `public/images/` | Photos |

Pages never hard-code prices, hours or contact details. Edit a data file, rebuild, done.

## Forms
Forms use **Netlify Forms** (`data-netlify`, honeypot field `bot-field`). After deploying on Netlify, open *Site configuration > Forms > Form notifications* and add an email notification for the `reservation` and `contact` forms. Forms do not submit on `npm run dev` or on non-Netlify hosts; to use Formspree instead, change the `fetch('/')` URL and `action` in `src/components/Form.astro`.

## Deploy
See `UPDATING.md` for owner steps. Developer summary: push to GitHub, import the repo in Netlify (build `npm run build`, publish `dist`), set env var `SITE_URL` to your real domain.

## Placeholders still to replace
Search the project for `[REPLACE` to list them all (`grep -r "REPLACE" src public/robots.txt`). Main ones:
- `site.json`: tagline, cuisine, area, description, address (and postal code, lat/lng, `mapQuery`), phone, WhatsApp, email, delivery and social URLs, transport/parking, dietary note, group-dining note
- `hours.json`: real hours, special dates, holiday note
- `menu.json`: real dishes, descriptions and prices
- `reviews.json`: real quotes (sample quotes are marked `[SAMPLE QUOTE - REPLACE]`)
- `about.md`: story, values, team
- `src/pages/index.astro`: story teaser sentence; `src/pages/privacy.astro`: have the notice reviewed
- Images in `public/images/` (all SVG placeholders, plus `og.png` 1200x630 share image)
- Domain: `astro.config.mjs` fallback and `public/robots.txt` sitemap URL

## Notes
- Open now badge is computed in the browser in Asia/Singapore time from `hours.json`.
- The optional menu PDF is not included in version 1.
- Images are plain `<img>` tags with explicit sizes and lazy loading; swap to Astro's `<Image>` when real photos are added to `src/assets/`.
