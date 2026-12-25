import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ENGINEERING_NOTES,
  HERO_TERMINAL_TABS,
  SHOWCASE_PROJECTS,
} from '../data/portfolioData';
import {
  LATENCY_STAGES,
  RETRIEVAL_QUALITY_BARS,
  buildSearchIndex,
  computeBarPercent,
  computeLatencyTimeline,
  computeMerkleProof,
  filterNotesByCategory,
  getNoteCategoryCounts,
  getRowAccentTone,
  searchPaletteItems,
} from './portfolio';

test('computeMerkleProof returns exact sibling path to ROOT for leaf 3', () => {
  const proof = computeMerkleProof(3);
  assert.equal(proof.leafId, 'L3');
  assert.deepEqual(proof.pathNodeIds, ['L3', 'H23', 'H03', 'ROOT']);
  assert.deepEqual(proof.siblingNodeIds, ['L2', 'H01', 'H47']);
  assert.equal(proof.steps.length, 3);
  assert.equal(proof.rootHash, '9f4c..e21a');
  assert.equal(proof.verified, true);
});

test('computeMerkleProof clamps out-of-range leaf indices cleanly', () => {
  assert.equal(computeMerkleProof(-5).leafId, 'L0');
  assert.equal(computeMerkleProof(99).leafId, 'L7');
});

test('filterNotesByCategory filters accurately across all topics', () => {
  assert.equal(filterNotesByCategory(ENGINEERING_NOTES, 'ALL').length, ENGINEERING_NOTES.length);
  const gpuNotes = filterNotesByCategory(ENGINEERING_NOTES, 'GPU');
  assert.ok(gpuNotes.length >= 2);
  assert.ok(gpuNotes.every((n) => n.category === 'GPU'));

  const rfNotes = filterNotesByCategory(ENGINEERING_NOTES, 'RF / 6G');
  assert.ok(rfNotes.length >= 2);
  assert.ok(rfNotes.every((n) => n.category === 'RF / 6G'));
});

test('getNoteCategoryCounts sums to ALL count', () => {
  const counts = getNoteCategoryCounts(ENGINEERING_NOTES);
  const sum = counts.SYSTEMS + counts.GPU + counts.HARDWARE + counts['RF / 6G'];
  assert.equal(sum, counts.ALL);
  assert.equal(counts.ALL, ENGINEERING_NOTES.length);
});

test('command palette search filters across all 7 verified projects, architecture, benchmarks, and notes', () => {
  const index = buildSearchIndex();
  assert.equal(SHOWCASE_PROJECTS.length, 7);
  assert.ok(index.length >= 17);

  const merkleResults = searchPaletteItems(index, 'Merkle');
  assert.ok(merkleResults.some((item) => item.id === 'arch-merkle'));
  assert.ok(merkleResults.some((item) => item.group === 'Notes'));

  const malawareResults = searchPaletteItems(index, 'MalAware PE');
  assert.ok(malawareResults.some((item) => item.id === 'proj-malaware'));

  const voxResults = searchPaletteItems(index, 'vox audio');
  assert.ok(voxResults.some((item) => item.id === 'proj-vox'));

  const carolinkResults = searchPaletteItems(index, 'CaroLink Supabase');
  assert.ok(carolinkResults.some((item) => item.id === 'proj-carolink'));

  const pascalResults = searchPaletteItems(index, 'dp4a 320.3');
  assert.ok(pascalResults.some((item) => item.id === 'proj-openvindex'));

  const emptyResults = searchPaletteItems(index, 'nonexistent_xyz_token');
  assert.equal(emptyResults.length, 0);
});

test('HERO_TERMINAL_TABS defines all 4 switchable telemetry tabs', () => {
  assert.deepEqual(
    HERO_TERMINAL_TABS.map((t) => t.id),
    ['whoami', 'velauma', 'hardware', 'repos']
  );
});

test('computeBarPercent returns safe bounded percentages including 0 B baseline', () => {
  assert.equal(computeBarPercent(0, 128), 3);
  assert.equal(computeBarPercent(85.1, 312), 27.3);
  assert.equal(computeBarPercent(312, 312), 100);
  assert.equal(computeBarPercent(10, 0), 0);
});

test('getRowAccentTone cycles deterministically through emerald, amber, violet', () => {
  assert.equal(getRowAccentTone(0), 'emerald');
  assert.equal(getRowAccentTone(1), 'amber');
  assert.equal(getRowAccentTone(2), 'violet');
  assert.equal(getRowAccentTone(3), 'emerald');
  assert.equal(getRowAccentTone(4), 'amber');
  assert.equal(getRowAccentTone(5), 'violet');
});

test('computeLatencyTimeline sums all 5 stages to exact 85.1 ms p50', () => {
  const result = computeLatencyTimeline(LATENCY_STAGES);
  assert.equal(result.stages.length, 5);
  assert.deepEqual(
    result.stages.map((s) => s.id),
    ['embed', 'lex', 'ivf', 'rerank', 'fuse']
  );
  assert.equal(result.totalMs, 85.1);
  assert.equal(result.stages[0].startMs, 0);
  assert.equal(result.stages[4].endMs, 85.1);
  assert.equal(RETRIEVAL_QUALITY_BARS.length, 3);
});
