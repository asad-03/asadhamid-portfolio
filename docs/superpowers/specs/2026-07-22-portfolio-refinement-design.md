# Ahmad Anwer Portfolio Refinement Design

**Status:** Approved with platform and link-contract corrections

**Date:** 2026-07-22

## Objective

Refine the existing single-page Ahmad Anwer portfolio without rebuilding it. The work has two priorities: establish a controlled responsive typography system across the site and replace the repetitive alternating project panels with the approved Option A “Editorial Feature + Pairs” selected-work experience.

The warm off-white background, electric blue and lime accents, near-black typography, dark services section, blue about section, portrait-led hero, UGC video testimonials, custom cursor, motion personality, single-page structure, and WhatsApp conversion flow remain unchanged.

## Scope boundaries

- Keep the existing color values unchanged.
- Keep the hero’s structure, portrait integration, word animation, highlighted blue line, and CTAs.
- Keep all six existing projects and render them from `lib/content.ts`.
- Keep the video-testimonial format and existing testimonial content.
- Keep WhatsApp as the primary conversion action.
- Do not introduce dark mode, glassmorphism, bento layouts, masonry, neon borders, heavy shadows, excessive gradients, excessive radii, or generic SaaS cards.
- Do not add dependencies or perform unrelated refactoring.
- Do not invent or strengthen metrics, outcomes, testimonials, client details, years, statistics, or performance claims.

## Existing architecture assessment

The current component-per-section architecture is safe to reuse. `app/page.tsx` composes focused section components; `lib/content.ts` owns typed content; `app/globals.css` owns the design system and responsive styling; Motion client components are already isolated around interactive or animated behavior.

The refinement will split only the oversized project component because the new featured and standard compositions have distinct responsibilities. Other section components remain structurally intact and receive targeted typography, spacing, and accessibility improvements.

## File map

### Files to modify

- `app/globals.css`
  - Add semantic responsive typography tokens.
  - Map existing headings, body copy, card titles, labels, and metadata to the shared scale.
  - Replace the old alternating-project styles with the Option A project grid.
  - Refine hero collision behavior and section spacing.
  - Refine services, process, testimonials, about, and final CTA sizing and responsive behavior.
  - Preserve the existing palette, focus styling, breakpoints, and reduced-motion rules.
- `components/hero.tsx`
  - Preserve markup and animation structure.
  - Add only class hooks or small accessibility adjustments required for readable width and collision-safe layout.
- `components/projects.tsx`
  - Reduce this file to the selected-work section shell, introduction, data mapping, and grid orchestration.
- `components/services.tsx`
  - Remove an awkward forced heading break only if needed and preserve the service-row architecture.
- `components/process.tsx`
  - Refine heading line wrapping while preserving all four existing stages.
- `components/testimonials.tsx`
  - Improve play-state synchronization, keyboard-visible behavior, labels, mobile snapping, and touch-safe motion without changing testimonial content.
- `components/about.tsx`
  - Reorder the existing statement, biography, portrait, and statistics into a balanced editorial layout without changing verified values.
- `components/contact.tsx`
  - Add a concise supporting sentence or availability note using existing content and reduce CTA scale while preserving WhatsApp dominance.
- `lib/content.ts`
  - Refine the `Project` interface for optional verified results and typed internal or external links.
  - Neutralize unsupported outcome-style copy by converting it to factual scope content or omitting it.
  - Keep all editable project and business content centralized.
- `tests/content.test.ts`
  - Extend the six-project data contract to cover supported platforms, required images, unique IDs, nonempty factual scopes, and optional results.
- `README.md`
  - Add a production content-audit section with exact replacement and confirmation items.

### Files to create

- `components/projects/project-media.tsx`
  - Render the stable-aspect-ratio screenshot browser frame with `MediaFallback`/`next/image`, descriptive alt text, correct `sizes`, and visual framing.
- `components/projects/project-meta.tsx`
  - Render project number, platform badge, year when supplied, title, factual summary, scope list, optional verified result, and project-link treatment.
- `components/projects/featured-project.tsx`
  - Render the opening or closing full-width project composition using an explicit `position: "opening" | "closing"` prop.
- `components/projects/project-card.tsx`
  - Render the paired standard editorial card for projects 2–5.
