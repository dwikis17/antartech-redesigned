# Asset prompts (Nano Banana via gemini.google.com)

Every prompt = **subject** + the shared **style brief** below. Generate at 1:1 unless noted, then
export WebP into `src/assets/`.

## Style brief (append to every prompt)

> Soft 3D render, high-end SaaS illustration style. Cool off-white background (#FAFAFC), single
> electric indigo accent color (#4B4EFC) with soft lilac highlights (#7B75FF), otherwise neutral
> greys and white. Soft diffused studio lighting, gentle blue-grey shadows, rounded friendly forms,
> matte materials, minimal detail, generous empty space, centered subject. No text, no logos, no
> watermark.

## Assets (v2 — paper-plane direction, 2026-12-02)

| File | Size | Subject |
|---|---|---|
| `hero-plane.webp` | 1:1 | One folded paper airplane (arrowhead / letter-A shape, white paper, indigo centre fold, lilac edges) flying up-right with a dotted indigo trail over a few soft clouds. |
| `band-flight.webp` | 16:9 | Sea of clouds in the bottom third; one plane upper right; one dotted trail passing three floating cards (dashboard, phone, parcel with check). Generated in a **fresh** chat. |
| `process-steps.webp` | 16:9 | Three isometric white platforms: indigo lightbulb → wrench + pencil → paper plane lifting off. |
| `icon-web.webp` | 1:1 | Browser window with indigo cursor (Web & App Development). |
| `icon-branding.webp` | 1:1 | Fan of indigo/lilac/white swatch cards + small business card (Compro & Branding). |
| `icon-outsourcing.webp` | 1:1 | Two simple 3D figures, white + indigo, joined by a lilac puzzle piece (IT Outsourcing). |
| `icon-design/mobile/backend/cloud/ai.webp` | 1:1 | Supporting capability icons (unchanged from v1). |
| `logo-mark.webp` | — | Paper-plane mark from antartech.co, white with alpha, for use on brand fills. |

Retired (originals in `design/source/archive/`): penguin mascots, iceberg scene, rocket process steps.
Rejected drafts in `design/source/rejected/` (duplicated planes / tiled cards).

## Status (2026-12-02)

- Web-ready WebP in `src/assets/` (6–55 KB each); full-size originals in `design/source/` (not bundled).
- Icon consistency: generate new icons in the original icon chat with "same icon set, same style,
  camera angle and white rounded-square tile base as the previous icons".
- Wide scenes: use a fresh chat. Long chats started duplicating objects in wide images.
