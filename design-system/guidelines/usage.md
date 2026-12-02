# Usage

Status: **draft**, seeded from patterns actually observed on the live site
and in the inspected Figma components.

## Color

- Use `Red/red-600` for the primary action on a screen; it doesn't need a
  distinct hover color (confirmed identical Default/Hover on the real
  component) — don't invent one.
- `Red/red-500` is reserved for a single emphasized/hero-level CTA, not a
  general-purpose second action color.
- Gold (`#FFCA38`) is decorative only — it appears once, in the section
  divider dot motif. It isn't a Figma-defined color token; don't reach for it
  as a general accent.
- For a genuinely dark navy surface (e.g. a footer), use `Blue/blue-900`
  (`#002343`) — it's a real, confirmed Figma token, not a guess. The two
  remaining "navy-deep" shades (`#003B71`, `#002E57`) still have no matching
  Figma style; don't pick one at random as "the" other dark navy — get it
  confirmed against Figma directly if one is needed.

## Typography

- Headings: use the `Heading-Serif/*` (and `Heading/H1`) scale as-is —
  48/40/32/28/24/18, all Regular weight, all 1.3 line-height. Don't skip
  levels arbitrarily; the scale is clean enough to follow directly.
- Body: default to Light (300) at 16-18px sizes; use `Body/18-bold` (Medium
  500) when a bold body-weight is genuinely needed at that size. At 24px use
  `Body/24-bold` (Bold 700, 24 / 1.5), added 2026-10-22 for in-page section
  titles such as the FAQ topic headings.
- `Body/18-reg` and `Common/Bodytext` look identical (same size/weight) but
  have different line-heights — pick the one that was actually specified for
  that context rather than assuming they're interchangeable.

## Components

- Buttons: one shape family (Regular = small radius, Pill = fully rounded)
  applies across all types — don't mix a pill Primary with a square
  Secondary in the same UI without a reason.
- Cards: `news-card` carries a shadow (`shadow-default`, navy-tinted);
  `feature-card` does not, per its own Figma spec, even though the live site
  currently renders one on it. When building fresh from Figma, keep
  `feature-card` flat.
- Radius by component: inputs use the tightest radius in the system (4px) —
  don't reuse the 8px button radius on a text input. Cards scale up from
  there: 8px (news-card) → 16px (lead-form CTA card) → 24px (feature-card).
- Forms: required fields are marked with a red (`Red/red-600`) asterisk
  after the label, not a separate "required" note — follow that pattern for
  new fields rather than inventing another way to mark required state.
- Header nav items are set in Scotch Young Serif at 14px in the Figma
  source — smaller than any confirmed heading token (H6 starts at 18px).
  This is a deliberate UI-scale use of the heading font; don't assume the
  heading serif is reserved only for full headings.

## Known implementation quirk (current WordPress build only)

The live site applies a global ~0.9× font-scale on top of the real type
scale (a WordPress/Flatsome theme setting), which is why computed sizes on
the page show as fractional values (16.2px, 14.4px, etc.). This is a
build-specific quirk, not part of the design system — always build from the
round Figma numbers.
