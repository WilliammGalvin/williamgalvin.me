# AGENTS.md

Personal portfolio site for William Galvin: a single-page Next.js App Router app.

## Commands

- Install: `npm ci` (npm + `package-lock.json`; no workspace/monorepo)
- Dev: `npm run dev`
- Full verification: `npm run build` (Next 16 / Turbopack; runs its own TypeScript check)
- Focused typecheck: `npm run typecheck` (`next typegen` then `tsc`; works on a fresh clone)
- Lint: `npm run lint` (ESLint 9 flat config in `eslint.config.mjs`; `.eslintrc.json` is obsolete)
- Tests: `npm test` (Playwright; specs in `tests/portfolio.spec.ts`, config auto-starts dev on `localhost:3000`). First run needs `npx playwright install chromium`.
- No CI workflows are configured.

## Architecture

- `src/app/layout.tsx` is the server root layout (fonts, metadata, global CSS). `src/app/page.tsx` is the only route and is `"use client"`.
- The page is a horizontal slider, not stacked sections: every nav section is mounted as a `<li>` and the whole list is translated by `vw`. Each panel scrolls independently inside a fixed-height viewport.
- Section order is duplicated in `page.tsx` via the parallel `linkTitles` and `linkComponents` arrays. Keep them index-aligned; adding/reordering a tab requires updating both arrays.
- `src/components/sections/*` are page panels; `src/components/*` holds shared UI. `src/hooks/useNav.tsx` owns the selected section and `src/hooks/useScreen.tsx` owns responsive checks.
- `changeLinkByTitle` matches titles case-insensitively and returns `-1` on a miss, so section titles must match the `linkTitles` entries.
- `useScreen(max?)` returns functions (`hasWindowSizeInitalized()`, `isMobile()`), not booleans. Default mobile cutoff is 550px; callers override it (page: 800, projects: 1380, project cards: 375).
- `page.tsx` gates rendering on `hasWindowSizeInitalized()`, so the page renders nothing server-side and stays blank until the client effect runs. Keep metadata/static content in `layout.tsx`; do not rely on SSR for section content.
- Styling is Tailwind 3 plus `src/styles/globals.css`; the 3D name cube lives in `src/styles/cube.css`. Use the `@/*` alias for `src/*`.

## Theming and UI

- Dark mode is class-based (`darkMode: "class"` in `tailwind.config.ts`). `src/app/layout.tsx` injects a blocking script that applies the stored theme (default: light); keep `suppressHydrationWarning` on `<html>`.
- `src/components/ThemeToggle.tsx` toggles `.dark` and stores `"light"`/`"dark"` in `localStorage.theme`. Do not move theme initialization into a client effect or the page will flash the wrong theme.
- Use the semantic colors from `tailwind.config.ts` (`bg-canvas`, `bg-surface`, `bg-surface-muted`, `text-ink`, `text-muted`, `border-line`, `accent`) instead of raw `bg-white`/`text-neutral-*`, so new UI works in both themes. `shadow-hard` / `shadow-hard-sm` and `.page-grid` are shared visual primitives.
- The swirl arrow is a black PNG; it uses `dark:invert`. New raster artwork with dark strokes needs an equivalent treatment.

## Content and data

- Page copy is hardcoded inside the section components; there is no CMS.
- Projects and articles are fetched client-side from `public/projects.json` and `public/medium_articles.json`. Their shapes are the local types `ProjectData` (exported from `ProjectsSection.tsx`) and `Article` (in `ArticlesSection.tsx`).
- A project's `category` must match an entry in `projectCategories` in `src/components/ProjectCard.tsx`; unknown values silently omit the category badge.
- Static assets are in `public/` (`resume.pdf`, project/article JSON, `swirl_arrow.png`). References to the resume must stay `/resume.pdf`.
- `next-env.d.ts` and `.next/` are generated and gitignored; don't edit or commit them.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
