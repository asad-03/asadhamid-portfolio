# Agency Positioning Content Design

## Goal

Reposition the existing Asad Hamid portfolio around white-label agency development while preserving its approved identity, layouts, responsive behavior, and motion ownership.

## Content architecture

`lib/content.ts` remains the single runtime marketing-copy source. It will own page section labels, headings, supporting copy, ticker values, projects, agency pillars, services, process, verified testimonials, About content and stats, final contact CTA, footer identity, and approved contact values. Components consume that model and retain only structural or accessibility configuration that does not belong in marketing content.

## Page structure

The page order is Hero, first technology marquee, Selected Work, For Agencies, Services, Process, Testimonials, About with the second marquee, then Contact/footer. Projects retain the existing opening feature, four-item horizontal rail, and closing feature architecture.

## Agency section

`components/agencies.tsx` renders a major editorial section with one section heading and an ordered semantic list of four pillars. The layout uses the existing burgundy, cream, and ink tokens, thin rules, typography, and breakpoints rather than a card or icon system.

`hooks/use-agency-motion.ts` is the sole animation owner. It creates one paused GSAP timeline and one `ScrollTrigger` with `once: true`, and reveals the intro and pillars with restrained progression. When reduced motion is enabled, the hook does not load GSAP and the semantic content remains visible without inline hidden state.

## Testimonials

The verified testimonials array is empty. The Testimonials section heading remains visible, but the Swiper carousel, controls, pagination, and review cards do not render until verified reviews exist. When reviews are later supplied, the existing manual Swiper configuration remains unchanged: three desktop, two tablet, one mobile, arrows, pagination, keyboard and touch interaction, and no autoplay.

## Validation

Tests will first assert the approved copy and structure against the current implementation and be observed failing. Implementation will then centralize the copy, add the Agency section and motion hook, remove fabricated review data, and update the responsive editorial styles. Validation includes focused tests, full lint, TypeScript, Vitest, production build, generated HTML inspection, runtime old-copy search, and static responsive/accessibility review at desktop, 1100px, and 560px breakpoints.

## Constraints

- Do not redesign the site or change loaders, cursor modes, magnetic behavior, Lenis, project animations, Swiper mechanics, fonts, brand colors, or breakpoints.
- Do not invent marketing claims or testimonials.
- Keep `https://asadhamid.co` and the approved Asad contact values.
- Do not commit, push, deploy, or otherwise mutate Git state.

