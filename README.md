# williamgalvin.me

## Overview

My personal portfolio page outlining my experience, my skills, my education, and how to get in contact with me.

The site defaults to light mode, with a light/dark toggle in the navigation that remembers your choice. Sections are deep-linkable via hashes such as `/#projects`.

## Development

Requires Node.js 20.9 or newer.

```bash
npm ci
npm run dev
```

Other commands:

- `npm run lint` — ESLint (flat config in `eslint.config.mjs`)
- `npm run typecheck` — generate Next.js types and run `tsc --noEmit`
- `npm run build` — production build
- `npm start` — serve the production build
- `npm test` — Playwright end-to-end tests

## Tests

Install the Chromium test browser once:

```bash
npx playwright install chromium
```

Then run the suite:

```bash
npm test
```

Playwright starts the Next.js dev server automatically on `http://localhost:3000` (or reuses an existing one).

Projects and articles are imported at build time from `public/projects.json` and `public/medium_articles.json`; page content lives in `src/components/sections/`. CI runs lint, typecheck, Playwright, and build via `.github/workflows/ci.yml`.
