# Ahmad Anwer Portfolio — GSAP Interactive Redesign

## Codex Implementation Brief

Work inside the existing `ahmad-portfolio` Next.js repository. Transform the current one-page portfolio into a premium GSAP-led experience while preserving every existing piece of content, project, testimonial, image, video, URL, contact detail, SEO field, and accessible interaction.

Do not begin implementation immediately. First inspect the repository, run its current validation commands, and report the existing architecture plus the exact files you propose changing.

## Approved Direction

### Hero

Use a combined hero interaction:

- subtle pointer parallax while the hero is at rest
- layered motion between portrait, headline, badges, supporting copy, and decorative shapes
- a cinematic scroll transition from the hero into Selected Work
- readable text at every point
- no route transition or oversized loading sequence

### Projects

Use a hybrid layout:

1. Project 1 becomes a vertically pinned cinematic feature.
2. Projects 2–5 move through one horizontally animated pinned sequence driven by vertical scroll.
3. Project 6 becomes a full-width closing feature and then returns the page to normal flow.

Keep the current six projects, order, screenshots, names, descriptions, URLs, categories, and scope tags unchanged.

### Typography

Use a mixed system:

- refined line or word reveals for About, Services, Process, and Testimonials
- kinetic scroll-linked typography only in the hero, featured projects, and final CTA
- no excessive scrambling or unreadable effects
- animate transforms and opacity rather than font-size or layout values

### Cursor

Use a combined contextual cursor:

- small smooth default cursor
- `View Project` over project media
- `Drag` over the horizontal project sequence
- `Play` and `Pause` over testimonial videos
- `Message` over the WhatsApp CTA
- restrained magnetic pull on primary CTAs only
- disabled on touch devices and for reduced-motion users
- preserve native cursor behavior for inputs, selectable text, and precision controls

### Scrolling

Use an adaptive system:

- Lenis synchronized with GSAP ScrollTrigger on capable desktop devices
- native scrolling on mobile, touch devices, reduced-motion mode, and lower-powered devices
- no scroll hijacking
- no nested scrolling containers
- no blank pin spacers after sections release
- safe ScrollTrigger refresh after fonts and media settle

### Loader

Use a minimal AA identity loader:

- use the existing blue AA logo/favicon identity
- total duration approximately 0.8–1 second
- transition directly into the hero
- skip or heavily shorten on repeat visits in the same browser session
- skip for reduced-motion users
- no percentage counter

## Non-Negotiable Constraints

- Preserve all existing visible content exactly.
- Preserve all current project and testimonial data.
- Preserve WhatsApp, email, LinkedIn, and project destination URLs.
- Preserve semantic HTML, keyboard access, focus states, and heading hierarchy.
- Keep the current light visual identity and blue brand accent.
- Do not add Three.js, WebGL, canvas scenes, shaders, or other heavy rendering systems.
- Do not add overlapping animation libraries.
- Do not execute browser-only code during SSR.
- Prevent hydration mismatches.
- Clean up every GSAP context, ScrollTrigger, event listener, ticker callback, observer, and Lenis instance.
- Do not leave content permanently hidden when JavaScript fails.
- Maintain Vercel compatibility.
- Do not make unrelated design or architecture changes.

## Phase 0 — Audit Before Editing

Inspect and report:

1. Next.js version and App Router structure.
2. React and TypeScript versions.
3. Package manager and scripts.
4. Existing animation dependencies and implementation.
5. Current page and component hierarchy.
6. Current content/data source.
7. Project section implementation.
8. Testimonial carousel and video playback implementation.
9. Responsive breakpoints.
10. Existing accessibility and reduced-motion handling.
11. Test framework and coverage.
12. Baseline lint, typecheck, test, and production build status.

Run the scripts that actually exist in `package.json`. Likely commands include:

```bash
npm install
npm run lint
npm run typecheck
npm run test:run
npm run build
```

Do not invent missing scripts before inspecting the repository.

Before editing, provide:

- current architecture summary
- baseline validation results
- dependencies to add
- exact files to create or modify
- implementation risks

## Dependencies

Install only when not already present:

```bash
npm install gsap lenis
```

Use GSAP core and ScrollTrigger. Do not add paid-only GSAP plugins. Implement accessible text splitting locally or reuse an existing project utility.

## Recommended Architecture

Adapt this to the existing codebase rather than forcing a full rewrite:

