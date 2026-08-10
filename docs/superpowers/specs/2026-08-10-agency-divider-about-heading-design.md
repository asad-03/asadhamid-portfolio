# Agency Divider and About Heading Refinement

## Scope

This pass changes only section-scoped CSS in `app/globals.css`.

## Agency

Remove the bottom border from `.agencies__intro`. Preserve the pillar top rules, the pillar-grid bottom rule, and the internal desktop column separator. Do not change Agency markup, content, layout, colors, or motion.

## About

Keep the existing desktop grid, portrait treatment, content, stats, badge, and motion ownership. Change only `.about__headline` sizing and measure:

- Desktop: `max-width: 18ch`, `font-size: clamp(2.8rem, 3.2vw, 3.75rem)`, `line-height: 0.99`, and `text-wrap: balance`.
- Tablet at `max-width: 820px`: `max-width: 18ch` and `font-size: clamp(2.5rem, 5.5vw, 3.25rem)`.
- Mobile at `max-width: 560px`: `max-width: none` and `font-size: clamp(2.2rem, 8vw, 3rem)`.

No manual line breaks are introduced.

## Verification

Add focused CSSOM regression coverage, confirm it fails against the old rules, then run lint, typecheck, the full test suite, and a production build.

## Self-Review

- No placeholders or ambiguous values remain.
- The changes are limited to the two approved visual refinements.
- Existing component and animation boundaries remain untouched.