- `tests/projects.test.tsx`
  - Verify six data-driven projects, featured/standard composition counts, optional-result omission, semantic headings, accessible images, and link/static behavior.

No new generic UI abstraction is required. Platform badges and arrows remain private to the project components unless implementation reveals repeated use outside the section.

## Component responsibilities

### `Projects`

- Render `<section id="work">` and its controlled introduction.
- Use one section kicker, one `h2`, one short paragraph, and an optional project-enquiry link using the existing WhatsApp URL.
- Read `siteContent.projects` once and assign:
  - index 0 to the opening `FeaturedProject`;
  - indexes 1–4 to two paired `ProjectCard` rows;
  - index 5 to the closing `FeaturedProject`.
- Preserve source order and logical keyboard order.

### `FeaturedProject`

- Consume one `Project`, its zero-based index, and `position`.
- Opening composition: wide screenshot with an adjacent editorial information column.
- Closing composition: wide screenshot above or beside a compact horizontal information band, visually distinct from the opener.
- Remain clearly subordinate to the page hero.

### `ProjectCard`

- Consume one `Project` and index.
- Place the screenshot first, followed by metadata and content.
- Use consistent card proportions within paired rows.
- Expose all essential content without hover.

### `ProjectMedia`

- Reserve layout using a fixed aspect ratio.
- Render an intentional browser-frame treatment with minimal radius and thin border.
- Use top-aligned `object-fit: cover` only when the screenshot aspect ratio requires it; avoid aggressive cropping.
- Accept a `sizes` value appropriate to featured or paired placement.
- Lazy-load every project image; no project image receives `priority` because the section is below the hero.
- Retain the existing fallback contract so a real screenshot is replaceable through data alone.

### `ProjectMeta`

- Render factual content only.
- Render the year only when provided.
- Render an optional verified result only when `result` exists.
- Render an anchor only when `href` exists. Internal links retain same-tab navigation; external links use a new tab and safe rel attributes. Projects without an `href` render a non-interactive “Project link to be supplied” status without cursor affordance.
- Use a keyboard-visible focus state equal in prominence to hover.

## Project data interface

The revised interface will be:

```ts
export type ProjectPlatform =
  | "Shopify"
  | "WordPress"
  | "WooCommerce"
  | "Agency Support";

export type ProjectLinkType = "internal" | "external";

export type ProjectResult = {
  label: string;
  value: string;
};

export type Project = {
  id: string;
  title: string;
  platform: ProjectPlatform;
  year?: string;
  scope: readonly string[];
  summary: string;
  image: string;
  href?: string;
  linkType?: ProjectLinkType;
  accent: string;
  result?: ProjectResult;
};
```

`result` is optional and has no reserved layout when absent. The current records will omit `result` unless an already-present, clearly verified result can be identified. The current `outcome` field will be removed because several values read as unsupported business-result claims. Factual implementation details belong in `scope` and `summary`.

`linkType` is required whenever `href` is present and omitted when `href` is absent. This explicit contract avoids classifying relative case-study routes as external URLs. `"internal"` links use `Link` from `next/link` for same-tab App Router navigation without `target` or external `rel` attributes. `"external"` links use a standard anchor with `target="_blank"` and `rel="noopener noreferrer"`. Tests enforce valid href/link-type pairings.

The `accent` field remains a supporting media-frame color and never replaces the screenshot with a plain colored rectangle.

## Typography system

The exact unchanged display and body font stacks remain `--display` and `--sans`. Add these semantic tokens to `:root`:

```css
:root {
  --font-hero: clamp(2.75rem, 6.15vw, 5.75rem);
  --font-section-xl: clamp(2.25rem, 4.15vw, 4rem);
  --font-section-lg: clamp(2rem, 3.25vw, 3.25rem);
  --font-section-md: clamp(1.75rem, 2.5vw, 2.5rem);
  --font-project-featured: clamp(2rem, 3vw, 3rem);
  --font-project-title: clamp(1.65rem, 2.15vw, 2.25rem);
  --font-card-title: clamp(1.4rem, 1.75vw, 1.9rem);
  --font-body-lg: clamp(1rem, 1.15vw, 1.2rem);
  --font-body: clamp(0.95rem, 0.9vw, 1.05rem);
  --font-small: clamp(0.78rem, 0.75vw, 0.9rem);
}
```

