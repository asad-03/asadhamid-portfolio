# Text Review Swiper Carousel Design

## Scope

Replace only the current testimonial video carousel with a text-review carousel. Preserve the surrounding page composition, section placement, heading system, custom cursor architecture, and unrelated motion behavior.

## Content model

`lib/content.ts` exports a `TestimonialReview` type containing only `id`, `quote`, and `client`. The five records use the deliberately non-final placeholder copy approved by the user. The literal placeholder strings are not duplicated in components, tests, or documentation.

No fake identity, company, role, praise, rating, claim, avatar, media URL, poster, or duration is introduced. All placeholder content remains isolated in `lib/content.ts` so it is easy to replace.

## Carousel ownership and behavior

Swiper React owns all horizontal movement. The component enables Navigation, Pagination, Keyboard, and A11y modules, with autoplay omitted/disabled, touch movement enabled, and clickable pagination. It uses one slide per view by default, two from the tablet breakpoint, and exactly three from the desktop breakpoint. Slides use integer widths only, so no partial-card peek is designed into any breakpoint.

The existing previous and next controls remain real labeled buttons and are connected to Swiper. Pagination is clickable and accessible. Mouse dragging, native touch swiping, and viewport-scoped keyboard navigation remain enabled. The carousel does not loop or autoplay.

## Visual design

The section stays on the warm paper background. Each review is an editorial text panel with a fine burgundy/ink rule, generous vertical spacing, Bricolage Grotesque quote treatment, and Manrope client attribution. Cards avoid media framing, gradients, glass effects, ratings, avatars, generic quote icons, and excessive rounding. Controls use the existing ink, cream, burgundy, line, gutter, and container tokens.

## Cursor and motion

The Swiper interaction surface uses the existing `data-cursor-mode="drag"` state. Testimonial-specific Play/Pause state, cursor attributes, cursor refresh events, and video controls are removed. Generic Play/Pause cursor modes remain available because changing the shared cursor vocabulary would risk unrelated consumers.

GSAP owns only the optional one-time card entrance: a small vertical reveal and opacity stagger triggered when the section enters view. It never animates the Swiper wrapper or slide translation, never tracks the active slide, and contains no pointer-depth behavior. Reduced-motion users receive static visible cards without entrance transforms while Swiper interaction remains available. The hook cleans up its ScrollTrigger, tween, context, and affected inline state on unmount or load failure.

## Accessibility and validation

Quotes render as `blockquote` DOM text and client names render as readable attribution text. The carousel is a labeled region; navigation uses semantic labeled buttons; Swiper supplies pagination and slide accessibility semantics; keyboard navigation is enabled; no content depends on hover or the custom cursor.

Focused tests cover the three-field data model, placeholder isolation, DOM text rendering, absence of videos and playback logic, responsive 3/2/1 configuration, disabled autoplay, enabled arrows/pagination/drag/keyboard behavior, retained Drag cursor state, reduced-motion behavior, and entrance cleanup. Final validation runs lint, TypeScript, all tests, and the production build.
