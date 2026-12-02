# Antartech — Design Guidelines v0.2

Reference: [kerny.io](https://www.kerny.io), measured from its live CSS on 2026-12-02.
Source of truth for values: [`src/styles/tokens.css`](src/styles/tokens.css). Live preview: `npm run dev`.

We borrow Kerny's **system** (quiet off-white canvas, one electric accent, tight DM Sans headings, pill
controls, soft layered shadows, framed brand bands), not its identity: our accent is shifted
(`#4B4EFC` vs their `#5150FF`) and logo, mascot, copy and illustrations are our own.

---

## 1. Principles

1. **Quiet canvas, one loud accent.** Neutrals do the work; brand blue gets one phrase per headline.
2. **Big, tight, confident type.** Large medium-weight headings, negative tracking, almost touching lines.
3. **Soft, not flat.** Depth comes from layered, cool-tinted shadows. No hard borders, no black shadows.
4. **Everything rounds.** Buttons, inputs and the nav are pills; cards 20–32px; framed bands 40px.
5. **Show, don't list.** Every section has a product shot, mockup or illustration doing the explaining.

## 2. Color

| Role | Token | Hex | Use |
|---|---|---|---|
| Paper | `--color-paper` | `#FAFAFC` | Page background |
| Surface | `--color-surface` | `#FFFFFF` | Cards, nav, inputs |
| Sunken | `--color-surface-sunken` | `#F1F1F5` | Inset panels, frames inside bands |
| Line | `--color-line` | `#EFF0F4` | 1px hairlines |
| Ink | `--color-ink` | `#111111` | Headings, primary button |
| Muted | `--color-muted` | `#5B5B74` | Body copy, nav links |
| Subtle | `--color-subtle` | `#6B6D77` | Captions, placeholders (≥4.5:1 on Paper, Surface, Sunken) |
| **Brand** | `--color-brand` | `#4B4EFC` | Accent words, brand bands, links |
| Brand Deep | `--color-brand-deep` | `#3628EF` | Closing CTA band |
| Brand Soft | `--color-brand-soft` | `#7B75FF` | Accent on dark backgrounds |
| Brand Tint | `--color-brand-tint` | `#ECECFF` | Chips, selected states |
| Night | `--color-night` | `#1E1F25` | Dark feature sections |
| Success | `--color-success` / `-bg` / `-solid` | `#167647` / `#E6FAEF` / `#3FBF7F` | Positive metrics |
| Danger | `--color-danger` | `#B63B32` | Negative deltas, errors |

**Ratio:** ~90% neutral · ~8% ink · ≤2% brand (plus full brand bands as section breaks).

**Section rhythm** (from reference): Paper hero → Brand band (product) → Paper → Night (features) →
Paper → Brand band → Paper → Brand Deep closing CTA.

**Don'ts:** brand-colored body text; more than one accent phrase per heading; pure `#000` shadows;
gradients other than brand → brand-deep.

## 3. Typography

**Family:** DM Sans (variable, self-hosted via `@fontsource-variable/dm-sans`). No second family.
**Weights:** 500 for all headings and buttons · 400 for text · 600 only for numbers in stat tiles.

| Style | Size (375→1440px) | Line-height | Tracking |
|---|---|---|---|
| Display | 42 → 72 | 0.95 | −4% |
| H1 | 36 → 60 | 0.95 | −4% |
| H2 | 32 → 52 | 1.0 | −4% |
| H3 | 26 → 36 | 1.1 | −4% |
| H4 | 20 → 24 | 1.2 | −4% |
| Lead | 16 → 22 | 1.4 | −2% |
| Body | 16 | 1.45 | −2% |
| Small | 14 | 1.5 | −2% |
| Caption | 12 | 1.4 | 0 |

Rules: sentence case everywhere (incl. buttons) · headings `text-wrap: balance` · body max ~40rem ·
one accent phrase per heading via `.t-accent` · no eyebrow/kicker labels above headings: the heading
carries its own weight · tracking never tighter than −4% · external links use the `ArrowUpRight` SVG,
never a unicode glyph.

## 4. Layout & spacing

- 4px base scale: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 (`--space-1…10`).
- Container 1200px + fluid gutter 16→48px. Section padding 64→128px.
- Hero: left-aligned headline block, CTA/email capture on the right (desktop), stacked on mobile.
- "Problem" style sections: centered title + 3-column icon cards.
- Brand bands contain a large rounded frame (40px radius) inset from the viewport edge.
- Nav: floating pill, centered, sticky, white with hairline + soft shadow.

