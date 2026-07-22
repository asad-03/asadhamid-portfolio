# Ahmad Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a production-ready, animated, light-mode, single-page Next.js portfolio for Ahmad Anwer that positions him as a Shopify & WordPress Developer and converts visitors to WhatsApp.

**Architecture:** Use a Next.js 16.2 App Router page with server-rendered section composition and focused client components for motion, cursor, navigation, and video behavior. Store all business content in one typed module and use a small set of reusable primitives so media and copy can be replaced without touching animation logic.

**Tech Stack:** Next.js 16.2, React 19.2, TypeScript 5.9, Motion 12.42, CSS Modules/global CSS, Vitest, Testing Library.

## Global Constraints

- Single-page portfolio only.
- Light mode only.
- Exactly six featured projects.
- WhatsApp is the primary CTA.
- Homepage must include an integrated transparent portrait slot.
- Testimonials must support client video content.
- Avoid dark portfolio aesthetics, glassmorphism, generic bento layouts, and excessive rounded cards.
- Disable custom cursor and pointer parallax on touch devices.
- Honor `prefers-reduced-motion`.
- Build must remain functional when final portrait, project screenshots, or videos are not present.

---

## File map

- `app/layout.tsx`: metadata, fonts, root shell.
- `app/page.tsx`: semantic page composition only.
- `app/globals.css`: tokens, reset, typography, layout, responsive and reduced-motion styles.
- `components/site-header.tsx`: desktop/mobile navigation.
- `components/hero.tsx`: hero copy, portrait slot, platform labels, pointer parallax.
- `components/marquee.tsx`: reusable infinite ticker.
- `components/projects.tsx`: six editorial project panels and scroll-linked media.
- `components/services.tsx`: three service rows.
- `components/process.tsx`: four-step process strip.
- `components/testimonials.tsx`: draggable video reel and safe playback.
- `components/about.tsx`: biography, media slot, stats.
- `components/contact.tsx`: final WhatsApp CTA and footer.
- `components/custom-cursor.tsx`: desktop cursor state.
- `components/reveal.tsx`: reusable in-view reveal primitive.
- `components/media-fallback.tsx`: missing image/video-safe presentation.
- `lib/content.ts`: all typed portfolio data.
- `lib/utils.ts`: class joining and WhatsApp link helpers.
- `public/*`: final media contract and generated placeholders.
- `tests/content.test.ts`: data shape and exactly-six-project contract.
- `tests/utils.test.ts`: WhatsApp URL generation.
- `README.md`: setup, replacement paths, commands, deployment.

---

### Task 1: Project foundation and test harness

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `eslint.config.mjs`
- Create: `vitest.config.ts`
- Create: `vitest.setup.ts`
- Create: `.gitignore`

**Interfaces:**
- Produces: npm scripts `dev`, `build`, `start`, `lint`, `test`, `test:run`, `typecheck`.

- [ ] **Step 1: Create package manifest**

```json
{
  "name": "ahmad-portfolio",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test": "vitest",
    "test:run": "vitest run"
  },
  "dependencies": {
    "motion": "^12.42.2",
    "next": "16.2.0",
    "react": "19.2.0",
    "react-dom": "19.2.0"
  },
  "devDependencies": {
    "@eslint/eslintrc": "^3.3.1",
    "@testing-library/jest-dom": "^6.9.1",
    "@testing-library/react": "^16.3.0",
    "@types/node": "^24.0.0",
    "@types/react": "^19.2.0",
    "@types/react-dom": "^19.2.0",
    "eslint": "^9.39.0",
    "eslint-config-next": "16.2.0",
    "jsdom": "^26.1.0",
    "typescript": "^5.9.0",
    "vitest": "^3.2.4"
  }
}
```

- [ ] **Step 2: Add TypeScript, Next.js, ESLint, and Vitest configs**

Use strict TypeScript, `@/*` path aliases, jsdom test environment, and Testing Library setup.

- [ ] **Step 3: Install dependencies**

Run: `npm install`

Expected: lockfile generated with no install failure.

