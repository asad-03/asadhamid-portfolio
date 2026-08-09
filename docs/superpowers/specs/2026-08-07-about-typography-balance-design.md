# About Typography Balance Refinement

## Scope

Refine only the About statement typography and its spacing to the following paragraph. Preserve the About component structure, wording, portrait, stats, colors, Bricolage/Manrope fonts, RevealText markup, and GSAP ownership.

## Responsive typography

- Desktop: use approximately `clamp(3rem, 3.4vw, 3.75rem)`, `line-height: 0.99`, and a measure around `11ch` so the statement reads in roughly four to five balanced lines within the existing content column.
- Tablet (`<=820px`): step down to approximately `clamp(2.6rem, 5.5vw, 3.5rem)` with a measure around `12ch`.
- Mobile (`<=560px`): use approximately `clamp(2.25rem, 9vw, 3rem)`, `line-height: 1.02`, and a measure around `14ch`.
- Reduce `.about__body` top spacing from its current `2rem–3.5rem` range to approximately `1.5rem–2.25rem` so the paragraph enters the viewport sooner.

## Constraints

- CSS-only production change in `app/globals.css`.
- No layout-grid, portrait, stats, copy, markup, color, typography-family, or animation changes.
- Existing tablet and mobile structural behavior remains unchanged.

## Verification

Add focused CSS contract coverage for desktop, tablet, mobile, and paragraph spacing. Run the focused test, lint, typecheck, full test suite, and production build before stopping for manual visual review.

