# Accessibility

Status: **partial**. WCAG 2.1 contrast math computed directly (relative
luminance formula, not estimated) for the 8 confirmed color pairs most likely
to be used as text-on-background. Everything else — keyboard nav, focus
indicators, target size, screen-reader copy, motion — is **not audited**;
don't read this file as a full pass.

## Contrast — computed

| Pair | Ratio | AA normal text (≥4.5:1) | AA large text/UI (≥3:1) |
|---|---|---|---|
| `Neutral/10` text on `Neutral/100` (white) | 17.09:1 | ✅ PASS | ✅ PASS |
| `Neutral/50` text on `Neutral/100` (white) | **4.48:1** | ❌ **FAIL** (by a hair) | ✅ PASS |
| `Neutral/100` (white) text on `Blue/blue-500` | 7.67:1 | ✅ PASS | ✅ PASS |
| `Neutral/100` (white) text on `Red/red-600` | 5.12:1 | ✅ PASS | ✅ PASS |
| `Neutral/100` (white) text on `Red/red-500` | **4.36:1** | ❌ **FAIL** | ✅ PASS |
| `Neutral/10` text on `Neutral/98` | 16.26:1 | ✅ PASS | ✅ PASS |
| `Blue/blue-500` text on `Neutral/100` (white) | 7.67:1 | ✅ PASS | ✅ PASS |
| `Neutral/25` text on `Neutral/100` (white) | 11.20:1 | ✅ PASS | ✅ PASS |

## Findings

1. **`Neutral/50` muted text fails normal-text AA on white (4.48:1, needs
   4.5:1).** This token is used for meta text and captions — e.g. the
   `news-card` component's date/read-time row. It's used at small sizes
   (14px, `Body/14-reg`), which is normal text, not large text, so the
   stricter 4.5:1 threshold applies. It's a narrow fail (0.02 short), but a
   real one — worth either darkening `Neutral/50` slightly or reserving it
   for icon/decorative use rather than body-sized meta text.
2. **White text on `Red/red-500` fails normal-text AA (4.36:1).** `Red/red-500`
   is the brighter accent used on the homepage Hero's one-off CTA. If that
   CTA's label is set below 18.66px (14pt bold) or 24px (18pt regular), its
   white text does not meet AA. Check the actual live instance's label size
   before treating this pairing as safe; if it's under that size, either
   bump the label size/weight or use `Red/red-600` (which passes at 5.12:1)
   instead for that CTA.
3. Every other checked pair passes comfortably (7:1 or higher), including
   both heading colors (navy on white, white on navy) and the two other body
   text tokens (`Neutral/10`, `Neutral/25`).

## Not checked

- Focus ring contrast and presence — no focus states were inspected on any
  component this pass.
- Target size (WCAG 2.2 SC 2.5.8) for buttons/icon-buttons.
- Keyboard navigation order.
- Screen-reader labeling (e.g. icon-only buttons, the floating contact rail).
- Color pairs not listed above (e.g. `Neutral/25`/`Neutral/50` combinations,
  any color-on-color usage inside components not yet documented).
