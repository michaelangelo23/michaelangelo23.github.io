// writes one HTML file per route into dist/ so links, crawlers and first paint do not wait for JS
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const SITE = 'https://michaelangelo23.github.io';
await build({ logLevel: 'error', build: { ssr: 'src/entry-server.tsx', outDir: '.ssr', emptyOutDir: true } });
globalThis.document = { documentElement: { dataset: {} } };
globalThis.location = { pathname: '/', search: '', hash: '' };
const { render, routes } = await import(pathToFileURL('.ssr/entry-server.js').href);
const shell = readFileSync('dist/index.html', 'utf8');

for (const route of routes) {
  location.pathname = route;
  const html = render();
  const title = html.match(/<title>(.*?)<\/title>/)[1];
  const lead = html.match(/<article class="article">.*?<p>(.*?)<\/p>/s)?.[1].replace(/<[^>]+>/g, '');
  const url = SITE + (route === '/' ? '/' : route + '/');
  const set = (page, pattern, value) => page.replace(pattern, (_, before) => before + value);
  let page = shell.replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
    .replace('<div id="root"></div>', () => `<div id="root">${html.replace(/<title>.*?<\/title>/, '')}</div>`);
  page = set(page, /(rel="canonical" href=")[^"]*/, url);
  page = set(page, /(property="og:url" content=")[^"]*/, url);
  page = set(page, /(property="og:title" content=")[^"]*/, title);
  if (lead) page = set(page, /((?:name="|property="og:)description" content=")[^"]*/g, lead);
  const file = route === '/' ? 'dist/index.html' : `dist${route}/index.html`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page);
}
// client-only: the resume dialog is a portal, and a missing page has to name its own address
mkdirSync('dist/resume', { recursive: true });
for (const file of ['dist/resume/index.html', 'dist/404.html']) writeFileSync(file, shell);
const urls = routes.filter(r => r !== '/hobbies').map(r => `<url><loc>${SITE}${r === '/' ? '/' : r + '/'}</loc></url>`);
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
rmSync('.ssr', { recursive: true, force: true });
console.log(`Prerendered ${routes.length} routes`);
