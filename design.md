# CRISP APPLE'S — Design System

Himalayan apple farm store. Jubbal, Shimla, Himachal Pradesh. 8,000–8,700 ft.
Inspiration: editorial farm poster — full-bleed orchard photography, thin double-rule frames,
condensed uppercase display type, cream paper base, blush/red panels.

## Voice
Plain, proud, farm-direct. Short sentences. Facts over adjectives (altitude, harvest window,
variety, box weight). Never corporate.

## Color

| Token | Hex | Use |
| --- | --- | --- |
| `--paper` | #F7F1E6 | page base (warm cream) |
| `--paper-deep` | #EFE4D2 | alternating bands |
| `--blush` | #F2D9CE | soft panels, product card bg |
| `--apple` | #B01427 | primary red — buttons, rules, headings accent |
| `--apple-dark` | #7C0D1B | hovers, footer |
| `--leaf` | #2E4A32 | orchard green — badges, secondary |
| `--bark` | #8A5A34 | wood tone, borders on photos |
| `--ink` | #1B1310 | body text |
| `--ink-soft` | #5C4C44 | muted text |

Dominant: cream + deep apple red. Green and bark as accents only. Never purple/blue gradients.

## Typography
- Display: **Bodoni Moda** (700/900) — uppercase, tracking `0.06em`, tight leading. Headlines, section labels, price.
- Body: **Poppins** (300/400/500/600) — 16–18px, line-height 1.7.
- Meta/labels: Poppins 500, uppercase, 11–12px, tracking `0.22em`.
- Numbers (altitude, price, order no.): Bodoni Moda, tabular feel, oversized.

## Layout
- Max width 1240px, generous gutters (24px mobile / 48px desktop).
- Signature motif: **double-rule frame** — 1px inner border inset 8px inside a 1px outer border,
  in `--apple` at 30% opacity. Used on hero, section blocks, product cards.
- Asymmetric splits (7/5 or 8/4), overlapping caption cards on photos, oversized altitude numerals.
- Photos: no rounded corners; 1px `--bark` border. Cards: 2px square corners, never pill-shaped.
- Section rhythm: cream → photo band → blush → cream.

## Components
- **Button (primary)**: solid `--apple`, cream text, uppercase Poppins 600, 12px tracking 0.18em, square corners, 14px/28px padding. Hover → `--apple-dark`, 2px translate up.
- **Button (ghost)**: 1px `--ink` border, transparent, same type.
- **Product card**: photo (4:5) + framed info block, variety name in Bodoni uppercase, taste notes in Poppins, price ₹/kg with box options, "Add to basket".
- **Fact block**: oversized numeral + label rule above.
- **Badge**: uppercase 10px, leaf or apple, 1px border, square.
- **Marquee strip**: thin apple-red band, cream uppercase text repeating farm facts.

## Motion
One orchestrated page-load: staggered fade+rise (16px, 60ms stagger) on hero lines, then section
reveals on scroll via Motion `whileInView`. Hover: image scale 1.03 with 400ms ease. Nothing bouncy.

## Imagery
Real orchard photography, warm golden-hour grade. Variety shots on white/orchard backgrounds.
All in `packages/web/public/images/`.

## UX patterns
- Cart in localStorage; slide-over basket; quantity in kg-boxes (5 kg / 10 kg / 20 kg).
- Checkout: single page, address form → payment choice (UPI to 8278705799 with QR, or Cash on Delivery) → order confirmation with order number + WhatsApp shortcut.
- Sticky WhatsApp/call button on mobile.
- Every list has loading skeletons; every mutation disables its button while pending.
