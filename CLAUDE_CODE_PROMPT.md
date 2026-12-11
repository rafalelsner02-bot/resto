# Claude Code prompt for RecipeSecrets

Paste everything below the line into Claude Code, opened in this folder (SPEC.md must be here).

---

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
