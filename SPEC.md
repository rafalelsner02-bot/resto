# RecipeSecrets website specification

Dec 11, 2026 · @Raf

## Overview

RecipeSecrets needs a fast, mobile-first website that turns a search or social-media visit into a table booking, an order or a walk-in. Version 1 is a small static site with six pages that the owner can update without a developer.

**Goals for version 1**

- Show the menu, opening hours and location within one tap from any page.
- Make booking a table or ordering delivery a single click.
- Tell the RecipeSecrets story (the recipes behind the food) so the brand stands out.
- Rank for local searches such as "\[cuisine\] restaurant \[area\]".

**Target visitors**

- Locals deciding where to eat tonight, usually on a phone.
- People planning a meal for a group or occasion.
- Tourists searching nearby restaurants.
- Returning customers checking hours, the menu or a new dish.

**Out of scope for version 1:** online payments on the site, a custom ordering system, a customer login, loyalty programme and a blog. These can come later.

## Restaurant details to fill in

Fill this table before handing the spec to Claude Code. Anything left blank becomes a clearly marked placeholder in the site.

| Item | Your answer |
| --- | --- |
| Cuisine and style (e.g. Peranakan home cooking, casual) |  |
| Tagline (one line) |  |
| Full address |  |
| Opening hours, including closed days |  |
| Phone and WhatsApp number |  |
| Email |  |
| Reservations: booking platform and link, or simple enquiry form |  |
| Delivery apps and links (GrabFood, Foodpanda, Deliveroo) |  |
| Social media links (Instagram, Facebook, TikTok) |  |
| Brand colours and logo file, if any |  |
| Languages needed (English only, or also Chinese, Malay) |  |
| Halal certification or dietary notes |  |
| Domain name (e.g. recipesecrets.sg) |  |
| Who updates the menu, and how often |  |

Also gather: the full menu (dish names, short descriptions, prices, dietary tags), 10 to 20 good photos (dishes, interior, team), and the restaurant's story in a few paragraphs.

## Pages

The site has six pages plus a 404 page. Every page shares a sticky header (logo, navigation, a "Book a table" button) and a footer (address, hours, phone, social links, copyright).

### Home (/)

- Full-width hero photo with the restaurant name, tagline and two buttons: "Book a table" and "View menu".
- "Open now / Closed" badge calculated from the opening hours in Singapore time.
- Three to six signature dishes with photo, name, one-line description and price.
- Short story teaser (two or three sentences) linking to About.
- Two or three customer quotes, taken only from real reviews the owner supplies.
- Hours and location strip with a "Get directions" button.

### Menu (/menu)

