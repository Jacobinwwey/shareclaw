# Shareclaw Public Shell Bootstrap Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bootstrap the first public-facing `shareclaw` product shell as a single-page web app with content-driven preview, roadmap snapshot, and boundary/FAQ drawers.

**Architecture:** Build a thin monorepo with `apps/web` as the public product shell and `packages/content` as the only public content source. Keep the app static-first and content-driven so the same public snapshot can later be mirrored into the private local research site without exposing internal analysis. (see origin: `docs/superpowers/specs/2026-04-08-shareclaw-public-product-shell-design.md`)

**Tech Stack:** `pnpm` workspace, `Next.js` App Router, React, TypeScript, `next/font`, CSS variables in `globals.css`, Vitest + Testing Library, Playwright smoke coverage

---

## Problem Frame

The repository is currently empty. The first implementation pass needs to create a believable public product shell without drifting into a fake console or a full multi-page app. The critical risks are over-building infrastructure too early and accidentally mixing internal research content into the public repo.

## Scope Boundaries

- Build only the public web shell, not deployment flows or migration logic.
- Keep the surface area to a single-page homepage plus client-side drawers.
- Use only public content in `packages/content`; do not import, summarize, or copy internal research artifacts into the public repo.
- Keep roadmap rendering static-first; do not build CMS or live GitHub Projects sync in this phase.

## File Structure

### Repository Bootstrap

- Create: `package.json`
- Create: `pnpm-workspace.yaml`
- Create: `README.md`
- Create: `apps/web/package.json`
- Create: `apps/web/next.config.ts`
- Create: `apps/web/tsconfig.json`
- Create: `apps/web/vitest.config.ts`
- Create: `apps/web/playwright.config.ts`
- Create: `apps/web/src/test/setup.ts`

### Public Web App

- Create: `apps/web/src/app/layout.tsx`
- Create: `apps/web/src/app/page.tsx`
- Create: `apps/web/src/app/globals.css`
- Create: `apps/web/src/app/favicon.ico`
- Create: `apps/web/src/features/home/home-page.tsx`
- Create: `apps/web/src/features/home/home-page.module.css`
- Create: `apps/web/src/features/home/components/top-nav.tsx`
- Create: `apps/web/src/features/home/components/hero-section.tsx`
- Create: `apps/web/src/features/home/components/why-section.tsx`
- Create: `apps/web/src/features/home/components/preview-section.tsx`
- Create: `apps/web/src/features/home/components/roadmap-section.tsx`
- Create: `apps/web/src/features/home/components/trust-section.tsx`
- Create: `apps/web/src/features/home/components/boundary-drawer.tsx`
- Create: `apps/web/src/features/home/components/faq-drawer.tsx`

### Public Content Package

- Create: `packages/content/package.json`
- Create: `packages/content/tsconfig.json`
- Create: `packages/content/src/index.ts`
- Create: `packages/content/src/types.ts`
- Create: `packages/content/src/public-roadmap.json`
- Create: `packages/content/src/preview-listings.json`
- Create: `packages/content/src/public-boundary.json`
- Create: `packages/content/src/faq.json`
- Create: `packages/content/src/loaders.ts`

### Tests

- Create: `apps/web/src/features/home/__tests__/hero-section.test.tsx`
- Create: `apps/web/src/features/home/__tests__/preview-and-roadmap.test.tsx`
- Create: `apps/web/src/features/home/__tests__/drawers.test.tsx`
- Create: `apps/web/tests/homepage-smoke.spec.ts`

## Task 1: Bootstrap the Workspace

**Files:**
- Create: `package.json`
- Create: `pnpm-workspace.yaml`
- Create: `README.md`
- Create: `apps/web/package.json`
- Create: `apps/web/next.config.ts`
- Create: `apps/web/tsconfig.json`

**Test scenarios:**
- Root install works from a clean checkout.
- `apps/web` starts with the App Router entrypoint in place.
- Root scripts expose consistent commands for `dev`, `lint`, `test`, and `test:e2e`.

- [ ] Create the root workspace manifest with `apps/*` and `packages/*` workspaces.
- [ ] Add a concise `README.md` that explains the public repo boundary and the role of `apps/web` and `packages/content`.
- [ ] Scaffold `apps/web` using the smallest viable `Next.js` App Router + TypeScript setup.
- [ ] Wire root scripts so the repo can run `pnpm dev`, `pnpm lint`, `pnpm test`, and `pnpm test:e2e`.
- [ ] Run: `pnpm install`
  Expected: lockfile is created and install exits `0`.
- [ ] Run: `pnpm --filter web lint`
  Expected: lint exits `0` against the scaffold.
- [ ] Commit with a bootstrap-focused message after the workspace is stable.

