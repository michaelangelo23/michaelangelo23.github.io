# Mickel Angelo Castroverde

Engineering portfolio and technical notes. The site uses React, TypeScript and Vite. It reads static data from `src/data/` and requires no API keys or application server.

## Development

Use `npm ci` in a fresh checkout and `npm run dev` to start the site. Run the following checks before publishing.

```sh
node scripts/tells.mjs
npm run lint
npx tsx --test src/utils/portfolio.test.ts
npm run build
```

Serve the contents of `dist/` from a static HTTP server (opening `dist/index.html` directly via `file://` fails because browsers block ES module scripts on `file://`). Assets use relative URLs and routes live in the URL hash, so a subdirectory works without rewrite rules. The build date uses Asia/Manila.

## Editing content

- Edit the profile, projects and note metadata in `src/data/`. Note bodies live in `src/pages/Notes.tsx`.
- Keep measurements, source files, trial counts and conditions together in `src/data/measurements.ts`. Use `null` for an unrecorded run count.
- Add original photographs to `public/hobbies/` and register them in `src/data/hobbies.ts` with a unique URL-safe ID, category, relative image URL, dimensions, caption and alt text. Update the inventory test when the first photo is added.
- The theme preference and read history are local to the browser.
