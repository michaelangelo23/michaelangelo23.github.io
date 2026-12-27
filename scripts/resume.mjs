import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createServer as createNetServer } from 'node:net';
import { tmpdir } from 'node:os';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { resumeFingerprintSource } from '../src/utils/portfolio.ts';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const OUT_PDF = join(ROOT, 'public', 'Mickel-Angelo-Castroverde-Resume.pdf');
const LOCK_FILE = join(ROOT, 'scripts', 'resume.lock');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  for (const path of candidates) {
    if (existsSync(path)) return path;
  }
  throw new Error('Chrome binary not found; set CHROME_PATH');
}

function getFreePort() {
  return new Promise((res, rej) => {
    const srv = createNetServer();
    srv.unref();
    srv.on('error', rej);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      const port = typeof addr === 'object' && addr ? addr.port : 0;
      srv.close((err) => (err ? rej(err) : res(port)));
    });
  });
}

function startStaticServer() {
  const srv = createServer((req, res) => {
    const rawPath = (req.url || '/').split('?')[0].split('#')[0];
    let decoded;
    try { decoded = decodeURIComponent(rawPath); } catch { res.writeHead(400); res.end(); return; }
    const rel = decoded === '/' ? 'index.html' : decoded.replace(/^\/+/, '');
    let target = resolve(DIST, rel);
    if (target !== DIST && !target.startsWith(DIST + sep)) {
      res.writeHead(403); res.end(); return;
    }
    if (existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
    if (!existsSync(target)) {
      res.writeHead(404); res.end('Not found'); return;
    }
    const ext = extname(target).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(readFileSync(target));
  });
  return new Promise((res, rej) => {
    srv.on('error', rej);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      res({ srv, port: typeof addr === 'object' && addr ? addr.port : 0 });
    });
  });
}

async function waitForJson(url, tries = 40) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return await res.json();
    } catch { /* chrome still starting */ }
    await sleep(250);
  }
  throw new Error('Timed out waiting for Chrome DevTools endpoint');
}

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.ready = new Promise((res, rej) => {
      this.ws.addEventListener('open', res);
      this.ws.addEventListener('error', rej);
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { res, rej } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) rej(new Error(JSON.stringify(msg.error)));
        else res(msg.result);
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((res, rej) => this.pending.set(id, { res, rej }));
  }
  async eval(expression) {
    const r = await this.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text || JSON.stringify(r.exceptionDetails));
    return r.result.value;
  }
  close() {
    this.ws.close();
  }
}

if (!existsSync(join(DIST, 'index.html'))) {
  throw new Error('dist/index.html missing; run npm run build first');
}

function newestMtime(dir) {
  let latest = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) latest = Math.max(latest, newestMtime(full));
    else if (!full.endsWith('.test.ts')) latest = Math.max(latest, statSync(full).mtimeMs);
  }
  return latest;
}

const distTime = statSync(join(DIST, 'index.html')).mtimeMs;
const srcTime = Math.max(statSync(join(ROOT, 'index.html')).mtimeMs, newestMtime(join(ROOT, 'src')));
if (srcTime > distTime + 1) {
  throw new Error('dist/ is older than src/; run npm run build before generating resume.pdf and resume.lock');
}

const chrome = findChrome();
const cdpPort = await getFreePort();
const profile = join(tmpdir(), 'myweb2-resume-' + Date.now());
mkdirSync(profile, { recursive: true });
mkdirSync(join(ROOT, 'public'), { recursive: true });

const { srv, port: httpPort } = await startStaticServer();
const pageUrl = `http://127.0.0.1:${httpPort}/resume/`;
const proc = spawn(chrome, [
  '--headless=new',
  `--remote-debugging-port=${cdpPort}`,
  `--user-data-dir=${profile}`,
  '--no-first-run',
  '--no-default-browser-check',
  '--disable-gpu-sandbox',
  'about:blank',
], { stdio: 'ignore' });

let cdp;
try {
  const targets = await waitForJson(`http://127.0.0.1:${cdpPort}/json/list`);
  const target = targets.find((t) => t.type === 'page') || targets[0];
  if (!target?.webSocketDebuggerUrl) throw new Error('No CDP page target found');
  cdp = new CDP(target.webSocketDebuggerUrl);
  await cdp.ready;
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  const loaded = new Promise((res) => {
    const onMsg = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.method === 'Page.loadEventFired') {
        cdp.ws.removeEventListener('message', onMsg);
        res();
      }
    };
    cdp.ws.addEventListener('message', onMsg);
  });
  await cdp.send('Page.navigate', { url: pageUrl });
  await Promise.race([loaded, sleep(15000)]);

  const opened = await cdp.eval(`(async () => {
    const end = Date.now() + 15000;
    while (Date.now() < end) {
      const h2 = document.querySelector('dialog.resume[open] article h2');
      if (h2 && h2.textContent && h2.textContent.trim().length > 0) {
        await document.fonts.ready;
        return h2.textContent.trim();
      }
      await new Promise(r => setTimeout(r, 100));
    }
    return '';
  })()`);
  if (!opened) throw new Error('Resume dialog did not open');
  // Chrome prints a variable font as Type 3 outlines; static files embed as TrueType
  const faces = [400, 500, 600].map((w) => `@font-face{font-family:InterPrint;font-weight:${w};src:url(data:font/woff2;base64,${readFileSync(join(ROOT, 'scripts', 'fonts', `inter-${w}.woff2`)).toString('base64')})}`).join('');
  await cdp.eval(`(async () => {
    document.head.append(Object.assign(document.createElement('style'), { textContent: ${JSON.stringify(faces + ':root{--font-ui:InterPrint,sans-serif}')} }));
    await Promise.all([400, 500, 600].map(w => document.fonts.load(w + ' 16px InterPrint')));
  })()`);
  await sleep(150);

  const { data } = await cdp.send('Page.printToPDF', {
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: false,
  });
  const pdf = Buffer.from(data, 'base64');
  if (pdf.subarray(0, 5).toString('latin1') !== '%PDF-') {
    throw new Error('Generated output is not a valid PDF');
  }
  const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g) ?? []).length;
  if (pages !== 1) {
    throw new Error(`Expected exactly 1 A4 page, got ${pages}`);
  }

  writeFileSync(OUT_PDF, pdf);
  const hash = createHash('sha256').update(JSON.stringify(resumeFingerprintSource())).digest('hex');
  writeFileSync(LOCK_FILE, hash + '\n', 'utf8');
  console.log(`Generated ${OUT_PDF} (${pdf.length} B, ${pages} page, sha256=${hash.slice(0, 12)})`);
} finally {
  if (cdp) {
    try { cdp.close(); } catch { /* already closed */ }
  }
  proc.kill();
  await new Promise((r) => {
    proc.once('exit', r);
    setTimeout(r, 1500);
  });
  await new Promise((r) => srv.close(r));
  try { rmSync(profile, { recursive: true, force: true }); } catch { /* profile dir may still be locked */ }
}
