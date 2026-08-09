# Phase 8 Final Motion Integration Design

## Ownership

GSAP owns page, section, scroll, marquee, and pointer animation. Motion remains installed and is used only by `components/site-header.tsx` for isolated mobile-menu presence, exit, and link staggering. No element is controlled by both systems.

## Section choreography

`Reveal` becomes a GSAP-backed enhancement wrapper that leaves server-rendered content visible and delegates grouped animation to one scoped trigger per section. Services cards rise 30px with stagger. Process steps rise 26px while their existing structural borders reveal progressively. About masks its image and lightly offsets body/stats. Contact animates only topline, actions, and footer; KineticText and Magnetic retain their existing ownership.

## Marquee and project media

Each marquee uses one linear GSAP loop, preserving items, speed, direction, and layout. Reduced motion renders one static item set. Ordinary project media removes its obsolete Motion viewport animation; opening and closing cinematic media remain under their existing project GSAP hooks.

## Refresh coordination

A page-level layout readiness coordinator performs one final ScrollTrigger refresh after fonts and window load/layout readiness settle. Section choreography creates triggers but does not add font/load refresh loops. Existing project refresh calls remain where measurements or pin distances require local invalidation; redundant typography/testimonial readiness refreshes are removed only when the coordinator covers them safely.

## Fallbacks and lifecycle

Reduced motion keeps all content static and visible, disables enhanced marquee motion and section choreography, and preserves the already-approved loader, Lenis, cursor, magnetic, project, testimonial, and typography fallbacks. Coarse/touch environments retain native document and testimonial scrolling. Every GSAP context, trigger, tween, observer, listener, timer, and ticker subscription must have a symmetric cleanup path and survive React development remounts without duplication.

## Integration verification

Tests cover project/testimonial counts and order, contact destinations, semantic controls, reduced-motion visibility, one trigger per choreographed section, marquee loop/static fallback, project-media ownership, intentional single Motion import, refresh coordinator deduplication, and cleanup. The final audit includes horizontal overflow risk, media loading, image priority, `will-change`, per-frame React state, and the full loader-to-footer sequence.
