# Phase 7 Testimonial Motion Refinement Design

## Scope

Refine motion in the existing five-video testimonial carousel without changing its content model, playback contract, navigation semantics, or native horizontal scrolling foundation. No testimonial metadata or carousel dependency will be added, and `lib/content.ts` remains unchanged.

## Motion ownership

GSAP is the sole owner of testimonial card transform and opacity animation. The outer `.testimonial-video-card` owns entrance and active-card emphasis. A nested `.testimonial-video-card__media` owns the optional fine-pointer depth response, keeping its transform independent from the outer card.

Motion-based card scaling and pan animation are removed from `components/testimonials.tsx`. Native pointer events retain threshold swipe navigation without animating the rail.

## Carousel behavior

Previous/Next and keyboard navigation continue to wrap through five cards and use native `scrollIntoView`. Manual horizontal scrolling updates the same `activeIndex` by selecting the card nearest the viewport center after scroll settling. Button navigation sets the intended active index immediately and the scroll observer converges on the same card.

## Visual treatment

- Entrance: cards begin visible in server output; after capable client initialization GSAP establishes a `y: 38`, `autoAlpha: 0` state and plays a once-only staggered reveal (`0.72s`, `0.09s`, `power3.out`) through ScrollTrigger.
- Active emphasis: active card animates to `scale: 1`, `opacity: 1`; inactive cards animate to `scale: 0.975`, `opacity: 0.84`.
- Depth: fine-pointer, hover-capable, non-reduced-motion devices use GSAP `quickTo` setters on the nested media layer, capped at `x/y: 4px` and `scale: 1.01`. It resets on pointer leave, blur, capability loss, and unmount.
- Carousel: native smooth scrolling and CSS snapping remain the movement system; GSAP refines only card visual state.

## Fallbacks and accessibility

Reduced-motion, coarse-pointer, touch, or unsupported capability states retain static cards at full opacity and scale with native scrolling. Video elements, accessible controls, focus styles, keyboard handling, explicit audible playback, one-video playback, wrapping, and contextual Play/Pause cursor modes remain intact.

## Testing

Focused tests cover the five-video/no-metadata contract, playback exclusivity, Play/Pause cursor modes, wrapping, keyboard navigation, active-index synchronization after manual scroll, GSAP active state, reduced-motion static fallback, depth gating/reset, and cleanup of ScrollTrigger, tweens, quick setters, timers, and listeners.