- [ ] **Step 4: Verify empty harness**

Run: `npm run typecheck`

Expected: command succeeds once initial app files exist in Task 2.

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json tsconfig.json next.config.ts eslint.config.mjs vitest.config.ts vitest.setup.ts .gitignore
git commit -m "chore: scaffold Next.js portfolio"
```

### Task 2: Typed content model and utility contracts

**Files:**
- Create: `lib/content.ts`
- Create: `lib/utils.ts`
- Create: `tests/content.test.ts`
- Create: `tests/utils.test.ts`

**Interfaces:**
- Produces: `siteContent`, `Project`, `Service`, `ProcessStep`, `Testimonial`, `Stat`.
- Produces: `cn(...values: Array<string | false | null | undefined>): string`.
- Produces: `buildWhatsAppUrl(phone: string, message: string): string`.

- [ ] **Step 1: Write failing content contract test**

```ts
import { describe, expect, it } from "vitest";
import { siteContent } from "@/lib/content";

describe("siteContent", () => {
  it("contains exactly six featured projects", () => {
    expect(siteContent.projects).toHaveLength(6);
    expect(new Set(siteContent.projects.map((project) => project.id)).size).toBe(6);
  });

  it("uses WhatsApp as the primary contact", () => {
    expect(siteContent.contact.whatsappPhone).toMatch(/^\d+$/);
    expect(siteContent.contact.whatsappMessage.length).toBeGreaterThan(10);
  });
});
```

- [ ] **Step 2: Write failing utility tests**

```ts
import { describe, expect, it } from "vitest";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

describe("buildWhatsAppUrl", () => {
  it("normalizes the phone and encodes the message", () => {
    expect(buildWhatsAppUrl("+92 343 8449566", "Hello Ahmad & team")).toBe(
      "https://wa.me/923438449566?text=Hello%20Ahmad%20%26%20team"
    );
  });
});

describe("cn", () => {
  it("joins truthy class names", () => {
    expect(cn("a", false, "b", undefined)).toBe("a b");
  });
});
```

- [ ] **Step 3: Run tests to verify failure**

Run: `npm run test:run -- tests/content.test.ts tests/utils.test.ts`

Expected: FAIL because modules do not exist.

- [ ] **Step 4: Implement typed data and utilities**

The content module must define all six projects, three services, four process steps, four placeholder testimonial entries, stats, technology labels, contact details, and stable asset paths.

- [ ] **Step 5: Run tests**

Run: `npm run test:run -- tests/content.test.ts tests/utils.test.ts`

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add lib tests
git commit -m "feat: add typed portfolio content"
```

### Task 3: Root layout, design tokens, and media fallbacks

**Files:**
- Create: `app/layout.tsx`
- Create: `app/page.tsx`
- Create: `app/globals.css`
- Create: `components/media-fallback.tsx`
- Create: `public/placeholders/project-grid.svg`
- Create: `public/placeholders/portrait.svg`
- Create: `public/placeholders/video-poster.svg`

**Interfaces:**
- Produces: `<MediaFallback src alt fill className fallbackLabel priority />`.
- Consumes: `siteContent`.

- [ ] **Step 1: Create metadata and font configuration**

Use `next/font/google` with Manrope for body and Archivo Black for editorial display. Set title, description, Open Graph metadata, and theme color.

- [ ] **Step 2: Create global token system**

Define exact tokens for background, ink, muted, electric blue, lime, line, page gutter, maximum width, display typography, and easing. Add reset, focus styles, container, section spacing, grain overlay, and responsive breakpoints.

- [ ] **Step 3: Implement media fallback**

Use a wrapper that renders `next/image` and swaps to a placeholder SVG after `onError`. Keep aspect ratio stable and expose accessible alt text.

- [ ] **Step 4: Create placeholder SVG assets**

Create intentional editorial placeholders with project numbers and clear replacement labels.

- [ ] **Step 5: Verify render shell**