Final adjustments may move within the requested ranges after rendering against the existing Arial Black display stack, but tokens may not be replaced with unrelated section-local sizes.

### Token mappings

- Hero `h1`: `--font-hero`, line-height `0.92–0.98`, maximum 5.75rem/92px.
- Major selected-work, services, testimonials headings: `--font-section-xl`.
- Process and final CTA headings: `--font-section-lg`.
- About statement: `--font-section-md` or `--font-section-lg` depending on rendered line count, capped at 52px.
- Featured project titles: `--font-project-featured`.
- Paired project titles: `--font-project-title`.
- Service and process titles: `--font-card-title` or `--font-project-title` according to hierarchy.
- Introductory paragraphs and prominent biography: `--font-body-lg`.
- Standard summaries and descriptions: `--font-body`.
- Kicker, badge, year, project number, scope labels, and metadata: `--font-small`.

All display headings retain strong negative tracking, reduced from the current extreme values where needed for readability. Section headings receive explicit `max-width` values measured in characters, balanced wrapping, and line-height near `0.98–1.08`. Forced `<br>` elements will remain only where they produce a demonstrably stronger composition across breakpoints.

## Hero refinement

- Preserve existing JSX hierarchy, portrait stage, platform labels, headline line masks, intro, metadata, and CTA pair.
- Reduce the headline by approximately 25% from its current maximum.
- Set a readable/collision-safe headline width so it occupies the left composition without running underneath the portrait’s critical face area.
- Keep three animated lines and the blue accent on the second line.
- Large desktop target: 72–92px.
- Laptop target: 58–76px.
- Tablet target: 46–60px.
- Mobile target: 40–50px.
- On desktop, the portrait remains absolutely integrated. At the existing tablet transition it enters normal flow as it does now.
- Maintain generous eyebrow-to-heading, heading-to-copy, and copy-to-actions spacing.
- Do not change the approved primary or secondary CTA behavior.

## Portfolio visual design

### Section introduction

- Kicker: `02 / SELECTED WORK` or equivalent existing brand voice.
- Controlled heading: two short lines, never hero-sized.
- Supporting paragraph: one short paragraph capped around 48–56 characters per line.
- Optional enquiry link: WhatsApp-based and visually secondary to project content.

### Opening featured project — Project 1

- Full-width grid with approximately 65–72% screenshot and 28–35% content on wide desktop.
- Large browser-framed screenshot is the first visual anchor.
- Project information column contains badge/year, title, concise summary, scope, optional result, and one link treatment.
- Featured title maximum is 48px.
- The surface remains warm neutral with a thin border and no large card shadow.

### Paired project rows — Projects 2–5

- Two equal columns with stable screenshot proportions.
- Screenshot first; metadata and text below.
- Consistent alignment, title baselines, gaps, and internal spacing.
- Summary length is visually constrained without hiding content.
- Scope remains readable and may wrap; it is not a row of tiny pills.

### Closing featured project — Project 6

- Full-width but not a duplicate of Project 1.
- Use a wide screenshot with a compact information band below, or a reversed editorial split if that reads better at 1280–1440px.
- Preserve source order: screenshot, then content on mobile.
- End with a restrained WhatsApp project-enquiry cue rather than a competing large CTA.

### Screenshot framing

- Browser chrome is neutral and minimal.
- Outer radius: 10–14px.
- Inner frame: thin dark translucent border.
- Accent colors may appear behind the browser frame as shallow padding, never as a standalone placeholder.
- Avoid heavy shadows. If separation is needed, use one low-opacity, small-spread shadow.
- Alt text follows: “Screenshot of the [Project] [Platform] project.”

## Responsive portfolio behavior

### Wide desktop — 1280px and 1440px

- Opening feature uses screenshot/content split.
- Projects 2–3 and 4–5 use two-column rows.
- Project 6 uses its distinct full-width closing composition.
- Section grid gaps are approximately 24–40px within rows and 56–88px between groups.
- Screenshots remain large enough to read navigation and page structure.

### Laptop and small desktop — 1024px

- Opening and closing full-width compositions remain split only while each information column retains at least 18rem.
- Paired cards remain two columns with smaller gaps.
- Type and spacing use the shared clamps; no one-off shrink rules.

