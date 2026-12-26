import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { computeMerkleProof, hasRead, initialOpenProjects, markRead, parseRoute, resolveSavedMotion, resumeFingerprintSource, toggleOpenProject } from './portfolio';
import { benchmarks, evaluation, format, gpuSaving, latency, reduction, rerankRatio, speedup, vox, voxRatio } from '../data/measurements';
import { filterNotes, notes } from '../data/notes';
import { certificates, credly, tools } from '../data/profile';
import { projects, ports } from '../data/projects';
import { categories, photos } from '../data/hobbies';

test('Home, project, note, heading and photo hashes parse independently', () => {
  assert.deepEqual(parseRoute('#/'), { page: 'home' });
  assert.deepEqual(parseRoute(''), { page: 'home' });
  assert.deepEqual(parseRoute('#/?bench=storage'), { page: 'home' });
  assert.deepEqual(parseRoute('#/?bench=proof'), { page: 'home' });
  assert.deepEqual(parseRoute('#/about'), { page: 'about' });
  assert.deepEqual(parseRoute('#/resume'), { page: 'resume' });
  assert.deepEqual(parseRoute('#/projects'), { page: 'projects' });
  assert.deepEqual(parseRoute('#/projects/vox'), { page: 'projects', slug: 'vox' });
  assert.deepEqual(parseRoute('#/projects/Silia'), { page: 'projects', slug: 'silia' });
  assert.deepEqual(parseRoute('#/notes?topic=gpu'), { page: 'notes', topic: 'gpu' });
  assert.deepEqual(parseRoute('#/notes/slug/heading'), { page: 'note', slug: 'slug', heading: 'heading' });
  assert.deepEqual(parseRoute('#/hobbies/id'), { page: 'hobbies', cat: 'all', id: 'id' });
  for (const cat of ['all', ...Object.keys(categories)])
    assert.deepEqual(parseRoute('#/hobbies?cat=' + cat), { page: 'hobbies', cat });
});

test('Unknown pages, invalid filters and extra segments are rejected', () => {
  for (const hash of ['#main', '#/missing', '#/about/test', '#/resume/extra', '#/projects/other', '#/projects/vox/x',
    '#/?bench=invalid', '#/?foo=bar',
    '#/notes?topic=constructor', '#/notes?cat=gpu', '#/notes/a/b/c', '#/notes//x',
    '#/hobbies/a/b', '#/hobbies?cat=unknown', '#/notes?topic=gpu&topic=all'])
    assert.equal(parseRoute(hash).page, 'unknown', hash);
});

test('Recorded vox timings give 6.4x and a 13.8 percent saving', () => {
  assert.equal(speedup(7046, 1093), voxRatio);
  assert.equal(voxRatio.toFixed(1), '6.4');
  assert.notEqual(voxRatio.toFixed(1), '6.5');
  assert.equal(reduction(1268, 1093), gpuSaving);
  assert.equal(gpuSaving.toFixed(1), '13.8');
  assert.equal(Math.round(gpuSaving), 14);
  assert.equal(rerankRatio.toFixed(2), '2.82');
  assert.equal(format(vox.gpu.energy), '14.10\u00a0J');
  assert.equal(format(evaluation[6]), '0\u00a0B');
  assert.equal(vox.gpu.time.runs, null);
});

test('All benchmarks include finite values, units, setup, trial metadata and source', () => {
  assert.ok(benchmarks.length > 50);
  for (const m of benchmarks) {
    assert.ok(m.label.trim() && m.unit && m.conditions.trim() && m.source.file.trim(), m.label);
    assert.ok(Number.isFinite(m.value));
    assert.ok(m.runs === null || (Number.isInteger(m.runs) && m.runs > 0));
    if (m.source.url) assert.equal(new URL(m.source.url).protocol, 'https:');
  }
  assert.equal(latency.reduce((sum, row) => sum + row.n, 0), 331);
  assert.equal(new Set(benchmarks.map(m => m.source.file)).size, 8);
});

test('Portfolio inventory and the empty contact sheet match the supplied record', () => {
  assert.deepEqual(projects.map(p => p.name), ['velaUma', 'vox', 'Silia', 'MalAware', 'GRRRS', 'CaroLink', 'OpenVindex', 'JavaLlama']);
  assert.equal(projects.filter(p => !p.url).length, 2);
  assert.equal(new Set(certificates.map(c => c.title)).size, 14);
  assert.equal(certificates.length, 14);
  for (const c of certificates) if (c.url) assert.equal(new URL(c.url).protocol, 'https:');
  assert.equal(ports.length, 8);
  assert.equal(notes.length, 5);
  assert.equal(photos.length, 0);
  assert.ok(photos.every(p => p.imageUrl.startsWith('./hobbies/')));
  const bannedPrinter = new RegExp(['ep', 'son'].join('') + '|l5' + '290|eu-?23' + '6w', 'i');
  assert.equal(bannedPrinter.test(JSON.stringify({ projects, notes })), false);
});