Run: `npm run typecheck`

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add app components/media-fallback.tsx public/placeholders
git commit -m "feat: establish portfolio visual system"
```

### Task 4: Reusable motion primitives and site chrome

**Files:**
- Create: `components/reveal.tsx`
- Create: `components/custom-cursor.tsx`
- Create: `components/site-header.tsx`
- Create: `components/marquee.tsx`

**Interfaces:**
- Produces: `<Reveal delay y className children />`.
- Produces: `<CustomCursor />` reading `data-cursor-label` from hovered elements.
- Produces: `<Marquee items speed direction />`.

- [ ] **Step 1: Implement reduced-motion-aware reveal**

Use Motion's `useReducedMotion` and `whileInView`. The component must render content immediately when reduced motion is enabled.

- [ ] **Step 2: Implement custom cursor**

Track pointer position with spring-smoothed Motion values. Enable only for `(hover: hover) and (pointer: fine)`. Read cursor labels from the closest `[data-cursor-label]` ancestor.

- [ ] **Step 3: Implement sticky header and mobile menu**

Provide accessible toggle attributes, close menu after anchor selection, and include the WhatsApp CTA.

- [ ] **Step 4: Implement marquee**

Render duplicated item rows, pause on hover, and disable movement in reduced-motion mode.

- [ ] **Step 5: Typecheck and lint**

Run: `npm run typecheck && npm run lint`

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add components/reveal.tsx components/custom-cursor.tsx components/site-header.tsx components/marquee.tsx
git commit -m "feat: add motion primitives and navigation"
```

### Task 5: Animated portrait-led hero

**Files:**
- Create: `components/hero.tsx`
- Modify: `app/page.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: `siteContent.identity`, `siteContent.contact`, `buildWhatsAppUrl`.
- Produces: semantic `<section id="home">` with primary H1.

- [ ] **Step 1: Build hero layout**

Create the eyebrow, multi-line headline, supporting copy, CTA pair, availability note, portrait stage, Shopify/WordPress orbit labels, and scroll cue.

- [ ] **Step 2: Add opening reveal sequence**

Animate headline masks, portrait scale/clip reveal, and delayed platform labels. Use transform and opacity only.

- [ ] **Step 3: Add pointer-responsive portrait stage**

Use local pointer coordinates and springs on desktop; disable on touch and reduced-motion preferences.

- [ ] **Step 4: Add responsive/mobile composition**

On mobile, place the portrait in normal document flow below headline lines and keep CTA fully visible above the fold where practical.

- [ ] **Step 5: Verify**

Run: `npm run typecheck && npm run test:run`

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add components/hero.tsx app/page.tsx app/globals.css
git commit -m "feat: build animated portrait hero"
```

### Task 6: Six-project editorial showcase

**Files:**
- Create: `components/projects.tsx`
- Modify: `app/page.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: `siteContent.projects` exactly six items.
- Produces: `<section id="work">` with six accessible project articles.

- [ ] **Step 1: Render project heading and project articles**

Each project must display index, title, platform, scope, outcome, year, image, and optional external link.

- [ ] **Step 2: Add scroll-linked media motion**

Use `useScroll` per project article and transform image scale/vertical position within a restrained range. Disable transforms in reduced-motion mode.

- [ ] **Step 3: Alternate layouts**

Odd and even project panels reverse text/media placement on desktop while preserving DOM reading order.

- [ ] **Step 4: Add project cursor state and keyboard styling**

Set `data-cursor-label="View project"` only when a real project link exists. Ensure focus reveals the same visual treatment as hover.

- [ ] **Step 5: Verify six-item contract**

Run: `npm run test:run -- tests/content.test.ts && npm run typecheck`

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add components/projects.tsx app/page.tsx app/globals.css
git commit -m "feat: add editorial project showcase"
```

### Task 7: Services and process sections

