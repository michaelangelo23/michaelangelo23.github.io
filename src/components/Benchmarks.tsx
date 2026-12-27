import { useState, type CSSProperties } from 'react';
import { type Measurement, type evaluation, format, speedup, voice, vox, voxRatio } from '../data/measurements';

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

type Bar = { label: string; valueText: string; ratio: number; detail: string; tone?: 'highlight' };
function Bars({ rows }: { rows: Bar[] }) {
  return (
    <ol className="bars small">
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
        {compact
          ? <p className="small muted">Time to denoise one 47.36 s voiceover</p>
          : <h3>{mode === 'time' ? 'Time to process one voiceover' : 'Speed against deepFilter'}</h3>}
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
