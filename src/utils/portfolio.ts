import {
  DEEP_DIVE_TABS,
  ENGINEERING_NOTES,
  SHOWCASE_PROJECTS,
  VERIFIED_BENCHMARKS,
  type DeepDiveTab,
  type EngineeringNote,
  type NoteCategory,
  type NoteFilter,
  type ShowcaseProject,
} from '../data/portfolioData';

export interface SearchItem {
  id: string;
  title: string;
  subtitle: string;
  group: 'Architecture' | 'Projects' | 'Benchmarks' | 'Notes';
  keywords: string;
  action:
    | { type: 'section'; targetId: string }
    | { type: 'deepDive'; tabId: DeepDiveTab['id'] }
    | { type: 'project'; projectId: ShowcaseProject['id'] }
    | { type: 'note'; noteId: string };
}

export interface MerkleNode {
  id: string;
  label: string;
  hash: string;
  level: 0 | 1 | 2 | 3; // 3 = leaves, 0 = root
  index: number;
}

export interface MerkleProofResult {
  leafId: string;
  leafIndex: number;
  leafHash: string;
  pathNodeIds: string[];
  siblingNodeIds: string[];
  steps: {
    level: number;
    leftHash: string;
    rightHash: string;
    resultNodeId: string;
    resultHash: string;
    siblingId: string;
  }[];
  rootHash: string;
  verified: boolean;
}

export const MERKLE_NODES: Record<string, MerkleNode> = {
  // Level 3: 8 leaves (4 KiB .vgraph pages)
  L0: { id: 'L0', label: 'Page 0', hash: 'a41e..09b2', level: 3, index: 0 },
  L1: { id: 'L1', label: 'Page 1', hash: '7c93..d104', level: 3, index: 1 },
  L2: { id: 'L2', label: 'Page 2', hash: 'e58b..44f1', level: 3, index: 2 },
  L3: { id: 'L3', label: 'Page 3', hash: '19d0..88a7', level: 3, index: 3 },
  L4: { id: 'L4', label: 'Page 4', hash: '62f4..c310', level: 3, index: 4 },
  L5: { id: 'L5', label: 'Page 5', hash: 'b03a..77e9', level: 3, index: 5 },
  L6: { id: 'L6', label: 'Page 6', hash: '3d71..f528', level: 3, index: 6 },
  L7: { id: 'L7', label: 'Page 7', hash: '8e2c..11d6', level: 3, index: 7 },
  // Level 2: pairwise SHA-NI hashes
  H01: { id: 'H01', label: 'H(0,1)', hash: '4f81..2c9a', level: 2, index: 0 },
  H23: { id: 'H23', label: 'H(2,3)', hash: 'c109..7e3d', level: 2, index: 1 },
  H45: { id: 'H45', label: 'H(4,5)', hash: '90b7..5a11', level: 2, index: 2 },
  H67: { id: 'H67', label: 'H(6,7)', hash: '2e64..9d80', level: 2, index: 3 },
  // Level 1: upper branch hashes
  H03: { id: 'H03', label: 'H(0..3)', hash: 'd73a..41c8', level: 1, index: 0 },
  H47: { id: 'H47', label: 'H(4..7)', hash: '5b18..f092', level: 1, index: 1 },
  // Level 0: Merkle root
  ROOT: { id: 'ROOT', label: '.vprf Root', hash: '9f4c..e21a', level: 0, index: 0 },
};

const LEVEL2_IDS = ['H01', 'H23', 'H45', 'H67'] as const;
const LEVEL1_IDS = ['H03', 'H47'] as const;

/**
 * Computes the exact Merkle verification path and sibling proof nodes
 * for a given 4 KiB .vgraph leaf index (0..7).
 */