## Task 2: Establish the Public Content Contract

**Files:**
- Create: `packages/content/package.json`
- Create: `packages/content/tsconfig.json`
- Create: `packages/content/src/types.ts`
- Create: `packages/content/src/loaders.ts`
- Create: `packages/content/src/index.ts`
- Create: `packages/content/src/public-roadmap.json`
- Create: `packages/content/src/preview-listings.json`
- Create: `packages/content/src/public-boundary.json`
- Create: `packages/content/src/faq.json`
- Create: `apps/web/vitest.config.ts`
- Create: `apps/web/src/test/setup.ts`
- Modify: `apps/web/package.json`

**Test scenarios:**
- The content package exports typed loaders for roadmap, preview listings, boundary copy, and FAQ.
- Invalid content shape fails fast in tests before the app renders it.
- Public content contains only external-facing language and no internal-research placeholders.
- The repository can run a real failing component test instead of the temporary placeholder script from Task 1.

- [ ] Define the shared content shapes in `packages/content/src/types.ts`.
- [ ] Add JSON-backed public content files for roadmap snapshot, preview cards, boundary copy, and FAQ.
- [ ] Add loader utilities that validate and normalize the JSON before export.
- [ ] Export a stable content API from `packages/content/src/index.ts`.
- [ ] Replace the temporary web `test` script with the smallest viable Vitest setup needed to run one real failing test.
- [ ] Write the first failing content-contract test in `apps/web/src/features/home/__tests__/preview-and-roadmap.test.tsx` that expects the roadmap and preview data to render from the package.
- [ ] Run: `pnpm --filter web test -- --runInBand preview-and-roadmap`
  Expected: fail because the web layer has not consumed the content package yet.
- [ ] Commit once the content package exists and the failing expectations are captured.

## Task 3: Build the Homepage Shell and Visual System

**Files:**
- Create: `apps/web/src/app/layout.tsx`
- Create: `apps/web/src/app/page.tsx`
- Create: `apps/web/src/app/globals.css`
- Create: `apps/web/src/features/home/home-page.tsx`
- Create: `apps/web/src/features/home/home-page.module.css`
- Create: `apps/web/src/features/home/components/top-nav.tsx`
- Create: `apps/web/src/features/home/components/hero-section.tsx`
- Create: `apps/web/src/features/home/components/why-section.tsx`

**Test scenarios:**
- The homepage renders a clear product-positioning hero.
- The top navigation scrolls to `Preview` and `Roadmap` anchors.
- The page uses a distinct visual system instead of default starter styling.

- [ ] Write the first failing homepage render test in `apps/web/src/features/home/__tests__/hero-section.test.tsx`.
- [ ] Run: `pnpm --filter web test -- --runInBand hero-section`
  Expected: fail because the homepage shell does not exist yet.
- [ ] Implement `layout.tsx`, `page.tsx`, and the base `home-page.tsx` composition.
- [ ] Implement `globals.css` and `home-page.module.css` with explicit color tokens, typography, spacing, and anchor behavior for a non-generic product shell.
- [ ] Implement `top-nav.tsx`, `hero-section.tsx`, and `why-section.tsx`.
- [ ] Run: `pnpm --filter web test -- --runInBand hero-section`
  Expected: pass.
- [ ] Run: `pnpm --filter web lint`
  Expected: pass.
- [ ] Commit the shell once the hero and nav are stable.

## Task 4: Add Market Preview and Roadmap Snapshot

**Files:**
- Create: `apps/web/src/features/home/components/preview-section.tsx`
- Create: `apps/web/src/features/home/components/roadmap-section.tsx`
- Modify: `apps/web/src/features/home/home-page.tsx`
- Test: `apps/web/src/features/home/__tests__/preview-and-roadmap.test.tsx`

**Test scenarios:**
- The homepage renders exactly the public preview cards from `packages/content`.
- The roadmap section renders `Now`, `Next`, and `Later` from public content.
- No section claims hosted full one-click or private capabilities.

- [ ] Extend the existing failing test so it checks for preview-card titles, roadmap headings, and public-only wording.
- [ ] Implement `preview-section.tsx` and `roadmap-section.tsx` using the content package only.
- [ ] Wire both sections into `home-page.tsx`.
- [ ] Add empty-state guards so missing content produces a visible authoring failure instead of silent blank sections.
- [ ] Run: `pnpm --filter web test -- --runInBand preview-and-roadmap`
  Expected: pass.
- [ ] Run: `pnpm --filter web dev`
  Expected: the homepage shows preview cards and roadmap snapshot in the intended order.
- [ ] Commit once preview and roadmap render correctly.

## Task 5: Implement Boundary and FAQ Drawers

