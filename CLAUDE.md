# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A single-page Next.js (App Router) portfolio/landing site for "John Doe," a Senior Unreal Engine Developer. It's a placeholder-content build meant to be conversion-focused (hero → services → showreel → contact), generated from a PRD/implementation prompt pair kept at `commands/spec.md` (PRD prompt) and `commands/prompt.md` (coding-agent implementation prompt) — read those first for the intended design system, copy, and section-by-section spec if you need to know *why* something is built a certain way.

## Commands

- `npm run dev` — start the dev server (localhost:3000)
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — Next.js/ESLint (`eslint-config-next`, `core-web-vitals` rules)
- `npm run test:e2e` — run the full Playwright suite (`tests/e2e/`)
- Run a single Playwright test: `npx playwright test tests/e2e/landing.spec.ts -g "test name substring"`
- Run Playwright with a visible browser / debug UI: `npx playwright test --headed` or `--ui`

Playwright's `webServer` config (`playwright.config.ts`) automatically runs `npm run build && npm run start` against `http://localhost:3000` before the suite, and reuses an already-running dev server locally (`reuseExistingServer: !CI`). You generally don't need to start the server manually before running `test:e2e`.

No unit test runner is configured — all automated testing is Playwright e2e + `@axe-core/playwright` accessibility scans.

## Architecture

- **App Router, mostly server components.** `app/page.tsx` composes the page from section components in `components/sections/` (`Nav`, `Hero`, `Services`, `VideoShowcase`, `Contact`, `Footer`). Anything using hooks/Framer Motion state is marked `"use client"` at the top of the file (e.g. `Hero.tsx`, `Nav.tsx`, `VideoShowcase.tsx`, `hooks/use-scroll-animation.ts`). Keep that boundary in mind — don't add client-only APIs to files without the directive.
- **Sections are anchor-linked, not routed.** Navigation (`Nav.tsx`) and CTAs link to in-page `#id` anchors (`#top`, `#services`, `#showreel`, `#contact`) rather than separate routes. Tests rely on these ids (e.g. `#services >> .grid`), so don't rename section ids without updating `tests/e2e/landing.spec.ts`.
- **Scroll-linked animation pattern:** `hooks/use-scroll-animation.ts` (`useScrollReveal`) wraps Framer Motion's `useScroll`/`useTransform` to drive scale/opacity/blur off scroll progress, respecting `useReducedMotion`. `VideoShowcase.tsx` is the current consumer — reuse this hook rather than writing new scroll-transform logic when adding similar scroll-activated sections.
- **Reduced motion is handled at two levels:** globally via `<MotionConfig reducedMotion="user">` in `app/page.tsx`, and explicitly inside `useScrollReveal` for transforms that need to collapse to static values. Playwright also forces `reducedMotion: "reduce"` (`playwright.config.ts`) so animation timing doesn't cause flaky assertions — if you add new mount animations, expose a stable end-state (see the `data-testid="hero-ctas"` pattern in `Hero.tsx`, which the a11y test waits on before scanning).
- **UI primitives** (`components/ui/`) follow the shadcn/ui pattern: CVA (`class-variance-authority`) variant definitions + `cn()` (`lib/utils.ts`, `clsx` + `tailwind-merge`) for class merging. Add new primitives the same way rather than introducing a different styling utility.
- **Design tokens live in `tailwind.config.js`**, not scattered inline: `background` (#050505), `secondary` (#111111), `accent` (#3b82f6), `muted` (#a1a1aa), plus the `bg-grid-pattern` background image and `pulse-slow` animation. Use these tokens instead of hardcoded hex/rgba values in new sections.
- **Fonts** are Geist Sans/Mono loaded via `next/font/google` in `app/layout.tsx` and exposed as CSS variables (`--font-geist-sans`, `--font-geist-mono`) consumed by `tailwind.config.js`'s `fontFamily`.
- **Hero background is a live shader**, not static media: `Hero.tsx` layers `MeshGradient`/`PulsingBorder` from `@paper-design/shaders-react` (WebGL canvases) with a `text-glow` SVG filter for the gradient heading. Shader `speed` (and the ring text's rotation) is gated on `useReducedMotion()` from framer-motion so it freezes under reduced-motion, matching the rest of the reduced-motion handling below. `BlueprintPortrait.tsx` (inline SVG wireframe portrait) is no longer used in the hero but is kept for a possible future portrait treatment elsewhere.
- **Placeholder media, tracked deliberately:** `VideoShowcase.tsx` points `VIDEO_SRC` at an external CDN sample clip. `public/assets/README.md` documents the swap steps — follow it rather than inventing a different asset pipeline when real media arrives.
- **SEO/OG metadata** is centralized in `app/layout.tsx` (`Metadata` object) plus generated OG/icon images via `app/opengraph-image.tsx` and `app/icon.tsx` (Next's `ImageResponse` file convention, not static assets).
- **Path alias:** `@/*` maps to the repo root (`tsconfig.json`), e.g. `@/components/ui/button`, `@/lib/utils`.

## Testing conventions

- `tests/e2e/landing.spec.ts` asserts against literal copy (e.g. the H1 text "Engineering High-Fidelity Worlds", the CTA label "Get a Technical Consultation", the `mailto:test@test.com` href) and structural selectors (`#services >> .grid` column count at mobile/desktop breakpoints). When changing hero copy, CTA labels/targets, or section ids, update this spec in the same change.
- The a11y test runs `@axe-core/playwright` and fails on any `critical` or `serious` violation — it does not merely warn.
