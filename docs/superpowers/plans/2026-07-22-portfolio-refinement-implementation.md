# Ahmad Anwer Portfolio Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Establish controlled responsive typography across the existing site and implement the approved Option A screenshot-first six-project portfolio without changing the approved palette, hero structure, testimonial format, motion identity, or WhatsApp conversion flow.

**Architecture:** Preserve the current App Router page composition, global CSS design system, typed `lib/content.ts` source, and narrow Motion client components. Split only the project presentation into focused components for opening/closing features, paired cards, media, and metadata; every project continues to render from one six-item data array.

**Tech Stack:** Next.js 16.2 App Router, React 19.2, strict TypeScript 5.9, Motion 12.42, native responsive CSS, Vitest, Testing Library.

## Global Constraints

- Keep the existing color palette values unchanged.
- Do not redesign the hero structure; refine only typography, spacing, wrapping, and portrait collision behavior.
- Keep exactly six data-driven projects from `lib/content.ts`.
- Use the approved Option A structure: opening full-width feature, two paired rows, distinct closing full-width feature.
- Keep screenshots dominant and avoid bento-grid styling, masonry, generic SaaS cards, heavy shadows, excessive radii, and gradient-only placeholders.
- Keep WhatsApp as the primary conversion action.
- Do not invent or strengthen metrics, outcomes, testimonials, client details, years, or statistics.
- Hide optional result presentation when verified result data is absent.
- Support `Shopify`, `WordPress`, `WooCommerce`, and `Agency Support` platforms.
- Support typed internal case-study links and external live-project links without treating internal links as external.
- Preserve reduced-motion behavior and simplify pointer effects on coarse-pointer/touch devices.
- Do not add dependencies or perform unrelated refactoring.
- Follow test-first red/green ordering for data and rendering behavior.

---

## File structure

- Modify `lib/content.ts`: project platform/link/result contracts and factual project records.
- Modify `tests/content.test.ts`: project data and link-pairing contracts.
- Create `components/projects/project-media.tsx`: stable screenshot/browser frame.
- Create `components/projects/project-meta.tsx`: factual project content and typed link behavior.
- Create `components/projects/featured-project.tsx`: distinct opening/closing full-width compositions.
- Create `components/projects/project-card.tsx`: paired standard editorial card.
- Modify `components/projects.tsx`: section introduction and six-project orchestration.
- Create `tests/projects.test.tsx`: project rendering, composition, results, media, and link behavior.
- Modify `app/globals.css`: semantic type tokens, project redesign, section refinements, responsive and motion behavior.
- Modify `components/hero.tsx`: minimal class/accessibility hooks only if CSS cannot express required wrapping.
- Modify `components/services.tsx`: controlled heading wrapping only.
- Modify `components/process.tsx`: controlled heading wrapping only.
- Modify `components/testimonials.tsx`: pause-state synchronization and mobile-safe rail behavior.
- Modify `components/about.tsx`: balanced editorial ordering using existing content.
- Modify `components/contact.tsx`: controlled CTA copy hierarchy using existing content.
- Modify `README.md`: production content audit and asset/link confirmation checklist.

---

### Task 1: Project data, factual-content, and link contracts

**Files:**
- Modify: `tests/content.test.ts`
- Modify: `lib/content.ts`

**Interfaces:**
- Produces: `ProjectPlatform`, `ProjectLinkType`, `ProjectResult`, and `Project`.
- Contract: `linkType` exists if and only if `href` exists.
- Contract: optional `result` contains nonempty `label` and `value`; absent results reserve no UI.

- [ ] **Step 1: Add failing data-contract tests**

Add these cases to `tests/content.test.ts` before changing `lib/content.ts`:

