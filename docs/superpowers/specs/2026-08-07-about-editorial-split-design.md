# About Editorial Split Design

## Scope

Rebuild only the About section layout, hierarchy, stats presentation, and About-specific GSAP choreography. Preserve the blue background, portrait asset and cutout treatment, body paragraph, stat values and labels, Bricolage Grotesque and Manrope, global motion architecture, marquee, and all other sections.

## Content hierarchy

- Eyebrow: `About me`
- Semantic `h2`: `The best development work feels invisible.`
- Supporting statement: `The site is fast, the team can manage it, and the customer always knows what to do next.`
- Existing `siteContent.about.body` remains unchanged below the supporting statement.
- Existing `siteContent.stats` values and labels remain unchanged.

The About content model will expose `headline`, `supporting`, and `body` so the hierarchy is explicit rather than inferred by punctuation at render time.

## Structure

Desktop uses a compact two-column stage. The left column contains eyebrow, headline, supporting statement, and body copy. The right column contains the existing portrait frame, cutout portrait, and collaboration badge. The stats sit in normal flow below the two-column stage as one four-column editorial row.

The main headline uses Bricolage at approximately `clamp(3rem, 4vw, 4.5rem)`, `0.95` line-height, and a `10ch` measure. The supporting statement uses a clearly smaller Bricolage treatment at approximately `clamp(1.5rem, 2vw, 2.25rem)`, `1.1` line-height, and a `20ch` measure. The body stays Manrope with a moderate measure.

The portrait is not enlarged. Its stage becomes shorter and aligns with the text hierarchy. The lime collaboration badge remains attached to the portrait but becomes smaller and less dominant.

## Stats

Remove the dark, rounded, blurred stat cards and alternating offsets. Render the existing four stats as a clean row with large white display values, small uppercase Manrope labels, and thin low-contrast vertical separators. Tablet and mobile use a clean two-column arrangement, with separators adapted to that grid and no card surfaces.

## Motion ownership

Remove `RevealText` from About so `useSectionChoreography(rootRef, "about")` is the sole About animation owner. One paused GSAP timeline and one once-only ScrollTrigger sequence:

1. eyebrow
2. main headline
3. supporting statement
4. portrait frame and portrait
5. body copy
6. stat stagger

The decorative backdrop may retain its existing restrained reveal within the same timeline. No pinning or heavy parallax. Reduced motion returns before GSAP loads, leaving all DOM content statically visible.

## Responsive behavior

- Desktop: balanced text/portrait columns with the four-stat row below.
- Tablet: smaller column gap and portrait stage, headline/support scale down, stats use two columns.
- Mobile: eyebrow, headline, supporting statement, portrait, body, then two-column stats in native flow. No clipping, overflow, dark cards, or oversized type.

## Cleanup and accessibility

Delete obsolete long-statement, absolute-stat, card, rounded-surface, blur, alternating-offset, and old minimum-height rules. Keep exactly one semantic `h2`; supporting and body copy remain paragraphs; portrait alt text remains; decorative backdrop and frame remain hidden from assistive technology where already appropriate. No meaningful content depends on animation.

## Verification

Focused tests prove the explicit headline/supporting hierarchy, preserved body and stats, editorial stat row without card treatment, responsive CSS contracts, one About timeline/ScrollTrigger owner, ordered choreography, reduced-motion static fallback, and cleanup. Then run lint, typecheck, the complete test suite, and production build.
