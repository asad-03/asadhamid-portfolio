# Process Timeline and Loader Refresh Design

## Scope

This change affects only the Working Rhythm Process section and the existing AA page loader. Hero, Projects, Services, Testimonials, About, Header, final CTA, and `lib/content.ts` remain unchanged. The implementation removes obsolete Process-only structure, CSS, and animation calls without touching shared styles.

## Process Structure

`Process` remains a semantic section with one eyebrow, one `h2`, and an ordered list of the four existing stages sourced unchanged from `siteContent.process`. The heading renders two explicit lines. The words `team.` and `build.` are separate blue accent spans, while the accessible heading text and reading order remain natural.

The timeline is one `<ol>` containing:

- one decorative connecting track hidden from assistive technology;
- four semantic `<li>` stages;
- one small visible blue index per stage;
- one large low-contrast decorative number per stage, marked `aria-hidden`;
- one `h3` title and one paragraph using the existing content.

Process no longer uses `RevealText` or per-step `Reveal` wrappers. It therefore has one animation owner and no card, icon, rounded-container, or dashboard treatment.

## Responsive Visual System

The section uses the existing warm paper palette, blue accent, Bricolage display role, Manrope body role, thin rules, and generous spacing.

Above 1100px, the timeline is a wide four-column horizontal composition. One thin line spans the section, with each stage aligned to a division point. Decorative numbers sit behind or above stage copy at low contrast.

At 1100px and below, the four-column timeline remains horizontal with tighter gaps, smaller decorative numbers, and reduced headline scale. It does not introduce horizontal scrolling.

At 560px and below, the ordered list becomes a vertical native-flow timeline. The connecting line runs vertically, each stage uses readable type and spacing, and decorative numbers remain subordinate. There is no clipping, horizontal overflow, absolute-positioned copy, or card UI.

## Process Motion Ownership

The existing `useSectionChoreography(rootRef, "process")` branch remains the sole Process animation owner but is replaced completely. It creates one paused GSAP timeline inside one scoped context and attaches that timeline to one once-only ScrollTrigger.

The sequence is:

1. eyebrow and headline lines enter with restrained opacity and vertical movement;
2. the connecting line draws from its origin;
3. stages activate in order;
4. each decorative number resolves with slight motion;
5. each title rises subtly;
6. each description follows with a short fade/rise.

The hook selects horizontal `scaleX` line drawing above 560px and vertical `scaleY` line drawing at 560px and below. Coarse-pointer motion uses smaller offsets. The section is never pinned. Reduced motion returns before GSAP loads, so server-rendered content remains fully visible and in normal flow. Cleanup kills the single trigger and timeline and reverts the GSAP context, including React development remounts.

## Loader Lifecycle

The loader keeps its current markup, imagery, GSAP timeline, timing, fallback timeout, scroll lock, cleanup, and `ahmad:hero-ready` handoff.

Session persistence is removed entirely:

- delete `INTRO_SESSION_KEY`;
- delete `sessionStorage.getItem` and `sessionStorage.setItem` calls;
- delete the `introSeen` branch;
- remove the completion parameter that previously stored the session flag.

After hydration and motion capability readiness, every non-reduced-motion `PageLoader` document mount schedules the loader exactly once. A browser refresh or direct load creates a new document and therefore shows it again. Same-document hash navigation does not remount `PageLoader`, so it cannot restart the loader. Reduced-motion users bypass animation and receive the hero-ready signal immediately.

The initial server and first client render remain empty and deterministic; the loader becomes visible only after the existing hydration microtask. Async GSAP initialization retains its cancellation guard so React development effect remounts cannot create duplicate active timelines.

## Accessibility

The Process heading hierarchy remains `h2` followed by stage `h3` headings. Stage copy remains real DOM text in an ordered list. Decorative numbers and the connecting line are hidden from assistive technology. Animation never conveys unique information, and reduced-motion users receive all content immediately. The loader remains decorative, `aria-hidden`, non-focusable, and does not alter focus behavior.

## Testing and Verification

Tests first prove the old implementation lacks the new ordered timeline structure, consolidated animation targets, and per-document loader behavior. After observing those failures, implementation makes them pass.

Focused tests cover unchanged stage content, desktop timeline semantics, no Reveal ownership, one Process timeline and one ScrollTrigger, line/title/description sequencing, reduced-motion static behavior, cleanup, absence of sessionStorage gating, loader display even when the old key exists, reduced-motion bypass, hydration stability, and hero-ready handoff.

Final verification runs lint, typecheck, the complete test suite, and the production build. Manual review remains responsible for visual rhythm and browser-specific animation feel at desktop, 1100px, and 560px breakpoints.
