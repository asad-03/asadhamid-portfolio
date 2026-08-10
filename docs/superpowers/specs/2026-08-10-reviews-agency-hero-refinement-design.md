# Reviews, Agency, and Hero Refinement Design

## Goal

Restore the approved five-review carousel, turn the Agency section into a full-burgundy premium editorial stage, and tighten only the Hero headline-to-intro spacing.

## Testimonials

The existing five prepared testimonial names and quotes are now approved for public display and return to `siteContent.testimonials` unchanged. `Testimonials` renders the existing `TestimonialCarousel` directly from the centralized records. The carousel retains manual-only Swiper ownership: one card on mobile, two from 768px, three from 1101px, drag/swipe, keyboard input, arrows, clickable pagination, no autoplay, and no video content. Reduced motion sets transition speed to zero without removing navigation.

## Agency section

The section keeps its current semantic structure and content model but becomes a full-burgundy editorial stage with cream typography. A large low-contrast `AGENCY PARTNER` background word is decorative and hidden from assistive technology. The intro remains split between the heading and supporting copy. Four substantial ruled pillar blocks form a staggered two-by-two editorial composition on wide screens and a single ruled sequence on smaller screens. The blocks use square geometry, borders, offsets, and restrained tonal surfaces rather than rounded cards, icons, or template panels.

`useAgencyMotion` remains the sole owner. One paused timeline sequences the eyebrow, heading and intro, decorative background/rule layer, then each pillar's number and copy in order. One once-only ScrollTrigger plays the timeline. Reduced motion returns before GSAP loads, leaving all content and decoration statically visible.

## Hero spacing

Hero content, actions, portrait, and motion remain unchanged. Only the vertical margin connecting the headline to `.hero__intro` is reduced at desktop and responsive breakpoints. CTA-internal spacing stays unchanged.

## Testing and validation

Focused tests first assert the restored five approved records, rendered review cards, preserved manual Swiper contract, burgundy Agency styling/decoration, exact one-owner animation sequence, reduced-motion fallback, and tighter Hero intro spacing. After observing expected failures, implementation makes them green, followed by lint, TypeScript, the full Vitest suite, and a production build.

## Constraints

- Do not change project architecture, images, copy, or motion.
- Do not alter Hero copy or CTA spacing.
- Do not add icons, rounded panels, autoplay, video reviews, or a second Agency animation owner.
- Do not commit, push, deploy, create worktrees, or modify Git/remotes.

