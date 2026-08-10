# Agency Positioning Content Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reposition the existing portfolio as an agency-first white-label development partner and add a dedicated Agency section without changing the approved design or motion architecture.

**Architecture:** Expand `siteContent` into the complete marketing-copy model consumed by existing components. Add one dedicated semantic Agency component and one dedicated GSAP motion hook, while conditionally omitting the existing testimonial carousel when the verified data array is empty.

**Tech Stack:** Next.js 16, React 19, TypeScript, GSAP/ScrollTrigger, Swiper, Vitest, Testing Library, CSS.

## Global Constraints

- Preserve burgundy and warm cream colors, Bricolage Grotesque and Manrope, loader, cursor, magnetic CTA, Lenis, project animation architecture, responsive breakpoints, compact About, number-led Process, and text-review Swiper architecture.
- Keep project order and the opening feature, horizontal rail for projects 2–5, and closing feature.
- Put the Agency section between Selected Work and Services.
- Agency motion uses one paused GSAP timeline, one once-only ScrollTrigger, no pinning, and a static reduced-motion fallback.
- Verified testimonials are empty; keep the heading visible and omit the carousel until attributable data exists.
- Keep `+92 334 4029197`, `923344029197`, `asadhamid3@gmail.com`, `https://www.linkedin.com/in/asad-hamid/`, and `https://asadhamid.co`.
- Do not commit, push, deploy, or modify Git/remotes.

---

### Task 1: Encode the agency-first content contract in failing tests

**Files:**
- Modify: `tests/content.test.ts`
- Modify: `tests/hero.test.ts`
- Modify: `tests/projects.test.tsx`
- Modify: `tests/services.test.tsx`
- Modify: `tests/process-timeline.test.tsx`
- Modify: `tests/testimonials.test.tsx`
- Modify: `tests/phase-9-about.test.tsx`
- Modify: `tests/contact.test.tsx`
- Create: `tests/agencies.test.tsx`
- Modify: `tests/section-choreography.test.tsx`

**Interfaces:**
- Consumes: existing React components and `siteContent`.
- Produces: failing behavioral expectations for all supplied copy, page order, Agency semantics/motion, empty testimonials, contacts, domain, and preserved project composition.

- [ ] **Step 1: Write focused expectations using literal approved copy**

Add component-level and content-model assertions for the supplied Hero, ticker, project, Agency, service, Process, testimonial label, About, CTA/footer, contact, and domain values. Assert the six-project DOM structure remains one opening feature, four rail projects, and one closing feature.

- [ ] **Step 2: Run the focused tests to verify RED**

Run: `npm.cmd run test:run -- tests/content.test.ts tests/hero.test.ts tests/projects.test.tsx tests/services.test.tsx tests/process-timeline.test.tsx tests/testimonials.test.tsx tests/phase-9-about.test.tsx tests/contact.test.tsx tests/agencies.test.tsx tests/section-choreography.test.tsx`

Expected: FAIL because the new content model, Agency component/hook, requested service order, and empty-testimonial behavior are absent.

### Task 2: Centralize the complete supplied copy

**Files:**
- Modify: `lib/content.ts`

**Interfaces:**
- Produces: `siteContent.identity`, `siteContent.navigation`, `siteContent.hero`, `siteContent.technologies`, `siteContent.projectsIntro`, `siteContent.projects`, `siteContent.agencies`, `siteContent.servicesIntro`, `siteContent.services`, `siteContent.processIntro`, `siteContent.process`, `siteContent.testimonialsIntro`, `siteContent.testimonials`, `siteContent.about`, `siteContent.stats`, `siteContent.contactCta`, and `siteContent.footer`.

- [ ] **Step 1: Replace superseded runtime copy with the exact approved literals**

Keep structural types explicit, add Agency types, set `testimonials` to an empty verified array, and retain approved URLs, project assets, accents, and contact values.

- [ ] **Step 2: Run `tests/content.test.ts` to verify the model contract passes**

Run: `npm.cmd run test:run -- tests/content.test.ts`