```ts
const supportedPlatforms = new Set([
  "Shopify",
  "WordPress",
  "WooCommerce",
  "Agency Support",
]);

it("keeps every project factual and presentation-ready", () => {
  for (const project of siteContent.projects) {
    expect(supportedPlatforms.has(project.platform)).toBe(true);
    expect(project.title.trim().length).toBeGreaterThan(0);
    expect(project.summary.trim().length).toBeGreaterThan(0);
    expect(project.image).toMatch(/^\/projects\/project-0[1-6]\.webp$/);
    expect(project.scope.length).toBeGreaterThan(0);
    expect(project.scope.every((item) => item.trim().length > 0)).toBe(true);
    if (project.year !== undefined) expect(project.year.trim().length).toBeGreaterThan(0);
  }
});

it("requires explicit link behavior only when an href exists", () => {
  for (const project of siteContent.projects) {
    if (project.href) {
      expect(["internal", "external"]).toContain(project.linkType);
    } else {
      expect(project.linkType).toBeUndefined();
    }
  }
});

it("does not reserve empty verified-result data", () => {
  for (const project of siteContent.projects) {
    if (project.result) {
      expect(project.result.label.trim().length).toBeGreaterThan(0);
      expect(project.result.value.trim().length).toBeGreaterThan(0);
    }
  }
});

it("does not retain unsupported outcome claims", () => {
  for (const project of siteContent.projects) {
    expect(project).not.toHaveProperty("outcome");
  }
});
```

- [ ] **Step 2: Run the focused test and confirm red**

Run:

```powershell
npm run test:run -- tests/content.test.ts
```

Expected: failure at `does not retain unsupported outcome claims` because every current project still contains `outcome`.

- [ ] **Step 3: Implement the typed content contract**

Replace the project types in `lib/content.ts` with:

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

Remove `outcome` from all six current records. Keep each existing name, platform, year, image, accent, factual summary, and factual scope. Do not add `href`, `linkType`, or `result` until verified values are supplied.

- [ ] **Step 4: Run the focused test and confirm green**

Run:

```powershell
npm run test:run -- tests/content.test.ts
```

Expected: the focused content contract passes. Full-project TypeScript verification follows immediately after the project presentation is migrated in Task 3, keeping the data and consuming component changes within one red/green integration cycle.

- [ ] **Step 5: Record the task checkpoint**

If Git metadata becomes available:

```powershell
git add tests/content.test.ts lib/content.ts
git commit -m "refactor: make project content claims explicit"
```

If Git remains unavailable, record the passing focused test output in the implementation handoff.

---

### Task 2: Project rendering behavior tests

**Files:**
- Create: `tests/projects.test.tsx`

**Interfaces:**
- Consumes: `Projects`, `ProjectMeta`, and `siteContent.projects`.
- Defines required composition classes: `featured-project--opening`, `featured-project--closing`, and `project-card`.

- [ ] **Step 1: Write failing composition and content tests**

