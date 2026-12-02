# Hamza Lazaar — Portfolio v2

An alternative design of [the portfolio](https://github.com/hamza-lzr/portfolio): same content, new look. The design follows `DESIGN.md`: a near-black canvas, one coral accent, Inter and Geist Mono, hairline "keycap" cards, and neutral light-gray buttons.

## What's inside

- **Command menu.** The hero shows a working command palette, and <kbd>⌘K</kbd> / <kbd>Ctrl K</kbd> opens it anywhere as a modal (it is also the mobile menu). It searches case studies, sections and actions: copy the email, download a CV, open the badges demo, switch language.
- **Bilingual.** English at `/`, French at `/fr`, case studies at `/en/work/<slug>` and `/fr/work/<slug>`. Same routes and language handling as v1 (`?lang=` links, remembered choice, browser language).
- **Case studies** with a system diagram, the request workflow, contribution, architecture layers and verification notes.
- **Live demo** of the airport badge application in `public/demos/badges/` (fictitious data).
- **SEO:** sitemap, robots.txt, hreflang alternates and a 1200×630 preview image.

## Content

The copy is shared with v1. These files are copied from that repository unchanged:

- `app/content.ts` — homepage copy (EN/FR)
- `app/work-content.ts`, `app/work-presentation.ts` — case studies
- `app/writing-content.ts` — the published article

Labels that only exist in this design (command menu, eyebrows…) live in `app/ui.ts`.

## Stack

Next.js (App Router) · React · TypeScript · plain CSS with design tokens (`app/globals.css`) · lucide-react · deployed on Vercel

Fonts are self-hosted through `next/font`: Inter (variable with the optical-size axis, so headings use Inter Display; Latin subset, in `app/fonts/` with its OFL license) and Geist Mono (from the `geist` package).

## Running locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

`NEXT_PUBLIC_SITE_URL` sets the canonical URL used in metadata and the sitemap. On Vercel it defaults to the project's production domain.