Expected: PASS.

### Task 3: Update existing content consumers and empty testimonial behavior

**Files:**
- Modify: `components/hero.tsx`
- Modify: `components/projects.tsx`
- Modify: `components/services.tsx`
- Modify: `components/process.tsx`
- Modify: `components/testimonials.tsx`
- Modify: `components/about.tsx`
- Modify: `components/contact.tsx`
- Modify: `components/site-header.tsx`
- Modify: `app/layout.tsx`

**Interfaces:**
- Consumes: the expanded `siteContent` model.
- Produces: accessible rendered copy with existing component/motion structure preserved; Testimonials renders its heading but no carousel when `testimonials.length === 0`.

- [ ] **Step 1: Replace hardcoded marketing text with content-model values**

Keep existing semantic anchors, kinetic/reveal components, project components, magnetic wrappers, and contact link behavior.

- [ ] **Step 2: Add the empty-data testimonial boundary**

Render the existing carousel block only when verified testimonials exist; do not change its Swiper props or controls.

- [ ] **Step 3: Run existing component tests and make them green**

Run: `npm.cmd run test:run -- tests/hero.test.ts tests/projects.test.tsx tests/services.test.tsx tests/process-timeline.test.tsx tests/testimonials.test.tsx tests/phase-9-about.test.tsx tests/contact.test.tsx`

Expected: PASS.

### Task 4: Add the dedicated Agency section and animation owner

**Files:**
- Create: `components/agencies.tsx`
- Create: `hooks/use-agency-motion.ts`
- Modify: `app/page.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: `siteContent.agencies` and motion capabilities from `useMotionContext()`.
- Produces: `Agencies()` and `useAgencyMotion(rootRef)`.

- [ ] **Step 1: Render semantic editorial Agency markup**

Use a labelled `<section>`, an `<h2>`, and an ordered list whose four `<article>` contents come only from `siteContent.agencies.pillars`.

- [ ] **Step 2: Implement isolated GSAP ownership**

Inside a scoped GSAP context, create exactly one `gsap.timeline({ paused: true })`, add intro and pillar reveals, and create exactly one `ScrollTrigger.create({ trigger: root, animation: timeline, start: "top 82%", once: true })`. Kill the trigger and timeline and revert the context during cleanup. Return before loading GSAP for reduced motion.

- [ ] **Step 3: Insert the section after Projects and add responsive editorial styles**

Use existing tokens and the current 1100px and 560px media-query boundaries; ensure the pillar grid collapses without horizontal overflow or clipped typography.

- [ ] **Step 4: Run Agency structure and choreography tests**

Run: `npm.cmd run test:run -- tests/agencies.test.tsx tests/section-choreography.test.tsx`

Expected: PASS with one timeline/trigger and no GSAP load in reduced motion.

### Task 5: Regression cleanup and full validation

**Files:**
- Modify only files required by observed test, lint, type, build, or accessibility failures.

**Interfaces:**
- Consumes: completed runtime implementation.
- Produces: validated production output and final manual-review report.

- [ ] **Step 1: Search runtime files for all superseded copy and Ahmad values**

Run targeted `rg` searches across `app`, `components`, `hooks`, and `lib`; historical docs are excluded.

- [ ] **Step 2: Run lint and typecheck**

Run: `npm.cmd run lint`

Run: `npm.cmd run typecheck`

Expected: both exit 0.

- [ ] **Step 3: Run the full test suite**

Run: `npm.cmd run test:run`

Expected: all test files and tests pass with zero failures.

- [ ] **Step 4: Run the production build**

Run: `npm.cmd run build`

Expected: exit 0.

- [ ] **Step 5: Inspect generated production HTML and static responsive/accessibility contracts**

Confirm generated HTML contains `You keep the client. I build the site.` and excludes the previous hero positioning. Review CSS rules at desktop, 1100px, and 560px; verify semantic headings, Agency list content, contact anchors, carousel controls when data exists, and complete reduced-motion fallbacks.

