# Principles

Status: **draft**, seeded from what's already implicit in the confirmed
tokens and the three inspected components.

## Navy owns identity, crimson owns action

`Blue/blue-500` carries structure and heritage (header, headings, nav);
`Red/red-600` is the only color used for calls to action, and it's the *same*
value across Default and Hover states — this system doesn't lean on a color
shift for interaction feedback the way many do. Don't introduce a second
"primary" action color without a real reason; the whole live site currently
uses exactly one.

## Body text is deliberately light-weight

Weight 300 (Light) at 16-18px is the confirmed default in Figma, not a
rendering accident — it's also the single most common weight on the live
page. This gives the system an airy, editorial feel. Don't "correct" it to
Regular when building new screens.

## Two type families, one job each

Scotch Young Serif is reserved for headings only (a heritage/prestige
signal); SVN-Apercu Pro does everything else. Don't mix them within the same
role.

## Tokens over guessed values, but say when it's a guess

Every value in `tokens/` traces back to either a named Figma style/variable
(marked `figma` in each file) or a live-site observation (marked
`observedOnly`/`unconfirmed`) — never both silently merged. When building
with this system, keep using that distinction: a value read from Figma is
safe to treat as intentional; an `observedOnly` value might just be a
template/CMS default and is worth a second look before treating as a rule.

## Draft until verified against Figma

Only three components (`button`, `news-card`, `feature-card`) have been
individually inspected against their real Figma nodes. Everything else —
nav, forms, footer, the floating contact rail — is undocumented, not
"assumed similar." Check the source before building against it.