```text
components/
  motion/
    MotionProvider.tsx
    SmoothScrollProvider.tsx
    PageLoader.tsx
    CustomCursor.tsx
    Magnetic.tsx
    RevealText.tsx
    KineticText.tsx
  sections/
    Hero.tsx
    Projects.tsx
    ProjectFeature.tsx
    ProjectHorizontalRail.tsx
    Testimonials.tsx
    FinalCTA.tsx
hooks/
  useMotionCapabilities.ts
  usePointerParallax.ts
  useCursorState.ts
lib/
  animation/
    gsap.ts
    constants.ts
```

Do not duplicate existing components merely to match these names. Split only where it improves responsibility boundaries.

## Phase 1 — Motion Foundation

Create a client-safe GSAP utility that registers ScrollTrigger once and centralizes shared timing values.

Suggested tokens:

```ts
export const motionEase = {
  smooth: "power3.out",
  cinematic: "power4.inOut",
  snap: "expo.out",
} as const;

export const motionDuration = {
  fast: 0.3,
  medium: 0.65,
  slow: 1,
} as const;
```

Create one capability layer with a shape similar to:

```ts
type MotionCapabilities = {
  reducedMotion: boolean;
  coarsePointer: boolean;
  hoverCapable: boolean;
  enableLenis: boolean;
  enableCustomCursor: boolean;
  enablePointerParallax: boolean;
};
```

Use:

- `prefers-reduced-motion: reduce`
- `(pointer: coarse)`
- `(hover: hover)`
- viewport width
- `navigator.hardwareConcurrency` only as a secondary hint

Avoid user-agent sniffing.

A reasonable smooth-scroll condition is:

```ts
const enableLenis =
  !reducedMotion &&
  !coarsePointer &&
  hoverCapable &&
  window.innerWidth >= 1024 &&
  (navigator.hardwareConcurrency ?? 8) >= 4;
```

## Phase 2 — Adaptive Lenis

Initialize Lenis only when `enableLenis` is true.

Use a GSAP ticker integration equivalent to:

```ts
lenis.on("scroll", ScrollTrigger.update);

const update = (time: number) => {
  lenis.raf(time * 1000);
};

gsap.ticker.add(update);
gsap.ticker.lagSmoothing(0);
```

Cleanup must remove the ticker callback, Lenis listeners, and Lenis instance.

Do not create a second RAF loop when GSAP ticker drives Lenis.

Verify wheel, trackpad, keyboard navigation, anchor links, browser history restoration, and touch fallback.

## Phase 3 — Minimal AA Loader

Behavior:

1. First visit during the current session shows the loader.
2. Animate the AA mark with a short scale, opacity, or mask reveal.
3. Reveal the hero within about 0.8–1 second.
4. Store a session key such as `ahmad-portfolio-intro-seen`.
5. Repeat visits skip or reduce the loader to roughly 150–250ms.
6. Reduced-motion mode bypasses the loader.
7. Do not trap focus.
8. Do not leave `overflow: hidden` on `html` or `body`.
9. Decorative content should be `aria-hidden="true"`.

Keep the animation restrained and brand-led.

## Phase 4 — Hero

### Pointer parallax

Enable only on capable desktop devices.

Suggested maximum movement:

```text
portrait: 12px
badges: 8px
decorative shapes: 6px
text: 3px
```

Use normalized pointer coordinates and `gsap.quickTo` or `quickSetter`. Do not update React state on every pointer event. Reset smoothly on pointer leave.

### Entrance

After the loader:

- reveal eyebrow or microcopy
- reveal headline line-by-line
- fade or slide supporting copy
- reveal CTA buttons
- reveal portrait with a clipped mask or subtle scale
- stagger platform badges

Use progressive enhancement. Do not make meaningful content opacity-zero before the client confirms motion is ready.

### Scroll transition

Create one controlled timeline that:

- compresses or scales the hero slightly
- shifts portrait depth
- moves decorative elements outward
- reduces nonessential badge prominence
- introduces Selected Work
- lets Project 1 rise naturally into view

Target roughly 70–110vh of controlled transition. Use a moderate scrub such as `0.6` rather than a fully rigid scrub.

## Phase 5 — Hybrid Project System

### Project 1: pinned vertical feature

Desktop sequence:

1. category/index appears
2. title reveals kinetically
3. media mask expands
4. image scales from about `1.08` to `1`
5. scope tags and CTA reveal
6. section releases cleanly into the horizontal rail

Keep a real semantic `<a>` link to the project.

### Projects 2–5: horizontal pinned rail

On capable desktop devices:

- pin one section
- move four panels horizontally while vertical scroll continues
- measure travel from actual content width
- do not hardcode translation distance
- use `invalidateOnRefresh: true`
- use `ResizeObserver` only where useful
- keep metadata readable throughout