Create `tests/projects.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Projects } from "@/components/projects";
import { ProjectMeta } from "@/components/projects/project-meta";
import type { Project } from "@/lib/content";

const baseProject: Project = {
  id: "test-project",
  title: "Test Project",
  platform: "Agency Support",
  year: "2026",
  scope: ["Agency development support"],
  summary: "Responsive frontend development for an agency delivery team.",
  image: "/projects/project-01.webp",
  accent: "#d6ff49",
};

describe("Projects", () => {
  it("renders all six data-driven project names", () => {
    const { container } = render(<Projects />);
    expect(container.querySelectorAll(".featured-project")).toHaveLength(2);
    expect(container.querySelectorAll(".project-card")).toHaveLength(4);
    expect(container.querySelectorAll(".featured-project--opening")).toHaveLength(1);
    expect(container.querySelectorAll(".featured-project--closing")).toHaveLength(1);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(6);
  });

  it("gives every project screenshot a descriptive name", () => {
    render(<Projects />);
    expect(screen.getAllByRole("img")).toHaveLength(6);
    for (const image of screen.getAllByRole("img")) {
      expect(image).toHaveAccessibleName(/Screenshot of the .+ project/i);
    }
  });
});

describe("ProjectMeta", () => {
  it("omits result markup when no verified result exists", () => {
    const { container } = render(<ProjectMeta project={baseProject} index={0} />);
    expect(container.querySelector(".project-meta__result")).not.toBeInTheDocument();
  });

  it("renders verified result data when supplied", () => {
    render(
      <ProjectMeta
        project={{ ...baseProject, result: { label: "Verified", value: "Owner supplied" } }}
        index={0}
      />,
    );
    expect(screen.getByText("Verified")).toBeInTheDocument();
    expect(screen.getByText("Owner supplied")).toBeInTheDocument();
  });

  it("keeps internal project links in the same tab", () => {
    render(
      <ProjectMeta
        project={{ ...baseProject, href: "/work/test-project", linkType: "internal" }}
        index={0}
      />,
    );
    const link = screen.getByRole("link", { name: /view test project project/i });
    expect(link).toHaveAttribute("href", "/work/test-project");
    expect(link).not.toHaveAttribute("target");
  });

  it("marks external live-project links safely", () => {
    render(
      <ProjectMeta
        project={{ ...baseProject, href: "https://example.com", linkType: "external" }}
        index={0}
      />,
    );
    const link = screen.getByRole("link", { name: /view test project project/i });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("does not render a fake link for projects without href", () => {
    render(<ProjectMeta project={baseProject} index={0} />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.getByText("Project link to be supplied")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the rendering tests and confirm red**

Run:

```powershell
npm run test:run -- tests/projects.test.tsx
```

Expected: failure because the focused project components and approved composition classes do not exist.

- [ ] **Step 3: Keep the test red until Task 3 production components exist**

Do not weaken selectors or remove behavioral assertions to obtain green. The test defines the public rendering contract for the implementation.

---

### Task 3: Focused data-driven project components

**Files:**
- Create: `components/projects/project-media.tsx`
- Create: `components/projects/project-meta.tsx`
- Create: `components/projects/featured-project.tsx`
- Create: `components/projects/project-card.tsx`
- Modify: `components/projects.tsx`

**Interfaces:**
- `ProjectMedia({ project, featured }: { project: Project; featured?: boolean })`.
- `ProjectMeta({ project, index, featured? }: { project: Project; index: number; featured?: boolean })`.
- `FeaturedProject({ project, index, position }: { project: Project; index: number; position: "opening" | "closing" })`.
- `ProjectCard({ project, index }: { project: Project; index: number })`.

- [ ] **Step 1: Implement stable screenshot media**

Create `components/projects/project-media.tsx` as a client component because its wrapper uses Motion:

```tsx
"use client";

import { motion, useReducedMotion } from "motion/react";
import { MediaFallback } from "@/components/media-fallback";
import type { Project } from "@/lib/content";

