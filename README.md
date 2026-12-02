# Antartech — company profile

Vite + React + TypeScript single-page site. Design system inspired by kerny.io, content from
antartech.co.

```bash
npm install
npm run dev      # http://localhost:5173  (style guide at /styleguide)
npm run build
npm run lint
```

## Where things live

| Path | What |
|---|---|
| `DESIGN.md` | Design guidelines (color, type, spacing, components, motion, imagery rules) |
| `src/styles/tokens.css` | Design tokens — every value comes from here |
| `src/styles/base.css` | Reset, type utilities, buttons, inputs, bands, reveal animation |
| `src/site.css` | Page/section styles |
| `src/data/content.ts` | All copy: services, projects, testimonials, articles, contact |
| `src/sections/` | Nav, Hero, Story, Services, Work, Process, Testimonials/Articles, Contact/Footer |
| `src/pages/StyleGuide.tsx` | Living style guide (`/styleguide`, lazy-loaded) |
| `src/assets/` | Web-ready WebP images (generated with Nano Banana + portfolio shots) |
| `design/brand/` | Logo, mark and cloud files from antartech.co |
| `design/source/` | Full-size image originals, archive and rejects — **git-ignored**, local only |
| `docs/` | `brand-facts.md` (site content audit), `asset-prompts.md` (image prompts) |

## Known gaps

- Contact form has no backend: it opens the visitor's email app addressed to hello@antartech.co.
- Logo only exists as a white PNG; a dark/SVG version is needed.
- Case-study and blog links point to the current antartech.co pages.
