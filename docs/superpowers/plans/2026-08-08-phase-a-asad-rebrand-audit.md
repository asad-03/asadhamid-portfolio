# Asad Rebranding Foundation Audit Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Audit the duplicated portfolio, synchronize its safe local package identity, and produce a complete Asad content intake without changing the approved site architecture.

**Architecture:** Treat `lib/content.ts` as the primary content model and trace any owner-specific values that remain embedded in components, metadata, assets, tests, and documentation. Restrict implementation to npm package-name synchronization; preserve runtime behavior and defer all content conversion until verified Asad data is supplied.

**Tech Stack:** Next.js App Router, React, TypeScript, GSAP, Motion, Lenis, Vitest, ESLint

## Global Constraints

- Do not redesign the site or alter its responsive, typography, motion, layout, palette, or component ownership systems.
- Do not push, deploy, open a pull request, or modify Git remotes or history.
- Do not invent Asad content or add placeholders to production code.
- Do not rename internal event contracts during this audit.
- Preserve all pre-existing worktree changes.

---

### Task 1: Repository and content audit

**Files:**
- Inspect: `package.json`
- Inspect: `package-lock.json`
- Inspect: `lib/content.ts`
- Inspect: `app/layout.tsx`
- Inspect: `app/`, `components/`, `hooks/`, `lib/`, `public/`, `tests/`, `docs/`, and README files

**Interfaces:**
- Consumes: Current repository state and the existing content model.
- Produces: A classified inventory of owner-specific content, assets, metadata, technical identifiers, documentation, and tests.

- [ ] **Step 1: Capture repository identity**

Run `git status --short --branch`, `git branch --show-current`, and `git remote -v`; record the working directory and package name without changing Git configuration.

- [ ] **Step 2: Search the requested source scopes**

Run exact and case-insensitive `rg` searches for the supplied names, contacts, client records, asset names, and technical identifiers.

- [ ] **Step 3: Trace content and asset consumers**

Read `lib/content.ts`, metadata exports, relevant components, motion constants/hooks, and matching tests; map each record and asset to its consumer.

### Task 2: Safe package identity synchronization

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`

**Interfaces:**
- Consumes: The confirmed legacy package identifier in both npm manifests.
- Produces: Matching npm package names set to `asad-hamid-portfolio` with dependencies unchanged.

- [ ] **Step 1: Update the manifest package name**

Change only the root `name` field in `package.json` to `asad-hamid-portfolio`.

- [ ] **Step 2: Synchronize the lockfile package names**

Change only the top-level and root-package `name` fields in `package-lock.json` to `asad-hamid-portfolio`.

- [ ] **Step 3: Verify the identity-only diff**

Run `git diff -- package.json package-lock.json` and confirm no dependency, script, version, or runtime field changed.

### Task 3: Validation and report

**Files:**
- Verify: Entire project

**Interfaces:**
- Consumes: The audited repository and synchronized npm package identity.
- Produces: Fresh lint, typecheck, test, and production-build evidence plus the final audit and intake checklist.

- [ ] **Step 1: Run static validation**

Run `npm.cmd run lint` and `npm.cmd run typecheck`; preserve the full exit results.

- [ ] **Step 2: Run regression tests**

Run `npm.cmd run test:run`; distinguish genuine regressions from owner-content assertions.

- [ ] **Step 3: Run the production build**

Run `npm.cmd run build`; record success or the exact failure without modifying architecture.

- [ ] **Step 4: Deliver the audit and intake checklist**

Report every requested identity, content, asset, metadata, identifier, test, changed-file, and validation category. Mark unavailable Asad facts in the report as `NEEDS ASAD CONTENT` and stop before full conversion.