export function computeMerkleProof(leafIndex: number): MerkleProofResult {
  const safeIndex = Math.max(0, Math.min(7, Math.floor(leafIndex)));
  const leafId = `L${safeIndex}`;
  const siblingL3Index = safeIndex ^ 1;
  const siblingL3Id = `L${siblingL3Index}`;

  const l2Index = safeIndex >> 1;
  const l2Id = LEVEL2_IDS[l2Index];
  const siblingL2Index = l2Index ^ 1;
  const siblingL2Id = LEVEL2_IDS[siblingL2Index];

  const l1Index = l2Index >> 1;
  const l1Id = LEVEL1_IDS[l1Index];
  const siblingL1Index = l1Index ^ 1;
  const siblingL1Id = LEVEL1_IDS[siblingL1Index];

  const leaf = MERKLE_NODES[leafId];
  const sibL3 = MERKLE_NODES[siblingL3Id];
  const nodeL2 = MERKLE_NODES[l2Id];
  const sibL2 = MERKLE_NODES[siblingL2Id];
  const nodeL1 = MERKLE_NODES[l1Id];
  const sibL1 = MERKLE_NODES[siblingL1Id];
  const root = MERKLE_NODES.ROOT;

  const steps: MerkleProofResult['steps'] = [
    {
      level: 1,
      leftHash: safeIndex % 2 === 0 ? leaf.hash : sibL3.hash,
      rightHash: safeIndex % 2 === 0 ? sibL3.hash : leaf.hash,
      resultNodeId: l2Id,
      resultHash: nodeL2.hash,
      siblingId: siblingL3Id,
    },
    {
      level: 2,
      leftHash: l2Index % 2 === 0 ? nodeL2.hash : sibL2.hash,
      rightHash: l2Index % 2 === 0 ? sibL2.hash : nodeL2.hash,
      resultNodeId: l1Id,
      resultHash: nodeL1.hash,
      siblingId: siblingL2Id,
    },
    {
      level: 3,
      leftHash: l1Index % 2 === 0 ? nodeL1.hash : sibL1.hash,
      rightHash: l1Index % 2 === 0 ? sibL1.hash : nodeL1.hash,
      resultNodeId: 'ROOT',
      resultHash: root.hash,
      siblingId: siblingL1Id,
    },
  ];

  return {
    leafId,
    leafIndex: safeIndex,
    leafHash: leaf.hash,
    pathNodeIds: [leafId, l2Id, l1Id, 'ROOT'],
    siblingNodeIds: [siblingL3Id, siblingL2Id, siblingL1Id],
    steps,
    rootHash: root.hash,
    verified: true,
  };
}

/**
 * Filters engineering notes by topic rail selection.
 */
export function filterNotesByCategory(
  notes: EngineeringNote[],
  category: NoteFilter
): EngineeringNote[] {
  if (category === 'ALL') {
    return notes;
  }
  return notes.filter((note) => note.category === category);
}

/**
 * Computes exact per-category counts for the filter rail.
 */
export function getNoteCategoryCounts(
  notes: EngineeringNote[]
): Record<NoteFilter, number> {
  const counts: Record<NoteFilter, number> = {
    ALL: notes.length,
    SYSTEMS: 0,
    GPU: 0,
    HARDWARE: 0,
    'RF / 6G': 0,
  };
  for (const note of notes) {
    const cat: NoteCategory = note.category;
    counts[cat] += 1;
  }
  return counts;
}

/**
 * Builds the searchable index for the "/" / "Ctrl+K" command palette.
 */
export function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = [];

  for (const tab of DEEP_DIVE_TABS) {
    items.push({
      id: `arch-${tab.id}`,
      title: tab.title,
      subtitle: tab.summary,
      group: 'Architecture',
      keywords: `${tab.title} ${tab.shortTitle} ${tab.summary} ${tab.terminalTitle} ${tab.keyFacts
        .map((f) => `${f.label} ${f.value}`)
        .join(' ')}`,
      action: { type: 'deepDive', tabId: tab.id },
    });
  }

  for (const project of SHOWCASE_PROJECTS) {
    items.push({
      id: `proj-${project.id}`,
      title: `${project.name}${project.stars ? ` (${project.stars})` : ''}`,
      subtitle: project.tagline,
      group: 'Projects',
      keywords: `${project.name} ${project.version} ${project.stack} ${project.tagline} ${project.domain} ${project.targetHardware} ${project.summary} ${project.repoDisplay}`,
      action: { type: 'project', projectId: project.id },
    });
  }

  for (const bench of VERIFIED_BENCHMARKS) {
    items.push({
      id: `bench-${bench.id}`,
      title: `${bench.label}: ${bench.value}`,
      subtitle: bench.context,
      group: 'Benchmarks',
      keywords: `${bench.label} ${bench.value} ${bench.context} velaUma benchmark eval_300 golden.jsonl ctest stress_v24`,
      action: { type: 'section', targetId: 'velauma' },
    });
  }

  for (const note of ENGINEERING_NOTES) {
    items.push({
      id: `note-${note.id}`,
      title: note.title,
      subtitle: `${note.category} · ${note.date} · ${note.readTime}`,
      group: 'Notes',
      keywords: `${note.title} ${note.category} ${note.abstract} ${note.slug}`,
      action: { type: 'note', noteId: note.id },
    });
  }

  return items;
}

/**
 * Filters command palette items with case-insensitive multi-token matching.
 */
export function searchPaletteItems(items: SearchItem[], query: string): SearchItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return items;
  }
  const tokens = normalized.split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    const haystack = `${item.title} ${item.subtitle} ${item.group} ${item.keywords}`.toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  });
}