**Files:**
- Create: `apps/web/src/features/home/components/boundary-drawer.tsx`
- Create: `apps/web/src/features/home/components/faq-drawer.tsx`
- Create: `apps/web/src/features/home/components/trust-section.tsx`
- Modify: `apps/web/src/features/home/components/top-nav.tsx`
- Modify: `apps/web/src/features/home/home-page.tsx`
- Test: `apps/web/src/features/home/__tests__/drawers.test.tsx`

**Test scenarios:**
- Clicking `Boundary` opens a drawer with public boundary copy.
- Clicking `FAQ` opens a drawer with the public FAQ list.
- Drawers can be closed with both close actions and keyboard escape.
- Drawer copy never leaks internal strategy or private repo details.

- [ ] Write the failing drawer interaction test in `apps/web/src/features/home/__tests__/drawers.test.tsx`.
- [ ] Run: `pnpm --filter web test -- --runInBand drawers`
  Expected: fail because no drawers exist yet.
- [ ] Implement `boundary-drawer.tsx` and `faq-drawer.tsx` as client components with accessible focus and close behavior.
- [ ] Add `trust-section.tsx` with the short public trust/boundary summary.
- [ ] Connect the nav and trust section to drawer open/close state in `home-page.tsx`.
- [ ] Run: `pnpm --filter web test -- --runInBand drawers`
  Expected: pass.
- [ ] Run: `pnpm --filter web lint`
  Expected: pass.
- [ ] Commit after drawer behavior is verified.

## Task 6: Add Smoke Coverage and Authoring Guardrails

**Files:**
- Create: `apps/web/playwright.config.ts`
- Create: `apps/web/tests/homepage-smoke.spec.ts`
- Modify: `README.md`

**Test scenarios:**
- A browser smoke test confirms the hero, preview section, roadmap section, and boundary drawer all appear.
- Contributors can discover the local commands quickly from `README.md`.
- The test suite covers both component-level rendering and one end-to-end smoke path.

- [ ] Add the shared test configuration for Vitest and Playwright.
- [ ] Write `apps/web/tests/homepage-smoke.spec.ts` to open the homepage, verify section order, and open the boundary drawer.
- [ ] Update `README.md` with local setup, test commands, and a short privacy-content warning for contributors.
- [ ] Run: `pnpm --filter web test`
  Expected: all component tests pass.
- [ ] Run: `pnpm --filter web test:e2e`
  Expected: smoke spec passes.
- [ ] Run: `pnpm --filter web build`
  Expected: production build exits `0`.
- [ ] Commit after all verification commands pass.

## Task 7: Document the Public Content Sync Contract

**Files:**
- Modify: `README.md`
- Create: `docs/content-contract.md`

**Test scenarios:**
- Contributors can tell which files are allowed to hold public content.
- Contributors can tell which categories of content must stay out of the public repo.
- The sync contract is explicit enough that the local research site can mirror the public snapshot later without guessing.

- [ ] Add `docs/content-contract.md` describing the allowed content files in `packages/content`.
- [ ] Document the three rules: public content only, no internal reasoning, and local research mirrors consume public snapshots rather than source analysis.
- [ ] Update `README.md` to link the content contract and the design/spec documents.
- [ ] Run: `pnpm --filter web lint`
  Expected: docs-only changes do not break the codebase.
- [ ] Commit the documentation guardrails.

## Sequencing Notes

- Task 1 must finish before the rest.
- Task 2 should finish before homepage sections consume any content.
- Task 2 intentionally pulls the smallest viable Vitest setup forward so the first failing component test can run for real.
- Tasks 3, 4, and 5 can proceed in order without introducing extra abstraction.
- Task 6 should happen before any push or PR.
- Task 7 can land at the end of the initial bootstrap or immediately after Task 2 if contributors are expected to join early.

## Risks and Mitigations

- **Risk:** The shell looks like a fake console and over-promises product maturity.
  **Mitigation:** Keep the surface to one page, use preview cards, and avoid any mock deployment status UI.
- **Risk:** Public content accidentally includes internal analysis.
  **Mitigation:** Keep all outward copy in `packages/content` and document the explicit privacy rules in `docs/content-contract.md`.
- **Risk:** The implementation drifts toward multi-page complexity too early.
  **Mitigation:** Treat all navigation except `GitHub` as in-page anchors or drawer triggers during v0.1.

## Verification Checklist

- `pnpm install`
- `pnpm --filter web lint`
- `pnpm --filter web test`
- `pnpm --filter web test:e2e`
- `pnpm --filter web build`

## Open Decisions for Execution Start

- Use the smallest viable `Next.js` scaffold first; do not add `packages/ui` unless Task 3 reveals a real reuse need.
- Start the public/local sync as a documented contract, not as automated cross-repo tooling.