test('Merkle proof path and sibling sets are disjoint across all 8 leaves', () => {
  for (let i = 0; i < 8; i++) {
    const proof = computeMerkleProof(i);
    assert.equal(proof.leafId, 'L' + i);
    assert.equal(proof.pathNodeIds.length, 4);
    assert.equal(proof.siblingNodeIds.length, 3);
    assert.equal(proof.pathNodeIds[proof.pathNodeIds.length - 1], 'ROOT');
    const pathSet = new Set(proof.pathNodeIds);
    for (const s of proof.siblingNodeIds) assert.equal(pathSet.has(s), false);
  }
});

test('Topic filters preserve the zero-count RF category', () => {
  assert.deepEqual(filterNotes('all'), notes);
  assert.equal(filterNotes('systems').length, 2);
  assert.equal(filterNotes('gpu')[0].slug, 'vox-integrated-gpu');
  assert.equal(filterNotes('hardware').length, 2);
  assert.deepEqual(filterNotes('rf'), []);
});

test('Read history is per note, idempotent and safe when storage fails', () => {
  const data = new Map<string, string>();
  const store = { getItem: (key: string) => data.get(key) ?? null, setItem: (k: string, v: string) => data.set(k, v) };
  const slug = notes[0].slug;
  assert.equal(hasRead(slug, store), false);
  markRead(slug, store);
  markRead(slug, store);
  assert.equal(data.size, 1);
  assert.equal(hasRead(slug, store), true);
  assert.equal(hasRead(notes[1].slug, store), false);
  const denied = () => { throw new Error('Storage denied'); };
  const blocked = { getItem: denied, setItem: denied };
  assert.doesNotThrow(() => markRead(slug, blocked));
  assert.equal(hasRead(slug, blocked), false);
});

test('Saved motion preserves reduced-motion for legacy awake values', () => {
  assert.equal(resolveSavedMotion(null), undefined);
  assert.equal(resolveSavedMotion('awake'), undefined);
  assert.equal(resolveSavedMotion('asleep'), 'off');
  assert.equal(resolveSavedMotion('override'), 'on');
});

test('Open project rows keep the active URL synced as rows open and close', () => {
  const s1 = toggleOpenProject([], 'vox');
  assert.deepEqual(s1, { openSlugs: ['vox'], hash: '#/projects/vox' });
  const s2 = toggleOpenProject(s1.openSlugs, 'silia');
  assert.deepEqual(s2, { openSlugs: ['vox', 'silia'], hash: '#/projects/silia' });
  const s3 = toggleOpenProject(s2.openSlugs, 'vox');
  assert.deepEqual(s3, { openSlugs: ['silia'], hash: '#/projects/silia' });
  const s4 = toggleOpenProject(s3.openSlugs, 'silia');
  assert.deepEqual(s4, { openSlugs: [], hash: '#/projects' });
  const s5 = toggleOpenProject(s2.openSlugs, 'silia');
  assert.deepEqual(s5, { openSlugs: ['vox'], hash: '#/projects/vox' });
  assert.deepEqual(initialOpenProjects('silia', ['vox', 'silia', 'invalid']), ['vox', 'silia']);
});

test('Every tool belongs to a project on this site', () => {
  const slugs = new Set(projects.map(p => p.slug));
  const names = tools.flatMap(g => g.items.map(t => t.name));
  assert.equal(new Set(names).size, names.length);
  for (const { items } of tools) for (const t of items) assert.ok(t.used.length && t.used.every(s => slugs.has(s)), t.name);
});

test('Eight certificates have a Credly badge, and its link goes to Credly', () => {
  const badges = certificates.filter(c => c.badge);
  assert.equal(badges.length, 8);
  assert.equal(new Set(badges.map(c => c.badge!.name)).size, 8);
  for (const c of badges) assert.ok(c.url?.startsWith('https://www.credly.com/badges/') && c.issued, c.title);
  assert.equal(credly, 'https://www.credly.com/users/mncastrov');
});

test('vox source points to lowercase readme.md and resume keeps five certificates', () => {
  assert.equal(vox.gpu.time.source.file, 'readme.md');
  assert.ok(vox.gpu.time.source.url?.endsWith('/readme.md'));
  assert.equal(certificates.filter(c => c.resume !== false).length, 5);
});

test('Static A4 resume PDF exists, has one page, and matches resume.lock', () => {
  const root = join(import.meta.dirname, '..', '..');
  const pdfPath = join(root, 'public', 'Mickel-Angelo-Castroverde-Resume.pdf');
  const lockPath = join(root, 'scripts', 'resume.lock');
  assert.ok(existsSync(pdfPath), 'Run npm run resume to generate public/Mickel-Angelo-Castroverde-Resume.pdf');
  assert.ok(existsSync(lockPath), 'Run npm run resume to generate scripts/resume.lock');
  const pdf = readFileSync(pdfPath);
  assert.equal(pdf.subarray(0, 5).toString('latin1'), '%PDF-');
  assert.ok(pdf.length > 5000, `Unexpected small PDF size: ${pdf.length}`);
  const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g) ?? []).length;
  assert.equal(pages, 1, `Expected 1 PDF page, got ${pages}`);
  const actual = createHash('sha256').update(JSON.stringify(resumeFingerprintSource())).digest('hex');
  const locked = readFileSync(lockPath, 'utf8').trim();
  assert.equal(actual, locked, 'Resume content changed; run npm run build && npm run resume && npm run build');
});