/**
 * Normalizes a benchmark bar width percentage (clamped between 3% for visual 0 B anchor and 100%).
 */
export function computeBarPercent(value: number, maxValue: number): number {
  if (maxValue <= 0) return 0;
  if (value <= 0) return 3;
  return Math.max(4, Math.min(100, Math.round((value / maxValue) * 1000) / 10));
}

export type RowAccentTone = 'emerald' | 'amber' | 'violet';

const ROW_ACCENT_CYCLE: readonly RowAccentTone[] = ['emerald', 'amber', 'violet'];

/**
 * Deterministic row accent mapping by index: i % 3 -> emerald, amber, violet.
 */
export function getRowAccentTone(index: number): RowAccentTone {
  const safe = Math.abs(Math.floor(index));
  return ROW_ACCENT_CYCLE[safe % 3];
}

export interface RetrievalQualityDatum {
  id: string;
  label: string;
  shortLabel: string;
  dataset: string;
  sampleCount: number;
  percent: number;
  display: string;
  note: string;
}

export const RETRIEVAL_QUALITY_BARS: readonly RetrievalQualityDatum[] = [
  {
    id: 'recall-eval300',
    label: 'Recall@5 (eval_300)',
    shortLabel: 'Recall@5 · eval_300',
    dataset: 'eval_300.jsonl',
    sampleCount: 331,
    percent: 95.95,
    display: '95.95%',
    note: 'Hybrid BM25F + INT4 .vgraph RRF (MRR@10 0.8269)',
  },
  {
    id: 'recall-golden',
    label: 'Recall@5 (golden)',
    shortLabel: 'Recall@5 · golden',
    dataset: 'golden.jsonl',
    sampleCount: 69,
    percent: 92.19,
    display: '92.19%',
    note: 'Curated regression probes across 4 KiB .vgraph pages',
  },
  {
    id: 'ood-golden',
    label: 'OOD rejection (golden)',
    shortLabel: 'OOD reject · golden',
    dataset: 'golden.jsonl',
    sampleCount: 69,
    percent: 100,
    display: '100%',
    note: 'Zero false-positive leaks on out-of-distribution negatives',
  },
];

export interface LatencyStageInput {
  id: 'embed' | 'lex' | 'ivf' | 'rerank' | 'fuse';
  label: string;
  ms: number;
  colorVar: string;
  note: string;
}

export interface LatencyStageTimelineEntry extends LatencyStageInput {
  startMs: number;
  endMs: number;
  sharePct: number;
}

export interface LatencyTimelineResult {
  totalMs: number;
  stages: LatencyStageTimelineEntry[];
}

export const LATENCY_STAGES: readonly LatencyStageInput[] = [
  {
    id: 'embed',
    label: 'embed',
    ms: 14.2,
    colorVar: '--s-embed',
    note: 'Query tokenization & INT8 projection on Zen 1 cores',
  },
  {
    id: 'lex',
    label: 'lex',
    ms: 11.8,
    colorVar: '--s-lex',
    note: 'BM25F postings lookup & SHA-NI .vprf page verification',
  },
  {
    id: 'ivf',
    label: 'ivf',
    ms: 34.6,
    colorVar: '--s-ivf',
    note: 'io_uring O_DIRECT dma-buf + Vulkan RADV INT4 IVF scan',
  },
  {
    id: 'rerank',
    label: 'rerank',
    ms: 19.4,
    colorVar: '--s-rerank',
    note: 'Vega 3 64-lane wavefront subgroupAdd top-k rescoring',
  },
  {
    id: 'fuse',
    label: 'fuse',
    ms: 5.1,
    colorVar: '--s-fuse',
    note: 'Reciprocal Rank Fusion (k=60) & OOD threshold gate',
  },
];

/**
 * Computes cumulative start/end timestamps and percentage shares for per-stage p50 latency.
 */
export function computeLatencyTimeline(
  stages: readonly LatencyStageInput[]
): LatencyTimelineResult {
  const totalMs =
    Math.round(stages.reduce((acc, s) => acc + s.ms, 0) * 10) / 10;
  let cursor = 0;

  const computed: LatencyStageTimelineEntry[] = stages.map((stage) => {
    const startMs = Math.round(cursor * 10) / 10;
    cursor += stage.ms;
    const endMs = Math.round(cursor * 10) / 10;
    const sharePct =
      totalMs > 0 ? Math.round((stage.ms / totalMs) * 1000) / 10 : 0;
    return {
      ...stage,
      startMs,
      endMs,
      sharePct,
    };
  });

  return { totalMs, stages: computed };
}