export function ProjectMedia({ project, featured = false }: { project: Project; featured?: boolean }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="project-media" style={{ backgroundColor: project.accent }}>
      <motion.div
        className="project-media__browser"
        initial={reduceMotion ? false : { opacity: 0, scale: 1.03 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="project-media__chrome" aria-hidden="true"><span /><span /><span /></div>
        <MediaFallback
          src={project.image}
          fallbackSrc="/placeholders/project-grid.svg"
          alt={`Screenshot of the ${project.title} ${project.platform} project`}
          sizes={featured
            ? "(max-width: 820px) calc(100vw - 2.3rem), (max-width: 1200px) 62vw, 68vw"
            : "(max-width: 820px) calc(100vw - 2.3rem), 46vw"}
        />
      </motion.div>
    </div>
  );
}
```

- [ ] **Step 2: Implement metadata and typed links**

Create `components/projects/project-meta.tsx`. Import `Link` from `next/link`. Render the number with `String(index + 1).padStart(2, "0")`; render platform/year, `h3`, summary, scope list, optional result, and one link/status. For `linkType: "internal"`, render `Link` for same-tab App Router navigation. For `linkType: "external"`, render a standard anchor and compute external attributes only from the explicit contract:

```tsx
const externalProps = project.linkType === "external"
  ? { target: "_blank" as const, rel: "noopener noreferrer" }
  : {};
```

The link accessible name must be `View ${project.title} project`. Apply `data-cursor-label="View project"` only to a real link. When no `href` exists, render `<span className="project-meta__link-status">Project link to be supplied</span>` with no link or cursor affordance.

- [ ] **Step 3: Implement opening and closing features**

Create `components/projects/featured-project.tsx` with semantic `<article>` and these classes:

```tsx
<article className={`featured-project featured-project--${position}`}>
  <ProjectMedia project={project} featured />
  <ProjectMeta project={project} index={index} featured />
</article>
```

Keep DOM order media then content for both variants; CSS changes only visual placement.

- [ ] **Step 4: Implement paired standard cards**

Create `components/projects/project-card.tsx`:

```tsx
<article className="project-card">
  <ProjectMedia project={project} />
  <ProjectMeta project={project} index={index} />
</article>
```

- [ ] **Step 5: Replace project-section orchestration**

In `components/projects.tsx`, retain the client boundary and `Reveal`, remove the old `ProjectPanel`, and map the array without duplicating project records:

```tsx
const [opening, ...remaining] = siteContent.projects;
const paired = remaining.slice(0, 4);
const closing = remaining[4];

return (
  <section id="work" className="projects section">
    <div className="container">
      <Reveal className="projects__intro section-heading section-heading--split">
        <div>
          <span className="section-kicker">02 / Selected work</span>
          <h2>Selected projects.<br />Built for real businesses.</h2>
        </div>
        <p>A collection of Shopify and WordPress projects developed for brands, businesses, and agency partners.</p>
      </Reveal>
      <div className="projects__grid">
        <FeaturedProject project={opening} index={0} position="opening" />
        <div className="projects__pairs">
          {paired.map((project, index) => <ProjectCard key={project.id} project={project} index={index + 1} />)}
        </div>
        <FeaturedProject project={closing} index={5} position="closing" />
      </div>
    </div>
  </section>
);
```

- [ ] **Step 6: Run rendering and contract tests and confirm green**

Run:

```powershell
npm run test:run -- tests/content.test.ts tests/projects.test.tsx
npm run typecheck
```

Expected: both test files pass and TypeScript reports no project-contract error.

- [ ] **Step 7: Record the task checkpoint**

If Git metadata becomes available:

```powershell
git add components/projects.tsx components/projects tests/projects.test.tsx lib/content.ts tests/content.test.ts
git commit -m "feat: add editorial selected-work components"
```

---

### Task 4: Semantic typography tokens and hero refinement

**Files:**
- Modify: `app/globals.css`
- Modify: `components/hero.tsx` only if a class hook is required

**Interfaces:**
- Produces shared CSS tokens `--font-hero`, `--font-section-xl`, `--font-section-lg`, `--font-section-md`, `--font-project-featured`, `--font-project-title`, `--font-card-title`, `--font-body-lg`, `--font-body`, and `--font-small`.

- [ ] **Step 1: Preserve a red-to-green verification record for typography**

Before editing CSS, run the production build and capture the current oversized rules with:

```powershell
rg -n "9\.5vw|10\.9rem|7\.4vw|8\.1rem|9vw|10rem|5\.3vw|6\.4rem" app/globals.css
```

Expected before change: matches for the current hero, shared section heading, project heading, and contact heading rules. Expected after change: no matches.

- [ ] **Step 2: Add the shared tokens without changing palette values**

Add to the existing `:root`:

```css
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
```

- [ ] **Step 3: Map global and section typography**

Use `--font-section-xl` for major section headings, `--font-section-lg` for process/contact, `--font-section-md` for the about statement, `--font-body-lg` for section introductions and biography, `--font-body` for summaries/descriptions, and `--font-small` for kickers/meta. Set explicit character-width caps and line heights between `0.98` and `1.08` for display headings.

- [ ] **Step 4: Refine hero sizing and collision behavior**

Set `.hero__headline` to `font-size: var(--font-hero)`, `line-height: .94`, and a desktop maximum width that preserves three lines without covering the portrait’s face. Keep the existing portrait stage and headline markup. At 820px and below, retain normal-flow portrait behavior and set `.hero__line` to wrap safely. At 560px and below, do not override with a size above the token maximum.

- [ ] **Step 5: Verify oversized rules are gone and static checks pass**

Run:

```powershell
rg -n "9\.5vw|10\.9rem|7\.4vw|8\.1rem|9vw|10rem|5\.3vw|6\.4rem" app/globals.css
npm run typecheck
npm run lint
```

Expected: the search returns no matches; typecheck and lint pass.

---

### Task 5: Option A portfolio styling and responsive compositions

**Files:**
- Modify: `app/globals.css`

**Interfaces:**
- Consumes the classes established in Task 3.
- Produces intentional layouts at 1440, 1280, 1024, 768, 430, 390, and 360px.

- [ ] **Step 1: Replace old alternating-panel CSS**

Remove `.projects__list`, `.project__link`, `.project--reverse`, `.project__media`, `.project__content`, and related old panel rules. Add:

```css
.projects__grid { display: grid; gap: clamp(3.5rem, 7vw, 6rem); }
.featured-project { display: grid; border-block: 1px solid var(--line); padding-block: clamp(1rem, 2vw, 1.5rem); }
.featured-project--opening { grid-template-columns: minmax(0, 1.8fr) minmax(18rem, .7fr); gap: clamp(1.5rem, 4vw, 4rem); align-items: end; }
.projects__pairs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(2rem, 4vw, 4rem) clamp(1rem, 2.5vw, 2.5rem); }
.featured-project--closing { grid-template-columns: 1fr; }
.featured-project--closing .project-meta { display: grid; grid-template-columns: minmax(0, .7fr) minmax(18rem, 1fr); gap: 2rem; align-items: start; }
.project-card { min-width: 0; }
```

- [ ] **Step 2: Style screenshot browser frames**

Use 10–14px radii, a thin frame border, shallow accent padding, neutral browser chrome, stable aspect ratios, and no large shadow. Set screenshots to `object-fit: cover; object-position: top center`. Featured screenshots receive a wider aspect ratio than paired cards while retaining readable page structure.

- [ ] **Step 3: Style metadata hierarchy**

Use `--font-project-featured` for featured titles and `--font-project-title` for paired titles. Render platform as a small near-black badge, year/index as plain metadata, summary with `--font-body`, and scope as readable border-bottom labels rather than tiny pills. Give real links a 44px minimum target and animated arrow; keep the static status visually muted.

- [ ] **Step 4: Add restrained hover/focus behavior**

On hover-capable fine pointers only, allow screenshot scale no greater than `1.025`, arrow translation near `4px`, and border/surface transition. Apply equivalent emphasis to `:focus-visible`. Do not animate layout properties or hide information.

- [ ] **Step 5: Add deliberate tablet/mobile layouts**

At 820px and below, set featured compositions, pairs, and closing metadata to one column. Preserve media-first DOM order. Remove hover transforms for `(hover: none), (pointer: coarse)`. At 560px and below, reduce frame padding and group spacing while keeping metadata at `--font-small`, links at least 44px tall, and screenshots full container width.

- [ ] **Step 6: Run static verification**

Run:

```powershell
npm run test:run -- tests/projects.test.tsx
npm run typecheck
npm run lint
```

Expected: all commands pass.

- [ ] **Step 7: Browser checkpoint for the portfolio only**

Run the development server:

```powershell
npm run dev
```

Inspect `#work` at 1440, 1280, 1024, 768, 430, 390, and 360px. Record pass/fail for: correct 1+2+2+1 composition, distinct opening/closing features, screenshot readability, no horizontal overflow, content order, 44px links, keyboard focus, no hover-only information, and reduced-motion entry behavior. Fix any failure before Task 6.