- Menu shown as HTML text, never only as an image or PDF.
- Grouped by category (e.g. Starters, Mains, Desserts, Drinks) with a sticky category bar to jump between them.
- Each dish: name, description, price, optional photo, and tags (vegetarian, vegan, spicy, contains nuts, chef's signature).
- Allergen note and "prices subject to service charge and GST" note.
- Optional "Download menu (PDF)" link generated from the same data.

### About (/about)

- The story behind RecipeSecrets: where the recipes come from and what makes them special.
- Chef and team photos with short bios.
- Two or three values or sourcing promises.

### Gallery (/gallery)

- Grid of 12 to 24 photos (food, interior, events) with a tap-to-enlarge lightbox.
- Link to Instagram for more.

### Reservations (/reservations)

- Either an embedded booking widget (Chope, TableCheck or similar) or an enquiry form: name, phone, email, date, time, party size, notes.
- Form shows a clear confirmation message and notifies the owner by email.
- Group and private dining note with contact details.
- Delivery and takeaway buttons linking to the delivery apps.

### Contact (/contact)

- Address, embedded Google Map, "Get directions" link.
- Tap-to-call phone, WhatsApp chat link and email.
- Opening hours table, including public holiday notes.
- Parking and nearest MRT or bus stop.
- Simple contact form (name, email, message).

### 404 page

- Friendly message with links to Home, Menu and Reservations.

## Site-wide features

| Feature | Requirement | Priority |
| --- | --- | --- |
| Mobile-first layout | Works from 360 px wide up; navigation collapses to a menu button on phones | Must |
| Sticky action bar on mobile | Bottom bar with Call, Directions and Book buttons | Must |
| Open now badge | Computed from the hours data in Asia/Singapore time | Must |
| Editable content | Menu, hours, contact details and dishes live in simple data files (JSON or Markdown), not inside page code | Must |
| Reservation or enquiry form | Validated fields, spam protection (honeypot), email to the owner, success and error messages | Must |
| Contact form | Same handling as the reservation form | Must |
| Google Map embed | Lazy-loaded so it does not slow the page | Must |
| Social links | Instagram, Facebook, TikTok icons in footer | Must |
| Delivery links | Buttons to each delivery app | Should |
| Announcement banner | Optional one-line banner for holidays or specials, switched on in the data file | Should |
| Photo lightbox | On the gallery page | Should |
| Language switcher | Only if a second language is needed | Could |
| Newsletter signup | Email field linked to Mailchimp or similar | Could |
| Analytics | Privacy-friendly analytics (Plausible or Google Analytics 4) with a cookie notice if required | Should |

## Design and branding

The look should feel warm, appetising and a little mysterious, matching the "secret recipes" idea, while staying clean and easy to use.

- **Photography first:** large, high-quality food photos carry the design. Use placeholders with correct sizes until real photos arrive.
- **Colours:** use the restaurant's brand colours if supplied. Otherwise propose a warm palette (for example deep ink or charcoal, cream background, one rich accent such as saffron or chilli red) and keep text contrast at WCAG AA or better.
- **Type:** one characterful serif or display font for headings and one readable sans-serif for body text, both self-hosted or from Google Fonts.
- **Brand motif:** a subtle recipe-card or handwritten-note detail (e.g. dish descriptions styled like recipe notes). Keep it light so it does not hurt readability.
- **Buttons:** one primary style (Book a table) used consistently; secondary style for View menu and Directions.
- **Tone of copy:** warm, confident, short sentences. Placeholder copy must be marked clearly, e.g. \[REPLACE: story paragraph\].
- **Logo:** use the supplied logo; if none, a simple text wordmark "RecipeSecrets".

## Technical requirements

### Stack

- **Framework:** Astro (static site generation) with TypeScript and Tailwind CSS. Static output keeps hosting free or cheap and pages very fast.
- **Hosting:** Netlify, Vercel or Cloudflare Pages, deployed from a GitHub repository.
- **Forms:** Netlify Forms, Formspree or a small serverless function that emails the owner. No database in version 1.
- **Images:** Astro's image component for responsive sizes, WebP or AVIF, and lazy loading.

### Content structure

All content the owner changes lives in `src/content/` or `src/data/`, so updates never touch layout code:

```
src/data/site.json      name, tagline, address, phone, email, socials, delivery links, booking link
src/data/hours.json     opening hours per weekday + special dates
src/data/menu.json      categories > dishes (name, description, price, tags, image, featured)
src/data/reviews.json   real customer quotes (text, name, source)
src/content/about.md    story, values, team bios
public/images/          dish, interior and team photos
```

### SEO

- Unique title and meta description on every page, e.g. "RecipeSecrets | \[Cuisine\] Restaurant in \[Area\], Singapore".
- Schema.org `Restaurant` JSON-LD with address, geo, hours, phone, cuisine, price range, menu URL and reservation URL.
- Open Graph and Twitter card images for sharing.
- `sitemap.xml`, `robots.txt`, canonical URLs and clean URLs.
- Menu indexable as text.

### Accessibility

- WCAG 2.1 AA: alt text on every image, visible focus states, keyboard-usable navigation and forms, labelled form fields, colour contrast at AA or better.
- Respects reduced-motion settings.

### Performance

- Lighthouse score of 90 or above for Performance, Accessibility, Best Practices and SEO on mobile.
- Largest Contentful Paint under 2.5 seconds on a mid-range phone.
- Map and booking widgets load only when scrolled into view.

### Privacy and security

- HTTPS only.
- Form data handled under Singapore's PDPA: a short privacy notice on the forms and a Privacy page linked from the footer.
- No secrets or API keys committed to the repository; use environment variables.

## Acceptance criteria and deliverables

The build is done when every box below is ticked.

- [ ] All six pages and the 404 page exist and match the requirements above.
- [ ] Site looks right at 360 px, 768 px and 1280 px wide.
- [ ] Changing a price in `menu.json` or a time in `hours.json` updates the site after a rebuild, with no code changes.
- [ ] Open now badge shows the correct state for Singapore time.
- [ ] Reservation and contact forms validate input, block simple spam and deliver an email to the owner.
- [ ] Tap-to-call, WhatsApp, directions and delivery links all work on a phone.
- [ ] Lighthouse mobile scores are 90 or above in all four categories.
- [ ] Restaurant JSON-LD passes Google's Rich Results Test.
- [ ] No broken links; no console errors.
- [ ] All placeholder copy and images are marked \[REPLACE\] and listed in the README.

**Deliverables**

1. GitHub repository with the source code.
2. README covering: running locally, editing the menu, hours and photos, and deploying.
3. A short "How to update your website" guide for the owner in plain language.
4. Deployed preview link.

## Claude Code prompt

Export this doc as Markdown (Download > Markdown), save it as `SPEC.md` in an empty project folder, open Claude Code in that folder, and paste the prompt below.

```
You are building the website for RecipeSecrets, a restaurant in Singapore.
The full specification is in SPEC.md in this folder. Read all of it before writing any code.

How to work:
1. Read SPEC.md, then reply with a short build plan: folder structure, the data files you will create, and the order you will build pages in. List any questions about gaps or contradictions in the spec. Wait for my approval before building.
2. Use Astro + TypeScript + Tailwind CSS, static output, as the spec says.
3. Put all editable content (site info, hours, menu, reviews, about text) in the data files listed in the spec. Pages must read from these files; never hard-code prices, hours or contact details in components.
4. Where the "Restaurant details" table is blank, use realistic placeholder content marked [REPLACE: ...] and placeholder images at the correct sizes. Never invent reviews presented as real; use clearly marked sample quotes.
5. Build in this order: layout (header, footer, mobile action bar) > Home > Menu > Contact > Reservations > About > Gallery > 404 > SEO (meta, JSON-LD, sitemap) > forms.
6. After each page, run the dev build and fix any errors before moving on.
7. When everything is built, check the site against every item in the "Acceptance criteria" section: run a production build, run Lighthouse (or explain how I can), test the layout at 360, 768 and 1280 px, and check all links.
8. Finish by writing README.md and an owner-friendly UPDATING.md, then give me a summary of what was built, every [REPLACE] placeholder I still need to fill, and the exact steps to deploy to Netlify or Vercel.

Commit to git after each major step with a clear message.
```

**Tips for working with Claude Code**

- Fill in the "Restaurant details" table first; the fewer placeholders, the better the first build.
- Put your logo and photos in a `photos/` folder in the project before you start and mention it in the prompt.
- Review the plan from step 1 carefully; changing direction at the plan stage is cheap.
- For later changes, ask for one thing at a time, e.g. "Add a Chinese New Year banner using the announcement banner feature."
