# Process Number-Led Structural Removal

## Scope

Simplify only the Working Rhythm / Process section by removing the duplicate timeline indicator system. Preserve the approved heading, exact content, typography, four-column desktop layout, vertical mobile layout, stage-spacing variation, reduced-motion behavior, one scoped GSAP timeline, and one once-only ScrollTrigger.

## Structure

- Remove `.process-timeline__track`, `.process-stage__marker`, `.process-stage__point`, and `.process-stage__index` from the DOM.
- Rename `.process-timeline` to `.process-stages` and `.process-timeline__list` to `.process-stages__list`.
- Keep the semantic ordered list and four list items.
- Each stage contains only its decorative `aria-hidden` number and copy wrapper with title and description.

## Styling

- Remove `.process-timeline::before` and every timeline, track, marker, point, and index rule and responsive override.
- Remove timeline-style connecting borders and lines.
- Keep the four-column desktop grid and block-flow mobile list.
- Place each large decorative number in normal document flow immediately before the title/description group.
- Keep the restrained stage-spacing variation without transforms, reduce it at tablet size, and remove it on mobile.
- Preserve the cream, blue, black, Bricolage, and Manrope visual system.

## Motion

The existing Process GSAP timeline remains the sole animation owner and the existing ScrollTrigger remains once-only. The timeline iterates through the four `.process-stage` elements in DOM order. For each stage it appends:

1. that stage's decorative number reveal;
2. that stage's title rise;
3. that stage's description fade/rise;
4. then advances to the next stage.

No track or node query/animation remains. Reduced motion continues to return before GSAP initialization and all content remains statically visible.

## Regression coverage

- No timeline, track, marker, point, or index markup remains.
- No obsolete timeline CSS remains.
- The four unchanged stages remain semantic and accessible.
- One GSAP timeline and one once-only ScrollTrigger remain.
- Timeline calls follow number/title/description for each stage before the next stage.
- Reduced motion remains static and skips GSAP.

