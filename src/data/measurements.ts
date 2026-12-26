import { github } from './profile';

export type Measurement = {
  label: string;
  value: number;
  unit: 'ms' | 's' | 'J' | 'GB/s' | 'MiB/s' | 'Hz' | 'ratio' | 'pct' | 'B' | 'count' | 't/s';
  conditions: string;
  runs: number | null;
  source: { file: string; commit?: string; url?: string };
};
type Datum = Measurement & { digits: number; suffix?: string };
type Reading = [string, number, Measurement['unit'], number?, string?];

function series(source: Measurement['source'], runs: number | null, conditions: string, readings: Reading[]): Datum[] {
  return readings.map(([label, value, unit, digits = 2, suffix]) =>
    ({ label, value, unit, digits, suffix, conditions, source, runs }));
}
export function format(m: Datum) {
  const value = m.value.toLocaleString('en-US', { minimumFractionDigits: m.digits, maximumFractionDigits: m.digits });
  return value + (m.suffix ?? (m.unit === 'pct' ? '%' : m.unit === 'ratio' ? '' : ' ' + m.unit));
}
export const speedup = (baseline: number, elapsed: number) => baseline / elapsed;
export const reduction = (baseline: number, elapsed: number) => (baseline - elapsed) / baseline * 100;

export const voice = 'Haier BYM45-21311 with Core i3-10110U, Intel UHD CML GT2 and 8 GB DDR4-2400. Same 47.36 s voiceover at 48 kHz.';
const voxSource = { file: 'readme.md', commit: 'acac128', url: github + '/vox/blob/acac128/readme.md' };
function audio(label: string, ms: number, joules: number, detail = '') {
  const [time, energy] = series(voxSource, null, voice + ' ' + label, [
    [label, ms, 'ms', 0], ['Energy', joules, 'J'],
  ]);
  return { time, energy, detail };
}
export const vox = {
  rust: audio('deepFilter, official Rust tool, CPU', 7046, 58.73),
  studio: audio('vox, CPU and integrated GPU, with studioBroadcast mastering', 1718, 19.36, '-16.02 LUFS, -1.50 dBTP'),
  cpu: audio('vox, CPU only, 4 AVX2 threads', 1268, 15.98, '70.48 dB parity, 0.00 ms lag'),
  gpu: audio('vox, CPU and integrated GPU', 1093, 14.10),
};
export const voxRatio = speedup(vox.rust.time.value, vox.gpu.time.value);
export const gpuSaving = reduction(vox.cpu.time.value, vox.gpu.time.value);