### Tablet — 768px

- Featured projects become single-column screenshot-first stacks.
- Paired cards may remain two columns only if each card retains readable content width; the planned default is one column at 820px and below to avoid cramped screenshots and metadata.
- Scope items wrap naturally.
- Hover transformations are disabled when the device reports coarse pointer or no hover.

### Mobile — 360px, 390px, and 430px

- One project per row with explicit order: screenshot, badge/year/index, title, summary, scope, optional verified result, link/status.
- Browser frames use the full container width with an aspect ratio suited to page screenshots.
- No horizontal scrolling.
- Minimum target size is 44px for interactive project links.
- Metadata is at least `--font-small`; important information is never condensed into tiny overlays.
- Section gaps and card padding are deliberately reduced, while type hierarchy and screenshot dominance remain intact.
- No information or affordance relies on hover.

## Other section refinements

### Services

- Retain the dark section and horizontal service rows.
- Use `--font-section-xl` for the introduction and `--font-project-title` for service titles.
- Improve intro width, description contrast, row spacing, and mobile stacking.
- Replace layout-changing hover padding with transform/color/surface changes to prevent content movement.

### Process

- Preserve all four existing stages and connecting-border treatment.
- Use `--font-section-lg` for the introduction and `--font-card-title` for stage titles.
- Keep four columns on wide desktop, two on tablet, and one on mobile.
- Keep motion limited to the existing restrained reveal rhythm.

### Testimonials

- Preserve client videos, posters, play/pause interaction, testimonial wording, names, companies, and horizontal presentation.
- Use `--font-section-xl` for the introduction.
- Maintain native horizontal scrolling and snap behavior as the baseline; Motion drag remains an enhancement only.
- Pause the previous video when another begins and synchronize state when a video is paused using native controls/events.
- Do not autoplay with sound; current explicit-play, muted, and `playsInline` behavior remains.
- Keep play buttons and labels accessible without hover.

### About

- Preserve blue background, portrait slot, biography, and existing statistics.
- Use a two-column editorial layout on desktop: statement/biography on one side and portrait/statistics on the other, adapting to the existing asset proportions.
- Cap the statement at approximately 52px and use a readable character width.
- Stack statement, biography, portrait, and statistics cleanly on mobile.
- Do not add new numbers or labels.

### Final CTA

- Preserve the near-black surface and WhatsApp action.
- Use `--font-section-lg` for the heading and a controlled action label size.
- Reduce excessive vertical height while keeping a confident final cadence.
- Keep availability and secondary email/LinkedIn details subordinate.

## Animation behavior

- Animate transform and opacity only.
- Section/project entry: opacity `0→1` and vertical travel no greater than 24px, with duration approximately 550–750ms.
- Screenshot entry: scale approximately `1.03→1`; no continuous scroll-linked zoom loop.
- Badge/meta entry: small opacity/y reveal grouped with project content.
- Desktop hover: screenshot moves or scales by no more than 1–2.5%; arrow translates approximately 4px diagonally; border/surface color shifts subtly.
- Focus-visible produces the same border and arrow emphasis without requiring hover.
- Avoid stagger delays that postpone readable content beyond roughly 180ms within one card.
- `prefers-reduced-motion` removes entry travel, scale changes, parallax, marquee movement, and cursor enhancement while leaving content immediately visible.
- Coarse-pointer/no-hover devices omit pointer parallax, custom cursor, and project hover transforms.
- Mobile reveal distance and timing are reduced relative to desktop.

## Accessibility requirements

- Preserve one `h1`; use one `h2` per major section and `h3` for project/service/process titles.
- Every project screenshot has descriptive alt text.
- Every real project link is keyboard accessible, has a visible focus state, and includes the project name in its accessible name.
- Static projects are not wrapped in fake links and do not display misleading “View project” cursor labels.
- Optional results are ordinary visible text and are not conveyed by color alone.
- Maintain existing high-visibility `:focus-visible` styling and verify it against light, dark, and blue surfaces.
- Mobile menu remains a labeled button with `aria-expanded` and `aria-controls`.
- Testimonial controls keep client-specific accessible labels and disabled “coming soon” labeling.
- Essential project and testimonial content remains visible without hover, playback, or animation.
- Preserve sufficient color contrast with the unchanged palette.

