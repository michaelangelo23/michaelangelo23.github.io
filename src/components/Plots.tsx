import { batch, evaluation, format, latency, pascal, rerank, rerankRatio, speedup, storage, transient, voice, vox } from '../data/measurements';
import { Source } from './Benchmarks';
import { Plot } from './Plot';

const QUERY_CLASS_LABELS: Record<string, string> = {
  HEX: 'Hex code',
  FIG: 'Figure reference',
  FILTER: 'Filtered query',
  PART: 'Part number',
  IDENT: 'Identifier',
  PHRASE: 'Exact phrase',
  OOD: 'Out of distribution',
  PATH: 'File path',
  NL: 'Natural language',
};

const [, , , oodReject, p50, p95] = evaluation;

export function LatencyPlot() {
  const rows = [...latency].sort((a, b) => a.time.value - b.time.value).map(({ time, recall, n }) => ({
    label: QUERY_CLASS_LABELS[time.label] ?? time.label,
    value: time.value,
    text: format(time),
    cells: [recall ? format(recall) : { text: `${Math.round(oodReject.value * n)} of ${n} rejected`, head: '' }, String(n)] as const,
  }));
  return (
    <figure className="plot-figure">
      <h3>Median total time by query class, ms</h3>
      <Plot rows={rows} max={140} step={20} heads={['Recall@5', 'Queries']} marks={[{ at: p50.value, label: 'p50' }, { at: p95.value, label: 'p95' }]} />
      <figcaption>
        <p>Dashed lines are p50 ({format(p50)}) and p95 ({format(p95)}) over every query.</p>
        <Source data={evaluation[0]} />
      </figcaption>
    </figure>
  );
}

export function RerankPlot() {
  const [cpuInt4, cpuInt8, , velaInt4] = rerank;
  const [overhead, tamper] = rerank.slice(5);
  const rows = rerank.slice(0, 5).sort((a, b) => a.value - b.value)
    .map(m => ({ label: m.label, value: m.value, text: format(m), base: !m.label.startsWith('velaUma') }));
  return (
    <figure className="plot-figure">
      <h3>Reranking 1 million vectors, ms</h3>
      <Plot rows={rows} max={120} step={20} />
      <dl className="plot-facts">
        {[overhead, tamper].map(m => <div key={m.label}><dt>{m.label}</dt><dd className="num">{format(m)}</dd></div>)}
      </dl>
      <figcaption>
        <p>4-bit reranking on the GPU was {rerankRatio.toFixed(2)} times faster than four CPU threads on the same 4-bit data ({format(cpuInt4)}). Against the faster CPU 4T INT8 baseline ({format(cpuInt8)}), it was {speedup(cpuInt8.value, velaInt4.value).toFixed(2)} times faster.</p>
        <Source data={rerank[0]} />
      </figcaption>
    </figure>
  );
}

export function StoragePlot() {
  const overhead = storage[3];
  const rows = storage.filter(m => m.unit === 'MiB/s')
    .map(m => ({ label: m.label, value: m.value, text: format(m), base: m.label.startsWith('Pure') }));
  return (
    <figure className="plot-figure">
      <h3>Storage and verification, MiB/s</h3>
      <Plot rows={rows} max={3000} step={500} />
      <dl className="plot-facts">
        <div><dt>{overhead.label}</dt><dd className="num">{format(overhead)}</dd></div>
      </dl>
      <figcaption><Source data={storage[0]} /></figcaption>
    </figure>
  );
}

export function VoxPlot() {
  const rows = [vox.gpu, vox.cpu, vox.studio, vox.rust].map(({ time, energy }) => ({
    label: { [vox.gpu.time.label]: 'vox, CPU and GPU', [vox.cpu.time.label]: 'vox, CPU only', [vox.studio.time.label]: 'vox, with mastering', [vox.rust.time.label]: 'deepFilter, Rust' }[time.label]!,
    value: time.value, text: format(time), base: time === vox.rust.time,
    cells: [format(energy), time === vox.studio.time || time === vox.rust.time ? '' : speedup(vox.rust.time.value, time.value).toFixed(1) + 'x'] as const,
  }));
  return (
    <figure className="plot-figure">
      <h3>Time to denoise one 47.36 s voiceover, ms</h3>
      <Plot rows={rows} max={8000} step={2000} heads={['Energy', 'Speed']} />
      <figcaption>
        <p>Speed is against deepFilter, the official Rust tool, on the same laptop. The mastering run does extra work, so it has no speed figure.</p>
        <Source data={vox.gpu.time} conditions={voice} />
      </figcaption>
    </figure>
  );
}

export function PascalPlot() {
  const race = ([gpu, cpu]: typeof batch) => [gpu, cpu].map(m => ({ label: m.label, value: m.value, text: format(m), base: m === cpu }));
  return (
    <figure className="plot-figure">
      <h3>50,000 vectors in a running batch, ms</h3>
      <Plot rows={race(batch)} max={30} step={10} />
      <h3>126 vectors in a one-off command, ms</h3>
      <Plot rows={race(transient)} max={200} step={50} />
      <figcaption>
        <p>The GPU lost the small job. Starting CUDA (cuInit and context setup) took longer than the work.</p>
        <Source data={batch[0]} conditions={pascal} />
      </figcaption>
    </figure>
  );
}