Equivalent calculation:

```ts
const distance = rail.scrollWidth - viewport.clientWidth;

gsap.to(rail, {
  x: () => -distance,
  ease: "none",
  scrollTrigger: {
    trigger: section,
    start: "top top",
    end: () => `+=${distance}`,
    pin: true,
    scrub: 0.8,
    invalidateOnRefresh: true,
  },
});
```

Add restrained panel effects:

- media parallax inside the crop
- metadata reveal near viewport center
- `View Project` cursor over links/media
- `Drag` cursor over non-link rail areas

Do not require real drag interaction. Do not break vertical wheel or touch scrolling.

### Project 6: closing feature

Use a full-width vertical feature with:

- screenshot scale or mask reveal
- kinetic title reveal
- metadata entrance
- clear visit-project CTA
- clean release into the next page section

### Mobile and touch fallback

Render all six projects as a standard vertical sequence.

Requirements:

- no horizontal pinned rail
- no Lenis
- no custom cursor
- no horizontal overflow
- no scroll lock
- accessible tap targets
- simple reveal animations only

## Phase 6 — Typography Components

Create reusable wrappers instead of repeating timeline code.

### `RevealText`

Use for standard sections.

Support:

- line reveal
- word reveal
- configurable stagger
- optional delay
- run-once behavior
- semantic heading tag preservation
- accessible screen-reader output

Suggested defaults:

```ts
yPercent: 110
duration: 0.75
stagger: 0.07
ease: "power3.out"
```

### `KineticText`

Use only for:

- hero headline
- Project 1 heading
- Project 6 heading
- final WhatsApp CTA

Allow restrained line drift, scale, or tracking response. Do not animate font-size continuously. Do not use character scrambling.

Wait for `document.fonts.ready` before the final ScrollTrigger refresh where line measurements depend on loaded fonts.

## Phase 7 — Custom Cursor

Use a typed cursor mode:

```ts
type CursorMode =
  | "default"
  | "view"
  | "drag"
  | "play"
  | "pause"
  | "message"
  | "hidden";
```

Labels:

```ts
const cursorLabels = {
  default: "",
  view: "View Project",
  drag: "Drag",
  play: "Play",
  pause: "Pause",
  message: "Message",
  hidden: "",
} satisfies Record<CursorMode, string>;
```

Requirements:

- one fixed cursor layer
- `pointer-events: none`
- smooth GSAP-follow behavior
- compact default state
- expanded circular label state
- no remount between modes
- hide outside the viewport
- hide over native controls when appropriate
- preserve adequate contrast
- do not set `cursor: none` until the custom cursor is initialized and active

Prefer explicit component-level mode handlers over broad global DOM queries.

## Phase 8 — Magnetic CTAs

Apply only to major primary actions:

- hero primary CTA
- selected featured-project CTA where suitable
- final WhatsApp CTA

Maximum translation: approximately 6–10px.

Keep the clickable hit area stable; move an inner visual wrapper when necessary.

Reset on pointer leave, window blur, capability change, and unmount.

## Phase 9 — Testimonials and Remaining Sections

Preserve exactly five existing video testimonials and all current names, companies, quotes, durations, and media files.

Preserve:

- only one video playing at a time
- user-triggered sound
- keyboard control
- existing looped carousel behavior

Add:

- `Play` cursor when paused
- `Pause` cursor when playing
- refined card entrances
- subtle active-card emphasis
- optional mild media parallax

Do not autoplay with sound. Do not replace accessible native controls unless the current custom control system already provides complete keyboard and screen-reader support.

For About, Services, Process, and other sections, give each section one clear motion idea only: heading reveal, copy entrance, card stagger, or media mask. Avoid combining every effect everywhere.

## Phase 10 — Final CTA

Use kinetic headline treatment, restrained background expansion, and a prominent WhatsApp CTA.

Cursor state: `Message`.

Magnetic behavior: enabled only on capable desktop devices.

Keep all current contact information unchanged.

## Accessibility and Progressive Enhancement

Implement all of the following:

- respect `prefers-reduced-motion`
- preserve document order and heading hierarchy
- preserve visible focus indicators
- keep links as links and buttons as buttons
- no hover-only information
- no rapidly flashing or endless motion
- keyboard scrolling must work through pinned sections
- retain skip navigation if present
- test at 200% zoom
- ensure text does not clip at large text sizes

Reduced-motion mode must use:

- native scrolling
- no loader
- no Lenis
- no pointer parallax
- no custom cursor
- no pinned cinematic sequences
- standard vertical project flow
- immediate content visibility