## 5. Shape & elevation

Radius: `xs 6` chips · `sm 12` thumbnails · `md 20` cards · `lg 32` feature cards/product frames ·
`xl 40` framed bands · `pill` buttons, inputs, nav, speech bubbles.

Shadows (all layered, tinted indigo-grey):
- `--shadow-sm` — nav, small cards, button hover
- `--shadow-md` — email capture, speech bubble, icon tiles
- `--shadow-lg` — product screenshots, big frames
- `--shadow-brand` — brand button hover

## 6. Components

- **Buttons** — 44px (56px large), pill, 14px/500. Primary = ink. Brand = blue (use sparingly). Ghost = white + hairline. On-dark = white.
- **Email/CTA capture** — pill group: input left, primary button right, `--shadow-md`.
- **Speech bubble** — white, 20px radius, `--shadow-md`; used near the mascot/hero to give a "voice".
- **Feature card** — centered: illustrated icon tile (white rounded square + shadow), H3, muted body.
- **Data tile** — sunken grey tile vs. solid green "winner" tile.
- **Chip** — brand tint background, brand text, 12px/500.

## 7. Motion

- Signature easing: `cubic-bezier(0.16, 1, 0.3, 1)` (`--ease-out-expo`).
- Hover color/bg 180ms ease-out · transforms 320ms expo · opacity flicks 120ms.
- **Word reveal:** headings fade from `blur(8px)` + 0.15em down to sharp, 90ms stagger per word, on scroll.
- Smooth scroll (reference uses Lenis — add later if wanted).
- Button press: `scale(0.97)`.
- Always honour `prefers-reduced-motion`.

## 8. Imagery & illustration (Nano Banana via gemini.google.com)

**Brand motif:** "Antar" means *deliver*, and the logo is a folded **paper airplane** forming an "A"
(files in `design/brand/`, facts in `docs/brand-facts.md`). The imagery is that plane in soft 3D,
flying over puffy clouds and trailing a dotted path. No mascot character.

Style brief to reuse in every prompt:

> Soft 3D render, high-end SaaS illustration style. Cool off-white background (#FAFAFC), single
> electric indigo accent (#4B4EFC) with soft lilac highlights (#7B75FF), otherwise neutral greys and
> white. Soft diffused studio lighting, gentle blue-grey shadows, rounded friendly forms, matte
> materials, minimal detail, generous empty space. No text, no logos, no watermark.

- **Paper plane:** white matte paper, indigo centre fold, thin lilac edges, dotted indigo trail.
- **Icon tiles:** one object on a thick white rounded-square tile, isometric, same camera every time.
- **Services:** Web & App Development (browser), Compro & Branding (swatch fan + card), IT
  Outsourcing (two figures joined by a puzzle piece).
- **Wide scenes:** clouds in the bottom third, calm empty sky on top for overlaid headings.
- **Placement rule:** generated images have a light grey background (~`#F1F2F6`, about the same as
  `--color-surface-sunken`). Always show them inside a rounded panel (radius `lg`, Sunken fill), never
  loose on Paper, where the edge would show.
- **Texture:** grain/noise on brand band edges (built into `.band-brand`).
- Export WebP into `src/assets/` (icons 640px, square heroes 1200px, wide 1920px); keep full-size
  originals in `design/source/`.

## 9. Accessibility

- Body text min 4.5:1 — Muted `#5B5B74` on Paper passes (≈6.3:1); Subtle `#6B6D77` (≈4.9:1) is captions and meta only.
- Brand `#4B4EFC` on white ≈ 5.5:1 — passes AA for text and links. Brand Soft on Night ≈ 4.6:1.
- Visible focus ring: 2px brand outline, 3px offset.
- Tap targets ≥ 44px.

## Changelog

- **v0.3 (2026-12-02, Impeccable audit + polish):** Subtle darkened to pass AA; hero display capped at
  72px and section H1 at 60px so the long tagline doesn't own the fold; heading tracking −5% → −4%;
  eyebrow labels removed; glyph arrows replaced with an SVG icon; scroll reveals now start visible and
  hide only under `html.motion-ok`; scrollbar, caret, selection and focus rings themed per surface.

