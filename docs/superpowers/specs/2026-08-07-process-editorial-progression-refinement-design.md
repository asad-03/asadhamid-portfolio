# Process Editorial Progression Refinement

## Scope

Refine only the existing Working Rhythm / Process visual composition and its existing GSAP sequence. Preserve the current markup, content, semantic structure, responsive modes, reduced-motion bypass, one timeline, and one ScrollTrigger. Do not modify adjacent sections.

## Visual composition

- Keep the cream background, Bricolage heading typography, Manrope body typography, no-card structure, and blue accent system.
- Render the neutral timeline base through `.process-timeline::before`.
- Keep `.process-timeline__track` as the animated electric-blue progress rule.
- Position each filled blue `.process-stage__point` precisely on the rule.
- Bring each decorative number into the marker/title composition, increase its ink contrast slightly, and keep it behind readable content.
- Tighten the distance between marker, title, and description.
- Create an editorial rhythm by lowering stages 02 and 04 through margins/padding only. Reduce that offset at `max-width: 1100px`; remove it at `max-width: 560px`.
- Process-specific accents may use only `var(--blue)` and existing neutral paper/ink/line values. No teal, lime, or green.

## Motion

The existing Process timeline remains the sole owner. Its sequence is:

1. eyebrow/headline resolves;
2. blue progress rule draws over the already-visible neutral rule;
3. the four `.process-stage__point` nodes activate sequentially;
4. decorative numbers resolve with restrained vertical movement;
5. titles rise;
6. descriptions follow.

The existing once-only ScrollTrigger remains unchanged. No pinning and no second trigger are introduced. Reduced motion continues to return before GSAP initialization.

## Responsive behavior

- Desktop: horizontal progression with stages 02 and 04 slightly lower.
- Tablet (`<=1100px`): horizontal progression remains, with smaller alternating offsets and tighter sizing.
- Mobile (`<=560px`): vertical native-flow timeline, no alternating offsets, one vertical neutral base and one vertical animated blue rule.

## Regression coverage

- CSS contains a neutral `.process-timeline::before` base and a blue animated track.
- Nodes are filled blue and Process styling introduces no green/teal/lime accent.
- The existing Process timeline targets `.process-stage__point` sequentially while retaining one timeline and one ScrollTrigger.