---

### Task 6: Refine remaining section hierarchy without structural redesign

**Files:**
- Modify: `components/services.tsx`
- Modify: `components/process.tsx`
- Modify: `components/testimonials.tsx`
- Modify: `components/about.tsx`
- Modify: `components/contact.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Preserves current content arrays, section IDs, video records, portrait fallbacks, and WhatsApp URL generation.

- [ ] **Step 1: Refine services**

Keep the dark section and service rows. Map the introduction to `--font-section-xl`, titles to `--font-project-title`, and descriptions to `--font-body`. Replace hover padding changes with transform/background/border transitions so rows do not jump. Preserve mobile row stacking and all capability labels.

- [ ] **Step 2: Refine process**

Keep the four stages and connecting borders. Map introduction to `--font-section-lg` and stage titles to `--font-card-title`. Retain four columns wide, two at tablet, and one on mobile. Remove the forced `<br>` only if browser review shows an awkward wrap at 768–1024px.

- [ ] **Step 3: Synchronize testimonial playback state**

In `components/testimonials.tsx`, add native `onPause={() => setActiveId((current) => current === testimonial.id ? null : current)}` and keep `onEnded`. Preserve explicit play, `muted`, `playsInline`, `preload="metadata"`, posters, quotes, and client-specific labels. Add CSS scroll snap and reduce active-card scale movement on touch devices.

- [ ] **Step 4: Balance the about layout**

Keep existing content and blue surface. Arrange the statement/biography and portrait/statistics as a balanced two-column editorial composition on desktop; stack in logical reading order on mobile. Cap statement size with `--font-section-md` or `--font-section-lg` and retain every existing statistic unchanged.

- [ ] **Step 5: Control final CTA scale**

Keep the dark footer and WhatsApp action. Map the headline to `--font-section-lg`, reduce excessive action-row height, keep availability visible, and leave email/LinkedIn subordinate. Do not change URL generation or CTA priority.

- [ ] **Step 6: Run regression checks**

Run:

```powershell
npm run test:run
npm run typecheck
npm run lint
```

Expected: all commands pass with no warnings caused by the changes.

---

### Task 7: Motion, reduced-motion, and interaction accessibility review

**Files:**
- Modify: `app/globals.css`
- Modify: `components/projects/project-media.tsx` if review finds excess motion
- Modify: `components/testimonials.tsx` if review finds control-state issues
- Modify: `components/site-header.tsx` only if keyboard review finds a regression

**Interfaces:**
- Preserves existing `Reveal`, custom cursor, menu controls, and Motion reduced-motion hooks.

- [ ] **Step 1: Audit animation properties**

Search:

```powershell
rg -n "transition:|animate=|whileInView|useScroll|useTransform|drag=" components app/globals.css
```

Confirm project and section animations use transform/opacity, do not delay readable content beyond 180ms within a card, and do not reintroduce continuous project scroll zoom.

- [ ] **Step 2: Verify reduced motion**

In the browser with reduced-motion emulation, confirm hero/project content is immediately visible, project image scaling is disabled, marquee movement stops, custom cursor is absent, and testimonial controls remain functional. Preserve the existing CSS reduced-motion block.

- [ ] **Step 3: Verify coarse-pointer behavior**

Emulate a touch device and confirm custom cursor, hero parallax, project hover scaling, and drag-dependent affordances are removed or nonessential. Native testimonial horizontal scrolling must remain usable.

- [ ] **Step 4: Keyboard review**

Tab through header navigation, mobile menu, project links, testimonial play controls, WhatsApp CTAs, email, and LinkedIn. Confirm visible focus against paper, dark, and blue surfaces; correct link names; no fake static-project link; and no essential content hidden behind hover.

- [ ] **Step 5: Run accessibility-related regression checks**

Run:

```powershell
npm run test:run -- tests/projects.test.tsx tests/content.test.ts tests/utils.test.ts
npm run lint
```

Expected: all commands pass.

---

### Task 8: Production content audit documentation

**Files:**
- Modify: `README.md`

**Interfaces:**
- Produces a launch checklist without blocking development or fabricating replacement content.

- [ ] **Step 1: Add the production content audit**

Add a `## Production content audit` section listing these exact confirmation items:

- verified WhatsApp number;
- active email address;
- Ahmad’s actual LinkedIn profile URL;
- approved transparent hero portrait;
- approved about portrait/workspace image;
- final high-resolution project screenshots matched to all six records;
- verified internal case-study routes or external live-project URLs plus the correct `linkType`;
- confirmation of existing years, summaries, and factual scope;
- confirmation of all four existing statistics;
- matching video files for all existing testimonial posters and records;
- confirmation of testimonial names, companies, wording, durations, and poster/video pairing;
- caption tracks or transcripts when supplied.

State explicitly that unsupported outcome claims remain removed and verified `result` objects should be added only with owner-supplied evidence.

- [ ] **Step 2: Verify documentation paths against the filesystem**

Run:

```powershell
rg --files public/projects public/testimonials public/images
rg -n "whatsappPhone|email:|linkedin:|projects:|stats:|testimonials:" lib/content.ts
```

Expected: every documented path and content location matches the current repository.

---

### Task 9: Full responsive browser review and production verification

**Files:**
- Modify only files already in scope when verification exposes a failure.

**Interfaces:**
- Produces the final evidence required for completion.

- [ ] **Step 1: Run the complete automated verification suite**

Run each command separately:

```powershell
npm run test:run
npm run typecheck
npm run lint
npm run build
```

