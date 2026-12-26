import { useState, type CSSProperties } from 'react';
import {
  type Measurement, batch, bus, evaluation, format, goldenEval, latency, pascal, rerank, rerankRatio,
  sched, speedup, storage, thermal, transient, voice, vox, voxRatio, zero,
} from '../data/measurements';
import { Chevron } from './Chevron';

export function Source({ data, conditions = data.conditions }: { data: Measurement; conditions?: string }) {
  const { source, runs } = data;
  const path = <code>{source.file}</code>;
  return (
    <p className="source small">
      {conditions} {runs === null
        ? 'Run count not recorded' + (source.commit ? ' in readme' : '')
        : runs === 1 ? '1 run' : runs + ' trials'}. {source.url ? <a href={source.url}>{path}</a> : path}
      {source.commit && <> at <code>{source.commit}</code></>}
    </p>
  );
}

export function Results({ title, data }: { title: string; data: typeof evaluation }) {
  return (
    <div className="result">
      <h3>{title}</h3>
      <div className="table-scroll">
        <table aria-label={title}>
          <tbody>
            {data.map(m => (
              <tr key={m.label}>
                <th scope="row">{m.label}</th>
                <td>{format(m)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Source data={data[0]} />
    </div>
  );
}

type Bar = { label: string; valueText: string; ratio: number; detail: string; tone?: 'highlight' | 'emerald' };
function Bars({ rows, inline = false }: { rows: Bar[]; inline?: boolean }) {
  return (
    <ol className={'bars small' + (inline ? ' bars-inline' : '')}>
      {rows.map(row => (
        <li key={row.label}>
          <div className="bar-heading">
            <strong>{row.label}</strong>
            <span className="num">{row.valueText}</span>
          </div>
          <div aria-hidden="true" className="bar-track">
            <div
              className={'bar' + (row.tone ? ' ' + row.tone : '')}
              style={{ '--v': Math.max(0.02, Math.min(1, row.ratio)) } as CSSProperties}
            />
          </div>
          <span className="muted">{row.detail}</span>
        </li>
      ))}
    </ol>
  );
}

export function VoxChart({ compact = false }: { compact?: boolean }) {
  const [mode, setMode] = useState<'time' | 'speed'>('time');
  const entries = mode === 'time'
    ? (compact ? [vox.gpu, vox.cpu, vox.rust] : [vox.gpu, vox.cpu, vox.studio, vox.rust])
    : [vox.gpu, vox.cpu, vox.rust];
  const maxMs = vox.rust.time.value;
  const maxSpeed = speedup(vox.rust.time.value, vox.gpu.time.value);
  const rows: Bar[] = entries.map(({ time, energy, detail }) => {
    const ratio = mode === 'time' ? time.value / maxMs : speedup(vox.rust.time.value, time.value) / maxSpeed;
    const valueText = mode === 'time' ? format(time) : speedup(vox.rust.time.value, time.value).toFixed(1) + 'x';
    return {
      label: time.label,
      valueText,
      ratio,
      detail: compact ? format(energy) : [format(energy), detail].filter(Boolean).join(', '),
      tone: time === vox.gpu.time ? 'highlight' : undefined,
    };
  });
  return (
    <figure className="figure">
      <div className="chart-head">
        <h3>{compact ? 'Time to denoise one 47.36 s voiceover' : mode === 'time' ? 'Time to process one voiceover' : 'Speed against deepFilter'}</h3>
        {!compact && (
          <div className="chart-mode" role="group" aria-label="vox chart mode">
            <button type="button" aria-pressed={mode === 'time'} onClick={() => setMode('time')}>Time</button>
            <button type="button" aria-pressed={mode === 'speed'} onClick={() => setMode('speed')}>Speed</button>
          </div>
        )}
      </div>
      <Bars rows={rows} />
      {!compact && (
        <figcaption>
          <p>For denoising alone, {format(vox.rust.time)} divided by {format(vox.gpu.time)} gives {voxRatio.toFixed(1)}x to one decimal place. The studioBroadcast run also includes mastering, so it appears in Time mode only.</p>
          <Source data={vox.gpu.time} conditions={voice} />
        </figcaption>
      )}
    </figure>
  );
}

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

export function LatencyBars() {
  const sorted = [...latency].sort((a, b) => a.time.value - b.time.value);
  const max = sorted[sorted.length - 1].time.value;
  const rows: Bar[] = sorted.map(({ time, n, recall }) => ({
    label: QUERY_CLASS_LABELS[time.label] ?? time.label,
    valueText: format(time),
    ratio: time.value / max,
    detail: (recall ? 'Recall@5 ' + format(recall) + ', ' : '') + n + ' queries',
    tone: 'emerald',
  }));
  return (
    <figure className="figure">
      <h3>Median total time by query class</h3>
      <Bars rows={rows} inline />
      <figcaption><Source data={evaluation[0]} /></figcaption>
    </figure>
  );
}

export function Rerank() {
  const int8Ratio = speedup(rerank[1].value, rerank[3].value);
  return (
    <>
      <Results title="Reranking 1 million vectors" data={rerank} />
      <p className="prose">4-bit reranking on the GPU was {rerankRatio.toFixed(2)} times faster than four CPU threads on the same 4-bit data ({format(rerank[0])}). Against the faster CPU 4T INT8 baseline ({format(rerank[1])}), it was {int8Ratio.toFixed(2)} times faster.</p>
    </>
  );
}

export function VelaResults() {
  return (
    <>
      <p className="source small">Measured on an {zero}</p>
      <Results title="Search quality and latency" data={evaluation} />
      <LatencyBars />
      <Rerank />
      <details id="more-tables">
        <summary><h3>4 more tables</h3><Chevron /></summary>
        <Results title="Golden query set" data={goldenEval} />
        <Results title="Storage and verification" data={storage} />
        <Results title="Memory bus contention" data={bus} />
        <Results title="GPU bandwidth by scheduler" data={sched} />
      </details>
    </>
  );
}

export function PascalResults() {
  return (
    <>
      <p className="source small">Measured on a {pascal}</p>
      <Results title="Persistent batch" data={batch} />
      <Results title="One-off command" data={transient} />
      <p className="prose">The GPU lost on the smaller job. Initialization in cuInit and context setup took longer than processing the vectors.</p>
      <Results title="Sustained thermal run" data={thermal} />
    </>
  );
}
