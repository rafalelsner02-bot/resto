# How to update your website

You never need to touch the design. All text lives in a few simple files in `src/data/`.

## Change a price or add a dish
Open `src/data/menu.json`. Each dish looks like:
`{ "name": "Pandan Cake", "description": "...", "price": 8, "tags": ["vegetarian"] }`
Change the number after `"price"`, or copy a whole `{ ... }` block (keep the commas) to add a dish. Tags you can use: vegetarian, vegan, spicy, nuts, signature. Add `"featured": true` and an `"image"` to show it on the home page.

## Change opening hours
Open `src/data/hours.json`. Times use 24-hour format (`"17:30"` is 5:30 pm). Use `"closed": true` for a closed day. For holidays, add a block under `"special"` with the date as `"2027-02-06"`.

## Show a holiday banner
In `src/data/site.json`, set `"announcement": { "enabled": true, "text": "Your message" }`. Set `enabled` back to `false` to hide it.

## Change photos
Put the new photo in `public/images/` with the same file name as the one you replace, or change the file name in the data file.

## Publish your change
Easiest: on GitHub, open the file, click the pencil icon, edit, and choose *Commit changes*. Netlify rebuilds and publishes the site within about a minute.

## First-time deploy (Netlify)
1. Push this folder to a GitHub repository.
2. On netlify.com choose *Add new site > Import from Git* and pick the repository.
3. Build command `npm run build`, publish directory `dist`.
4. In *Site configuration > Environment variables* add `SITE_URL` = your domain (e.g. https://recipesecrets.sg).
5. In *Forms > Form notifications* add your email for the `reservation` and `contact` forms.
6. Add your domain under *Domain management*; HTTPS is automatic.
(Vercel also works for the pages, but its form handling differs: use Formspree there.)