Expected: every command exits with code 0; the production build renders `/` without hydration or image warnings.

- [ ] **Step 2: Start the verified application**

Run:

```powershell
npm run dev
```

Open the homepage and keep the console visible while reviewing.

- [ ] **Step 3: Review 1440px and 1280px desktop layouts**

Verify hero type remains within 72–92px, the portrait does not collide with critical text, project layout is 1+2+2+1, screenshots dominate, Project 1 and Project 6 differ, headings stay below hero scale, hover/focus behavior is restrained, testimonial videos work, and WhatsApp links open the configured destination.

- [ ] **Step 4: Review 1024px laptop layout**

Verify featured project splits retain at least 18rem for content, paired cards remain balanced, navigation/mobile-menu breakpoint works, services and process remain readable, and no sticky element covers content.

- [ ] **Step 5: Review 768px tablet layout**

Verify projects become deliberate screenshot-first stacks, headings remain within requested ranges, portrait enters normal flow, process becomes two columns, testimonials remain swipeable, and there is no page-level horizontal overflow.

- [ ] **Step 6: Review 430px, 390px, and 360px mobile layouts**

At each width verify one project per row, screenshot/content order, readable metadata, 44px controls, working mobile menu, usable testimonial video controls, no clipped text, no portrait collision, no horizontal page scroll, and intentional section spacing.

- [ ] **Step 7: Review reduced-motion and keyboard modes**

Repeat one desktop and one mobile review with reduced motion enabled. Then complete a keyboard-only pass through navigation, project links, testimonial controls, and all CTAs.

- [ ] **Step 8: Re-run verification after browser fixes**

Run:

```powershell
npm run test:run
npm run typecheck
npm run lint
npm run build
```

Expected: all commands still pass after responsive fixes.

- [ ] **Step 9: Record final handoff evidence**

Report exact modified/created files, typography token changes, Option A composition, animation/accessibility changes, viewport results, verification command results, and remaining production content-audit items. Do not claim completion if any command or required viewport remains failing.

---

## Plan self-review checklist

- Every spec requirement maps to a task above.
- Tests are created and observed failing before project production components are written.
- Project interfaces and prop names remain consistent across Tasks 1–3.
- Internal and external links use the explicit `linkType` contract.
- All six projects remain sourced from `siteContent.projects`.
- Responsive checkpoints cover 1440, 1280, 1024, 768, 430, 390, and 360px.
- Production content confirmation is documented without fabricating replacement values.
- Final verification includes tests, typecheck, lint, and production build.
