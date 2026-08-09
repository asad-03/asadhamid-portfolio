# Phase 9 About and Typography Design

## Scope

Phase 9 changes only the global font roles and the About section composition. Existing content, project behavior, testimonials, loader, cursor, magnetic CTAs, header behavior, final CTA, and responsive motion capability rules remain unchanged. `lib/content.ts` remains the content source and is not modified.

## Typography

Next.js `next/font/google` loads Bricolage Grotesque and Manrope through CSS variables on the root body. Bricolage Grotesque is the display face for hero and section headings, project titles, the final CTA, large statistics, and About's decorative word. Manrope is the default face for paragraphs, labels, navigation, buttons, metadata, tags, controls, and contact details.

Existing fluid type tokens remain in place so the font change does not replace approved responsive sizing. Display weights use Bricolage Grotesque ExtraBold where hierarchy calls for emphasis; body copy remains comfortably weighted and width-constrained.

## About Composition

The About section becomes a layered editorial composition:

- A low-contrast `ABOUT` word sits behind the primary layers and is hidden from assistive technology.
- The left content column retains the `About me` eyebrow, approved statement, and approved supporting copy.
- The right visual stage contains a clipped tonal frame plus the existing transparent Ahmad portrait as a separate breakout layer.
- The collaboration note becomes a small editorial badge within the visual stage.
- Existing statistics render as asymmetric, individually positioned modules rather than a flat grid.
- The technology marquee remains below the composition unchanged.

The DOM order stays logical: content, visual, statistics, marquee. Layout positioning creates the cinematic desktop composition without changing reading order.

## Motion

One About-scoped GSAP timeline and one ScrollTrigger own the section motion:

- statement support layers enter with restrained vertical offsets;
- the visual frame reveals through a clip path;
- the portrait rises independently from the frame;
- the decorative word shifts slightly;
- stat modules enter with a light stagger.

The About implementation replaces the previous About choreography targets rather than stacking another animation system. It is not pinned. Reduced motion receives the complete static composition. Coarse/touch layouts remove complex overlap and receive the simpler entrance behavior already provided by capability gating.

## Responsive and Accessibility

Desktop uses the full layered two-column composition. Tablet reduces breakout distance and overlap. Mobile becomes a single-column composition with a bounded portrait stage, stacked stats, no horizontal overflow, and readable text widths.

The section retains a semantic heading, one accessible RevealText label, descriptive portrait alt text, visible content before JavaScript, and decorative text marked `aria-hidden`.

## Verification

Tests protect font variables and roles, About structure and content, portrait breakout layers, preserved stats, reduced-motion visibility, semantic heading structure, and GSAP cleanup. Full lint, typecheck, tests, and production build complete the phase.