## Testing strategy

### Data-contract tests

Extend `tests/content.test.ts` to verify:

- exactly six unique project IDs;
- every project has one of the four supported platforms, a title, image, summary, and at least one scope item;
- optional years are nonempty strings when present;
- optional results contain both label and value;
- no reserved empty result object is present;
- projects with an `href` have an explicit internal or external `linkType`, and projects without an `href` do not reserve one;
- WhatsApp remains the configured primary contact.

### Project rendering tests

Create `tests/projects.test.tsx` before production changes and verify:

- all six existing project names render from content data;
- exactly two featured compositions render;
- exactly four standard paired cards render;
- the opening and closing feature variants are distinguishable;
- screenshots have descriptive alt text;
- verified-result markup is absent for current projects when no `result` is supplied;
- an internal project link renders without a new-tab target;
- an external project link renders with a new-tab target and `rel="noopener noreferrer"`;
- a project without `href` renders static content without a fake link.

### Existing regression tests

- Preserve `tests/utils.test.ts` coverage for WhatsApp URL construction.
- Run all existing tests after every project/data refactor.
- Add focused component tests for testimonial state only if implementation changes its behavior beyond CSS and event synchronization.

### Browser review

Inspect the rendered homepage at 1440, 1280, 1024, 768, 430, 390, and 360px. Verify:

- no document-level horizontal overflow;
- no clipped or colliding headings;
- hero copy does not cover the portrait’s critical content;
- opening, paired, and closing project layouts match the approved direction;
- screenshots remain readable and stable;
- project links work with pointer and keyboard;
- mobile menu opens, closes, and returns focus appropriately;
- testimonial cards scroll, videos play/pause explicitly, and labels remain usable;
- all WhatsApp links use the configured URL;
- reduced-motion mode shows all content immediately without nonessential movement;
- focus states remain visible on every surface.

## Verification commands

Run from the project root:

```powershell
npm run test:run
npm run typecheck
npm run lint
npm run build
```

All commands must exit successfully before completion is claimed. The production build must render the `/` route without hydration or image warnings.

## Production content audit

Ahmad's WhatsApp number, email address, and LinkedIn profile have been supplied and verified. The following existing items may remain usable during development but require explicit owner confirmation or replacement before production launch:
- `public/images/ahmad-portrait.png`: currently absent; supply the approved transparent hero portrait.
- `public/images/ahmad-about.jpg`: currently absent; supply the approved about portrait/workspace image.
- `public/projects/project-01.webp` through `project-06.webp`: confirm each is the final high-resolution, correctly matched project screenshot.
- Every project `href`: currently absent; supply verified public URLs only where projects may be shared.
- Project years: retain existing values during development, then confirm each against the original Ahmad Anwer portfolio/project records.
- Project summaries and scopes: retain factual descriptions, but review final wording against actual delivered work.
- Removed outcome claims: do not restore them unless Ahmad supplies evidence and approves exact language.
- `siteContent.stats`: retain existing values because they are present in current project content, but confirm `100+ Projects supported`, `5+ Years building`, `3 Client types served`, and `1:1 Direct collaboration` before launch.
- `public/testimonials/client-01.mp4` through `client-04.mp4`: currently absent; supply the matching approved videos.
- Testimonial posters, client names, company names, project types, durations, and quotes: confirm each poster/video/text combination with Ahmad before launch.
- Caption tracks or transcripts: supply them for final testimonial videos when available.

Missing assets continue to use intentional fallbacks and must not block development or produce broken layouts.

## Acceptance criteria

- The site retains its approved palette, light-mode personality, portrait-led hero, motion identity, UGC testimonials, custom cursor, and WhatsApp conversion flow.
- Shared responsive typography tokens control all major heading and body tiers.
- The hero remains the largest typographic moment without portrait collision.
- The selected-work section renders the approved Option A structure from exactly six data records.
- Project 1 and Project 6 use distinct full-width compositions; projects 2–5 form two controlled paired rows.
- No unverified result or empty metrics area renders.
- All viewport reviews pass without horizontal overflow or clipped content.
- Keyboard, touch, reduced-motion, and video interactions remain usable.
- Tests, TypeScript, lint, and production build all pass.
