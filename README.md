# williamgalvin.me

## Overview

My personal portfolio page outlining my experience, my skills, my education, and how to get in contact with me.

The site follows the system color scheme by default, with a light/dark toggle in the navigation that remembers your choice.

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

Projects and articles are loaded from `public/projects.json` and `public/medium_articles.json`; page content lives in `src/components/sections/`.