When JavaScript fails, all content and links must remain visible and usable.

## Performance

- no continuous React state updates for pointer or scroll positions
- no unnecessary rerenders during animation
- use transform and opacity whenever possible
- do not apply `will-change` globally
- preserve responsive image `sizes`
- prioritize only above-the-fold media
- lazy-load suitable below-the-fold project images
- do not eagerly preload five full testimonial videos
- prevent layout shift from wrappers
- use `gsap.context()` per component scope
- use `ScrollTrigger.matchMedia()` or equivalent capability branching
- refresh ScrollTrigger only at meaningful layout milestones
- use `ResizeObserver` selectively

## Testing

Use the existing framework. Add focused behavior tests rather than testing GSAP internals.

Minimum coverage:

### Capability detection

- reduced motion disables Lenis and cursor
- coarse pointer disables cursor and parallax
- capable desktop enables Lenis
- lower-powered fallback disables Lenis when applicable

### Loader

- first session renders loader
- session flag skips repeat loader
- reduced motion skips loader
- completion reveals the page

### Cursor

- project interaction sets `view`
- rail interaction sets `drag`
- video state switches between `play` and `pause`
- WhatsApp CTA sets `message`
- pointer leave resets to `default`

### Projects

- desktop-capable mode initializes cinematic layout
- mobile and reduced-motion modes use vertical flow
- all six projects remain present
- all project URLs remain correct

### Testimonials

- only one video plays at a time
- starting another pauses the previous video
- keyboard behavior remains valid

Do not rely on exact GSAP-generated transform strings unless unavoidable.

## Verification

Run all existing validation scripts, including the repository equivalents of:

```bash
npm run lint
npm run typecheck
npm run test:run
npm run build
```

Manually verify:

### Desktop

- loader runs once
- hero parallax remains subtle
- hero transition is smooth
- Project 1 pins and releases correctly
- Projects 2–5 move horizontally without clipping
- Project 6 returns to normal flow
- cursor labels switch correctly
- magnetic movement is restrained
- videos preserve one-at-a-time playback
- browser resize does not break pinning
- reloading at a mid-page scroll position does not corrupt layout

### Mobile

- native scrolling only
- no horizontal project pinning
- no custom cursor
- no Lenis
- six projects stack correctly
- videos remain usable
- no horizontal overflow

### Reduced motion

- loader skipped
- native scrolling
- no pinning
- no parallax
- no custom cursor
- all content immediately visible

### Production

- build passes
- no hydration warnings
- no runtime errors
- no duplicate ScrollTrigger registration warnings
- no missing assets
- deployment remains compatible with Vercel

## Recommended Commit Sequence

Use small reviewable commits:

1. `chore: audit portfolio motion architecture`
2. `feat: add GSAP capability foundation`
3. `feat: add adaptive Lenis scrolling`
4. `feat: add minimal AA loader`
5. `feat: animate hero entrance and parallax`
6. `feat: add cinematic hero transition`
7. `feat: add pinned featured project`
8. `feat: add horizontal project rail`
9. `feat: add closing project feature`
10. `feat: add reusable typography motion`
11. `feat: add contextual custom cursor`
12. `feat: add magnetic primary actions`
13. `feat: enhance testimonial interactions`
14. `feat: add remaining section choreography`
15. `fix: complete mobile and reduced-motion fallbacks`
16. `test: cover motion capability behavior`
17. `perf: optimize animation lifecycle`
18. `chore: verify production build`

Do not combine everything into one giant commit.

## Codex Working Rules

1. Audit before editing.
2. Report proposed file changes before implementation.
3. Preserve all current content and destination links.
4. Implement phase-by-phase.
5. Run relevant checks after each major phase.
6. Report changed files after each phase.
7. Fix unrelated existing issues only when they directly block this work.
8. Never replace accessible elements with decorative divs.
9. Do not claim completion until validation passes.
10. Clearly report any incomplete requirement and its blocker.

## Required Final Report

At completion, provide:

- implementation summary
- exact files created and changed
- dependencies added
- lint results
- typecheck results
- test results
- production build results
- desktop testing notes
- mobile testing notes
- reduced-motion testing notes
- remaining risks or limitations

## First Message to Codex

Paste this after attaching the plan:

> Read this implementation plan fully, then audit the existing repository before editing. Report the current architecture, animation setup, project and testimonial component locations, package scripts, baseline validation results, and the exact files you propose changing. Do not implement anything until the audit and file plan are complete. Preserve every existing piece of portfolio content and every current destination URL.
