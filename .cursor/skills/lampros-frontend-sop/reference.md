# Lampros Frontend SOP — Reference tables

Companion to [SKILL.md](SKILL.md). Read when you need numeric targets, the full pre-push list, or breakpoint reminders.

## Performance targets (Lighthouse-oriented)

| Metric | Goal |
|--------|------|
| Overall performance grade | > 90% |
| Structure score | > 90% ideal |
| LCP | < 1.3s (good) |
| TBT | < 200ms good; < 600ms moderate |
| CLS | < 0.1 |
| TTFB | < 200ms good; < 400ms mobile acceptable |
| FCP | < 0.9s |
| Speed Index | < 1.3s |
| TTI | < 3.8s good; < 7.3s mobile guideline |
| Total page size | ideally < 1 MB |
| Total requests | < 50 (guideline) |
| Long main-thread tasks | minimize |

## Extra breakpoints (Tailwind)

| Use case | Approx width |
|----------|----------------|
| Small phones | 480px (`xs`) |
| Foldable portrait | 540px |
| Tablets (e.g. iPad Mini) | 700px optional |
| Between md / lg | 900px |
| Large desktop | 1800px (`3xl`) |

Add via Tailwind config, not scattered raw `@media` blocks.

## Reusable component categories (taxonomy)

**UI primitives**: Button, Input, Select, TextArea, Checkbox, Radio, Badge/Chip.

**Layout**: Container, Section, Card, Grid/Flex helpers, PageLayout.

**Utility / feedback**: Loader, Modal, Tooltip, Toast, Accordion, Tabs.

**Motion** (when used judiciously): FadeIn, SlideIn, ZoomIn, scroll-triggered animation wrappers, hover affordances.

**Content blocks**: Task cards, profile cards, product rows, feature/service tiles — extract when JSX repeats.

## Pre-push checklist (verbatim priorities from SOP)

- Test at **320px+**, **768px+**, **1024px+**, **1440px+**.
- No inappropriate wrapping in **buttons**, **nav**, or critical UI.
- Images/media scale without overflow or distortion.
- Interactive elements have **hover** feedback on desktop.
- TypeScript types in place; avoid `any` unless necessary.
- Line length **80–120**; Prettier applied.
- **All component props** typed (interfaces/types).
- Files live in the **correct folders** per project structure.
- **No unused imports**; dependencies consistent with `package.json` / lockfile.
- **Loading and error** handling for async work.
- **No redundant API calls**; sensible caching where applicable.
- **Keyboard** navigation works for interactive controls.
- **Clear commit messages**.
- Resolve **merge conflicts** correctly.
- Smoke test **Chrome, Firefox, Safari, Edge** when feasible.
- **Links and routing** verified.
- URLs **kebab-case**.
- Proper **404** for missing routes/API behavior.
- If the experience is desktop-only by design, show a clear **“open on desktop/laptop”** message on mobile (product decision — only when applicable).

## Push-time optimization micro-checklist

- `next/image` for raster; SVG for simple logos/icons; PNG when raster wins.
- Prefer short **video** over heavy GIF for motion.
- `next/font` or `font-display: swap` + preload for custom fonts.
- `npx depcheck` periodically; remove unused packages.
- Remove **console.log** from fetch/compute-heavy paths.
- **Dynamic import** for heavy client libraries (charts, GSAP, PDF, 3D, etc.).
- **Lighthouse** before merge when touching perf-sensitive areas.
- **Bundle analyzer** when dependency size is unclear.
- **IntersectionObserver** (or equivalent) for below-the-fold heavy UI.
