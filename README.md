# my portfolio

This is my engineering portfolio and technical notes site, built with React, TypeScript, and Vite. Everything is static data under `src/data/`, so there is no server or API key needed.

I keep project info, experience, and certificates in `src/data/`, and the note write-ups live in `src/pages/Notes.tsx`. Benchmark numbers stay paired with their source files, trial counts, and conditions in `src/data/measurements.ts` (`null` means the run count wasn't recorded). Photos I take myself go in `public/hobbies/` and get registered in `src/data/hobbies.ts` (update the inventory test when the first photo lands). The mascot sleep toggle and note read history stay in browser storage.

## Running locally

Run `npm ci` then `npm run dev`. Because ES modules don't load over `file://`, serve `dist/` over HTTP when checking a production build. Every route is written to its own HTML file by `scripts/prerender.mjs`, so GitHub Pages serves `/notes/lm35/` directly. Old `#/` links redirect.

Checks before pushing:

```sh
node scripts/tells.mjs
npm run lint
npx tsx --test src/utils/portfolio.test.ts
npm run build
```