**Files:**
- Create: `components/services.tsx`
- Create: `components/process.tsx`
- Modify: `app/page.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: `siteContent.services`, `siteContent.process`.

- [ ] **Step 1: Build three service rows**

Each row includes number, title, concrete description, and capability labels. Animate label groups on row hover without hiding content.

- [ ] **Step 2: Build process strip**

Render four steps as a horizontally connected sequence on desktop and a vertical sequence on mobile.

- [ ] **Step 3: Add reveal rhythm**

Use `Reveal` with small staggered delays and no large entrance travel.

- [ ] **Step 4: Verify**

Run: `npm run typecheck && npm run lint`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add components/services.tsx components/process.tsx app/page.tsx app/globals.css
git commit -m "feat: add services and delivery process"
```

### Task 8: UGC video testimonial reel

**Files:**
- Create: `components/testimonials.tsx`
- Modify: `app/page.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: `siteContent.testimonials`.
- Produces: keyboard-accessible video cards with play/pause state and graceful missing-file state.

- [ ] **Step 1: Build horizontally scrollable reel**

Use native overflow snapping for baseline functionality and Motion drag constraints for enhanced desktop interaction.

- [ ] **Step 2: Implement safe video behavior**

Set `muted`, `playsInline`, and `preload="metadata"`. Play only after explicit user interaction. Pause other videos when a new one starts.

- [ ] **Step 3: Handle missing media**

On video error, keep the poster visible and replace the play button label with "Video coming soon" without throwing.

- [ ] **Step 4: Add active-card emphasis**

Scale the active card to 1 and adjacent cards to 0.96 on desktop. Keep all cards at 1 in reduced-motion mode.

- [ ] **Step 5: Verify accessibility**

Keyboard-test play controls, ensure buttons have client names in accessible labels, and preserve readable quotes outside video overlays.

- [ ] **Step 6: Commit**

```bash
git add components/testimonials.tsx app/page.tsx app/globals.css
git commit -m "feat: add client video testimonial reel"
```

### Task 9: About, final CTA, and footer

**Files:**
- Create: `components/about.tsx`
- Create: `components/contact.tsx`
- Modify: `app/page.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: `siteContent.about`, `siteContent.stats`, `siteContent.technologies`, `siteContent.contact`.

- [ ] **Step 1: Build editorial about section**

Render the statement, biography, second media slot, and replaceable stats. Do not invent verified business metrics; label placeholder stats clearly in content comments.

- [ ] **Step 2: Add technology marquee**

Reuse `<Marquee>` with a slower speed than the credibility ticker.

- [ ] **Step 3: Build final WhatsApp CTA**

Use a large typographic CTA with WhatsApp as the dominant action and email/LinkedIn as secondary links.

- [ ] **Step 4: Add footer details**

Show name, role, current year, availability, and configured location. Avoid live-time JavaScript unless a timezone is supplied.

- [ ] **Step 5: Verify**

Run: `npm run typecheck && npm run lint && npm run test:run`

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add components/about.tsx components/contact.tsx app/page.tsx app/globals.css
git commit -m "feat: complete about and contact experience"
```

### Task 10: Production verification and handoff documentation

**Files:**
- Create: `README.md`
- Create: `public/images/.gitkeep`
- Create: `public/projects/.gitkeep`
- Create: `public/testimonials/.gitkeep`
- Modify: `app/globals.css`
- Modify: any file required by verification findings.

**Interfaces:**
- Produces: documented local setup and stable asset replacement workflow.

- [ ] **Step 1: Document setup and content replacement**

README must include exact commands, WhatsApp configuration location, all media paths, expected image dimensions, video encoding recommendation, and Vercel deployment steps.

- [ ] **Step 2: Run full verification**

Run:

```bash
npm run test:run
npm run typecheck
npm run lint
npm run build
```

Expected: all commands PASS and Next.js produces a static route for `/`.

- [ ] **Step 3: Inspect production output**

Run: `npm run start`

Open the local page and verify navigation anchors, mobile menu, hero CTA, six projects, testimonial controls, and fallback assets.

- [ ] **Step 4: Check reduced motion and responsive layout**

Verify at 390px, 768px, and 1440px widths. Confirm no horizontal page overflow and that testimonial overflow remains intentional within its rail.

- [ ] **Step 5: Commit**

```bash
git add README.md public app components lib tests package-lock.json
git commit -m "docs: finalize portfolio handoff"
```
