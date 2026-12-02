---
name: scotch-ags-design-system
source_figma_file: Scotch-AGS-2024
source_figma_key: bYdbwr7N3Qirw8CAAvO2NQ
source_website: https://scotch-ags.edu.vn/
mode: light only
---

# Scotch AGS — Design System

Overview and foundations. Token *values* live in [`tokens/`](tokens/) as JSON
(the source of truth — read those programmatically rather than copying
numbers out of this file). Component specs live in
[`components/`](components/). Cross-cutting rules live in
[`guidelines/`](guidelines/). This file is the map between them.

Two sources feed this system: the **Figma file** ("Scotch-AGS-2024") for
colors, typography, and six inspected components, and the **live website**
(WordPress + Flatsome theme) for spacing, shape language, and structural
patterns that weren't checked against Figma this pass. Every value in
`tokens/` is labeled by which source it came from. The actual branded font
files ship in [`fonts/`](fonts/).

## Map

| I need... | Go to |
|---|---|
| Color values | [`tokens/colors.json`](tokens/colors.json) |
| Type scale | [`tokens/typography.json`](tokens/typography.json) |
| Spacing | [`tokens/spacing.json`](tokens/spacing.json) |
| Corner radii | [`tokens/radius.json`](tokens/radius.json) |
| Shadows / elevation | [`tokens/shadows.json`](tokens/shadows.json) |
| Breakpoints | [`tokens/breakpoints.json`](tokens/breakpoints.json) |
| The actual font files | [`fonts/`](fonts/) |
| How a specific component is built | [`components/`](components/) |
| Accessibility findings | [`guidelines/accessibility.md`](guidelines/accessibility.md) |
| Do's and don'ts | [`guidelines/usage.md`](guidelines/usage.md) |
| Why the system is shaped this way | [`guidelines/principles.md`](guidelines/principles.md) |

## Foundations quick reference

### Typography

Two families: **Scotch Young Serif** for headings only, **SVN-Apercu Pro**
for everything else. Full scale in
[`tokens/typography.json`](tokens/typography.json).

| Style | Weight | Size / Line-height |
|---|---|---|
| Heading/H1 | Regular | 48 / 1.3 |
| Heading-Serif/H2 | Regular | 40 / 1.3 |
| Heading-Serif/H3 | Regular | 32 / 1.3 |
| Heading-Serif/H4 | Regular | 28 / 1.3 |
| Heading-Serif/H5 | Regular | 24 / 1.3 |
| Heading-Serif/H6 | Regular | 18 / 1.3 |
| Body/24-bold | Bold | 24 / 1.5 |
| Body/24-reg | Regular | 24 / 1.5 |
| Body/18-bold | Medium | 18 / 1.35 |
| Body/18-reg | Light | 18 / 1.4 |
| Common/Bodytext | Light | 18 / 1.5 |
| Body/16-bold | Medium | 16 / 1.5 |
| Body/16-reg | Light | 16 / 1.5 |
| Body/14-bold | **Bold** | 14 / 1.5 |
| Body/14-reg | Regular | 14 / 1.5 |
| Common/Caption | Regular | 16 / 1.0 |

Rule: body text defaults to Light (300) at 16-18px — a deliberate, consistent
choice confirmed in Figma. Don't "correct" it to Regular. Note `Body/14-bold`
is genuinely Bold (700) while every other `-bold` token is Medium (500) —
check each token's actual weight in [`tokens/typography.json`](tokens/typography.json)
rather than assuming from its name. The font files in
[`fonts/`](fonts/) confirm Scotch Young Serif has no bold cut at all — don't
fake bold headings in CSS.

### Color

Navy (`Blue/blue-500`) owns identity; crimson (`Red/red-600`) is the sole
action color, identical across Default and Hover. `Blue/blue-900`
(`#002343`, the footer background) and `Blue/blue-200` (`#8AB0D3`, input
borders) were newly confirmed via the header/footer/lead-form components.
See [`tokens/colors.json`](tokens/colors.json) for the full set, including
two colors seen on the live site still with no matching Figma token (gold
accent, and two of the three original "navy-deep" shades).

### Spacing / radius / shadow

Radius now has a real Figma-confirmed progression — **4px** (inputs),
**8px** (buttons, news-card), **16px** (lead-form card), **24px**
(feature-card) — see [`tokens/radius.json`](tokens/radius.json). Spacing
still has no single defined scale; it's page-builder-authored
(WordPress/Flatsome), hand-set per block — see
[`tokens/spacing.json`](tokens/spacing.json) for the recurring clusters
found. One confirmed Figma shadow token, `shadow-default` (navy-tinted),
plus two observed-only shadow values — see
[`tokens/shadows.json`](tokens/shadows.json).

## Status

| Area | Status |
|---|---|
| `tokens/colors.json`, `typography.json` | Figma-verified for every entry marked `figma`; unconfirmed entries marked as such, not guessed |
| `tokens/radius.json` | Real Figma-confirmed progression (4/8/16/24px) plus a few live-site-only values |
| `tokens/spacing.json`, `shadows.json` (observed portion), `breakpoints.json` | Live-site observations or, for breakpoints, unconfirmed conventional defaults — not checked against Figma |
| `components/` — button, news-card, feature-card, header, footer, lead-form | Individually inspected against real Figma nodes (button partially — only Primary's color individually confirmed; the rest fully verified) |
| `components/` — everything else (mobile menu, other feature-card grids, stat callouts, other forms) | Not documented. Floating contact rail specifically checked and confirmed **not in Figma** (third-party widget). |
| `fonts/` | Actual `.otf` files for both families, with a README mapping each to its confirmed weight |
| `guidelines/accessibility.md` | Contrast math computed for 8 color pairs (2 real findings — see file); focus/keyboard/target-size/screen-reader **not audited** |
| `guidelines/usage.md`, `principles.md` | Draft, seeded from this session |
| Dark mode | Not applicable — no dark variant observed on the live site or in Figma |