/** Every search reading was taken on this machine. Each page prints it once, above its readings. */
export const zero = 'AMD Athlon 200GE (2 cores, 4 threads), Radeon Vega 3 (3 CUs), 8 GB DDR4-2400, 256 GB NVMe, Linux 6.14.';
export const corpus = '3,222 text files (99,196 chunks) and 479 visual files (7,163 vectors).';
const phaseB = 'eval_300.jsonl, 331 queries (296 positive, 35 out of distribution).';
const golden = 'eval/golden.jsonl, 69 queries (64 positive, 5 out of distribution).';
const evalFile = 'evalPhaseBV241.json';
function vela(file: string, runs: number | null, setup: string, readings: Reading[]) {
  return series({ file: 'results/' + file, url: github + '/velaUma/blob/main/results/' + file },
    runs, setup, readings);
}
export const evaluation = vela(evalFile, 1, corpus + ' ' + phaseB, [
  ['Recall@5', .9595, 'ratio', 4], ['MRR@10', .8269, 'ratio', 4], ['Top-1', .7297, 'ratio', 4],
  ['OOD reject', .9429, 'ratio', 4], ['p50', 85.14, 'ms'], ['p95', 135.84, 'ms'], ['HDD read', 0, 'B', 0],
]);
export const goldenEval = vela('evalGoldenV241.json', null, corpus + ' ' + golden, [
  ['Recall@5', .9219, 'ratio', 4], ['MRR@10', .7730, 'ratio', 4], ['OOD reject', 1, 'ratio', 4],
  ['p50', 81.24, 'ms'], ['p95', 116.62, 'ms'], ['HDD read', 0, 'B', 0],
]);
const classes: [string, number, number, number?][] = [
  ['HEX', 65.55, 16, .875], ['FIG', 66.07, 4, .750], ['FILTER', 70.41, 35, 1],
  ['PART', 71.91, 43, .907], ['IDENT', 76.87, 64, 1], ['PHRASE', 85.89, 34, 1],
  ['OOD', 99.34, 35], ['PATH', 104.91, 25, 1], ['NL', 114.48, 75, .933],
];
export const latency = classes.map(([label, ms, n, score]) => {
  const readings: Reading[] = [[label, ms, 'ms']];
  if (score != null) readings.push(['Recall@5', score, 'ratio', 3]);
  const [time, recall] = vela(evalFile, 1, corpus + ' ' + phaseB + ' ' + label + ', n=' + n, readings);
  return { time, recall, n };
});
export const rerank = vela('phase2Rerank.json', 10, '1,000,000 vectors, 8 queries, topK=10. Rotated trials after 1 warmup.', [
  ['CPU 4T INT4', 112.75, 'ms'], ['CPU 4T INT8', 88.81, 'ms'], ['POSIX pipe INT4', 68.08, 'ms'],
  ['velaUma verified INT4', 39.94, 'ms'], ['velaUma verified INT8', 78.85, 'ms'],
  ['INT4 reranking verification overhead', 1.38, 'pct'], ['Tamper cases caught', 6, 'count', 0, '/6'],
]);
export const rerankRatio = speedup(rerank[0].value, rerank[3].value);
export const storage = vela('phase1Storage.json', 10, 'NVMe storage and SHA-NI throughput.', [
  ['Raw io_uring', 1566.62, 'MiB/s'], ['Verified 2T', 1562.21, 'MiB/s'], ['Verified 4T', 1561.35, 'MiB/s'], ['Paired 4T storage verification overhead', .34, 'pct'],
  ['Pure SHA-NI 1T', 749.96, 'MiB/s'], ['Pure SHA-NI 2T', 1469.93, 'MiB/s'], ['Pure SHA-NI 4T', 2648.80, 'MiB/s'],
]);
export const bus = vela('gateG1Bus.json', 30, 'Vega 3 bandwidth under contention, relative to solo.', [
  ['Solo', 32.004, 'GB/s', 3], ['conc2', 17.854, 'GB/s', 3], ['conc2 change', -44.23, 'pct'],
  ['conc4', 16.475, 'GB/s', 3], ['conc4 change', -48.55, 'pct'],
]);
export const sched = vela('gateG5Scx.json', 30, 'Median GPU bandwidth. Trial count per scheduler.', [
  ['scxVela', 28.119, 'GB/s', 3], ['EEVDF', 18.273, 'GB/s', 3],
]);
export const pascal = 'GTX 1080 Max-Q, CUDA 11.8, sm_61.';
const log = { file: 'POC_LOG.md' };
export const batch = series(log, null, 'Persistent batch, 50,000 vectors, 384 dimensions, 100 queries.', [
  ['GPU', 4.80, 'ms'], ['CPU', 27.86, 'ms'], ['Speedup reported in log', 5.80, 'ratio', 2, 'x'],
]);
export const transient = series(log, null, 'Transient CLI, 126 vectors, 768 dimensions.', [
  ['GPU', 198.58, 'ms'], ['CPU', 10.62, 'ms'], ['Speedup', .05, 'ratio', 2, 'x'],
]);
export const thermal = series(log, 1, 'llama.cpp 7B Q4_K_M, 79 iterations over 35.54 min at a 72-76 C plateau.', [
  ['Median decode', 31.58, 't/s'],
]);

export const benchmarks: Measurement[] = [
  ...Object.values(vox).flatMap(row => [row.time, row.energy]),
  ...latency.flatMap(row => row.recall ? [row.time, row.recall] : [row.time]),
  ...evaluation, ...goldenEval, ...rerank, ...storage, ...bus, ...sched, ...batch, ...transient, ...thermal,
];
