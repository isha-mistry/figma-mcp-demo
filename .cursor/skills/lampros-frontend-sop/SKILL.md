---
name: lampros-frontend-sop
description: >-
  Applies Lampros Tech Frontend Development SOP standards for TypeScript, React, Next.js, Tailwind, ESLint/Prettier, folder structure, reusable components, responsive breakpoints, loaders, feature placeholders, performance (Core Web Vitals, next/image, next/font, next/script, lazy loading), and pre-push quality checks. Use when building or reviewing frontend in this repo, optimizing bundles or Lighthouse scores, structuring new routes/components, handling Figma handoff, or when the user mentions the Frontend SOP, Lampros Tech standards, or the Closed-Loop Figma file.
disable-model-invocation: true
---

# Lampros Tech Frontend Development SOP (Project Skill)

Source of truth: [Frontend Development SOP](https://docs.google.com/document/d/1ULSuRk8RNyHOiKeGIrphVruSb-hk_2IFSypaRNefsr0/edit) (Google Doc). This skill condenses that document into agent-executable rules and adapts them to **this repository** (Next.js App Router under `app/`, shared UI under `components/`, utilities under `lib/`).

## Design reference (Figma)

- Primary design file for handoff and visual parity: [Closed-Loop (Copy)](https://www.figma.com/design/aNsrYb2upBkjdSIeFHr9DS/Closed-Loop--Copy-?t=6R8dfWhz3a2o8tBm-0) — `fileKey`: `aNsrYb2upBkjdSIeFHr9DS`.
- When implementing from Figma, follow the project’s Figma MCP workflow: read design context and screenshots from the file, then map tokens and layout to existing components (`components/ui/`, `components/sections/`, etc.) rather than pasting one-off magic numbers everywhere.
- Export raster assets at **@2x or @3x**, compress (e.g. TinyPNG, Squoosh) before commit, prefer `public/images/` and `next/image` with explicit dimensions where possible.

## Stack and tooling expectations

- **Language**: Strict TypeScript; avoid `any` unless unavoidable and justified.
- **Framework**: React function components + hooks; Next.js with **App Router** (`app/`). Do not assume Pages Router APIs unless the codebase actually uses them.
- **This repo’s Next.js**: Breaking changes vs older Next versions are possible — read `node_modules/next/dist/docs/` for current APIs and deprecations when unsure (see repo `AGENTS.md`).
- **Formatting / lint**: Prettier + ESLint; keep lines within **80–120** characters; meaningful names; **PascalCase** components, **camelCase** functions/variables.
- **Package manager**: Prefer **yarn** when adding deps; this repo currently uses **npm** (`package-lock.json`) — do not mix managers; align with what is already in the repo unless the team migrates.
- **Editor extensions** (for humans; agents should respect outcomes): ESLint, Prettier, Tailwind IntelliSense, GitLens, Path Intellisense, React snippets.

## Project layout (map SOP to this repo)

The SOP illustrates `src/app/`; **this project uses top-level `app/`** (no `src/`). Keep the same *ideas*:

| Area | Location in this repo |
|------|------------------------|
| Routes, layouts, route handlers | `app/` |
| Shared UI primitives | `components/ui/` |
| Layout wrappers, marketing sections | `components/layout/`, `components/sections/` |
| Feature-specific UI | Prefer `components/features/<feature>/` when a piece is not broadly reusable |
| Utilities, content, static config | `lib/` |
| Hooks | `components/` colocated or `hooks/` if introduced |
| Global styles | `app/globals.css` |

When adding a new route, colocate route-only components under `app/<segment>/` only if they are not reused elsewhere.

## Components and state

- **Single responsibility**: split data fetching, pure UI, and orchestration. Avoid one giant component that fetches, mutates, and renders unrelated UI.
- **Composition** over inheritance; prefer small props surfaces — use context or a store when prop drilling gets deep.
- **Memoization**: use `React.memo`, `useMemo`, `useCallback` where profiling or clear re-render cost justifies it — do not blanket-memoize everything.
- **Local state** for UI-only concerns; **global state** with Zustand, Redux Toolkit, or context per team standard — avoid prop drilling across many layers.
- **Immutability** when updating shared/store state.
- **Reusable UI**: props for customization, `children` for composition, optional `className` for Tailwind extension; no hardcoded copy where props or content modules (`lib/landing-content.ts` pattern) are appropriate.

## Tailwind and responsiveness

- Prefer **Tailwind theme / config** for extra breakpoints rather than ad-hoc media queries in CSS.
- SOP-oriented breakpoints to consider when designing: `xs` ~480px, foldable portrait ~540px, tablet gap ~700px, between md/lg ~900px, `3xl` ~1800px — extend Tailwind if the design requires them.
- **Buttons on small screens**: use flex + `whitespace-nowrap`, optional `truncate`, responsive `max-w-*`, shorter labels or icons on narrow viewports.

## Loaders and async UX

- Show loading for initial page load, async APIs, route transitions, and form submits.
- Use `try/catch/finally` (or equivalent) and **always clear loading in `finally`** to avoid stuck spinners.
- Implement error states alongside loading; avoid silent failures.

## Placeholder / feature-flag UX

- Non-functional controls must give feedback (toast, modal, or tooltip) with consistent copy: e.g. “Coming soon”, “Feature not available yet”, “Work in progress”.
- Centralize placeholder handlers (e.g. a small `comingSoon()` utility) when the pattern repeats.

## Performance (summary)

Full metric table and push checklist: [reference.md](reference.md).

**Always**

- Benchmark with **Chrome Lighthouse** before large perf work; optionally GTmetrix, PageSpeed Insights, WebPageTest.
- Use **`next/image`** for raster images: `priority` for LCP candidates, dimensions to limit CLS, blur placeholders when appropriate.
- Prefer **`next/font`** for Google/local fonts; if using `@font-face`, set `font-display: swap`, preload critical fonts, keep fallbacks.
- Use **`next/link`** for internal navigation (prefetch behavior).
- Load third-party scripts with **`next/script`** using an appropriate strategy.
- Lazy-load heavy or client-only modules with **`next/dynamic`** (`ssr: false` when required) or `React.lazy` + `Suspense` where suitable.
- Use **IntersectionObserver** (or established scroll/visibility libraries) for below-the-fold charts, heavy widgets, or infinite scroll.
- Rely on **layouts** in `app/` to share chrome without remounting everything on navigation.
- Run **bundle analysis** periodically (`@next/bundle-analyzer`, `ANALYZE=true` build) to find large dependencies.
- **App Router data**: prefer fetching on the server (Server Components, `fetch` with caching options, route handlers) instead of client `useEffect` waterfalls when the same data can be rendered on the server.
- **Tree-shake**: import specific modules (e.g. `lodash/debounce`) not `import *`.
- Clean unused deps (`npx depcheck`) when removing features.

**Targets (Lighthouse-oriented)** — see [reference.md](reference.md) for numeric goals (LCP, TBT, CLS, TTFB, bundle size, request count).

## SVG vs PNG

- SVG for logos, icons, simple shapes; watch file size on complex SVGs.
- Optimized PNG (or modern raster) when complexity makes SVG heavier.
- Short motion: prefer video (WebM → MP4) over huge GIFs; always provide accessible fallbacks.

## Routing and URLs

- Use **kebab-case** paths (e.g. `/user-profile`).
- Ensure **404** UX for unknown routes (`not-found.tsx` in App Router).
- Verify client and server routes after refactors.

## Pre-push / review (agent checklist)

Before treating work as complete, verify items in [reference.md](reference.md) **Pre-push checklist** (responsive breakpoints, buttons, images, hover, TypeScript strictness, imports, async handling, keyboard nav, cross-browser spot check, links, lockfile consistency).

## Anti-patterns (from SOP)

- Monolithic components that mix unrelated fetch logic, business rules, and layout.
- Deep prop drilling instead of context or store when many consumers need the same data.
- Client-only fetching for data that can be resolved on the server in App Router.
- Unoptimized hero images, missing font strategy, blocking third-party scripts without `next/script`.
- `console.log` left in hot paths; unused imports and dead dependencies.

## When this skill conflicts with a user message

Follow the **user’s explicit instructions** for the task at hand; use this skill as the default **team standard** when the user does not specify otherwise.
