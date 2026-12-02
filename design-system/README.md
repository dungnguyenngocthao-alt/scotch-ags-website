# Scotch AGS Design System

Bundle form of the Scotch AGS design system, built from two sources: the
Figma file **"Scotch-AGS-2024"** (colors, typography, and six inspected
components — button, news-card, feature-card, header, footer, lead-form)
and the live website **scotch-ags.edu.vn** (spacing, shape/radius language,
and structural patterns not checked against Figma this pass) — plus the
actual branded font files.

Start at [`design-system.md`](design-system.md) — it's the map to everything
below.

```
design-system/
├── README.md              ← you are here
├── design-system.md       ← start here: overview + map to everything else
├── tokens/                ← machine-readable values (JSON), source of truth
│   ├── colors.json
│   ├── typography.json
│   ├── spacing.json
│   ├── radius.json
│   ├── shadows.json
│   └── breakpoints.json
├── components/             ← per-component specs (6 so far)
├── fonts/                  ← the actual branded font files (.otf) + mapping
└── guidelines/              ← cross-cutting rules
    ├── accessibility.md
    ├── usage.md
    └── principles.md
```

## What's real vs. draft

- **`tokens/colors.json`, `tokens/typography.json`** — entries under a
  `figma` key are read from named Figma color/text styles via
  `get_design_context`; treat those as accurate. Entries under
  `unconfirmed`/`notFound`/`observedOnly`/`unlinkedInstance` were checked
  for and either not found as Figma tokens, only observed on the live site,
  or set directly on an instance rather than bound to a named style — kept
  separate so these different kinds of value are never confused.
- **`tokens/radius.json`** — now has a real Figma-confirmed progression
  (**4 / 8 / 16 / 24px**, from the input, button/news-card, lead-form-card,
  and feature-card components respectively), plus a few live-site-only
  values (pill radius, a card-radius range, circles) not individually
  cross-checked.
- **`tokens/spacing.json`** — still live-site observations only; Figma
  spacing variables weren't checked this pass.
- **`tokens/shadows.json`** — one real Figma token (`shadow-default`) plus
  two live-site-only shadow values, kept separate.
- **`tokens/breakpoints.json`** — unconfirmed conventional defaults, not
  extracted from Figma or measured from the site. Flagged inline.
- **`components/`** — 6 files, each pulled from a real Figma node:
  `button.md` (partially verified — structure confirmed, only Primary's
  color individually checked), `news-card.md`, `feature-card.md`,
  `header.md`, `footer.md`, `lead-form.md` (all fully verified). The
  floating contact rail was specifically checked for and confirmed **not to
  exist in Figma** — it's a third-party chat-widget embed on the live site.
  Still undocumented: mobile menu, additional feature-card grids, forms
  beyond the one lead-capture pattern, stat callouts.
- **`fonts/`** — the actual `.otf` files for both families, with a
  `README.md` mapping each file to its confirmed weight and cross-checking
  against `tokens/typography.json` (confirms Scotch Young Serif genuinely
  has no bold cut — don't fake one in CSS).
- **`guidelines/accessibility.md`** — real WCAG contrast math for 8 color
  pairs, computed directly (not estimated). Two findings: `Neutral/50` muted
  text narrowly fails normal-text AA on white (4.48:1), and white text on
  `Red/red-500` fails (4.36:1). Focus states, keyboard nav, target size, and
  screen-reader copy are **not audited**.
- **`guidelines/usage.md`, `principles.md`** — draft, seeded from this
  session's findings.

## Known gaps

- **Most components are still undocumented** — mobile menu, additional
  feature-card grids, other form patterns, stat callouts.
- **Spacing has no Figma cross-check.** Only the live site's computed styles
  were sampled.
- **`Body/24-bold` was not in the source Figma file** (checked directly).
  It was added on 2026-10-22 as a site style: Apercu 24 / 1.5, Bold 700,
  used for the topic titles on /cau-hoi-thuong-gap/. See
  `tokens/typography.json` → `body`.
- **Two of the three "navy-deep" colors remain unmatched** to any Figma
  style (`#003B71`, `#002E57`) — the third (`#002343`) turned out to be the
  real token `Blue/blue-900`, found via the footer component.
- **No dark mode** — none observed in Figma or on the live site.
