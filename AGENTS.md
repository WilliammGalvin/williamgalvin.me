# AGENTS.md

Personal portfolio site for William Galvin: a single-page Next.js App Router app.

## Commands

- Install: `npm ci` (npm + `package-lock.json`; no workspace/monorepo)
- Dev: `npm run dev`
- Full verification: `npm run build` (Next 16 / Turbopack; runs its own TypeScript check)
- Focused typecheck: `npm run typecheck` (`next typegen` then `tsc`; works on a fresh clone)
- Lint: `npm run lint` (ESLint 9 flat config in `eslint.config.mjs`; `.eslintrc.json` is obsolete)
- There are no tests or CI workflows in this repo.

## Architecture

- `src/app/layout.tsx` is the server root layout (fonts, metadata, global CSS). `src/app/page.tsx` is the only route and is `"use client"`.
- The page is a horizontal slider, not stacked sections: every nav section is mounted as a `<li>` and the whole list is translated by `vw`. Each panel scrolls independently inside a fixed-height viewport.
- Section order is duplicated in `page.tsx` via the parallel `linkTitles` and `linkComponents` arrays. Keep them index-aligned; adding/reordering a tab requires updating both arrays.
- `src/components/sections/*` are page panels; `src/components/*` holds shared UI. `src/hooks/useNav.tsx` owns the selected section and `src/hooks/useScreen.tsx` owns responsive checks.
- `changeLinkByTitle` matches titles case-insensitively and returns `-1` on a miss, so section titles must match the `linkTitles` entries.
- `useScreen(max?)` returns functions (`hasWindowSizeInitalized()`, `isMobile()`), not booleans. Default mobile cutoff is 550px; callers override it (page: 800, projects: 1380, project cards: 375).
- `page.tsx` gates rendering on `hasWindowSizeInitalized()`, so the page renders nothing server-side and stays blank until the client effect runs. Keep metadata/static content in `layout.tsx`; do not rely on SSR for section content.
- Styling is Tailwind 3 plus `src/styles/globals.css`; the 3D name cube lives in `src/styles/cube.css`. Use the `@/*` alias for `src/*`.

## Content and data

- Page copy is hardcoded inside the section components; there is no CMS.
- Projects and articles are fetched client-side from `public/projects.json` and `public/medium_articles.json`. Their shapes are the local types `ProjectData` (exported from `ProjectsSection.tsx`) and `Article` (in `ArticlesSection.tsx`).
- A project's `category` must match an entry in `projectCategories` in `src/components/ProjectCard.tsx`; unknown values silently omit the category badge.
- Static assets are in `public/` (`resume.pdf`, project/article JSON, `swirl_arrow.png`). References to the resume must stay `/resume.pdf`.
- `next-env.d.ts` and `.next/` are generated and gitignored; don't edit or commit them.
