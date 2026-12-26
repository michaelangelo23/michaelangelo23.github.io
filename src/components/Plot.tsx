import type { CSSProperties } from 'react';

const vars = (values: Record<`--${string}`, string | number>) => values as CSSProperties;

export type PlotRow = {
  label: string;
  value: number;
  text: string;
  /** Baselines are gray. The rows this site is about are not. */
  base?: boolean;
  /** One reading for each name in `heads`. */
  cells?: readonly [string, string];
};

/**
 * Bars on a ruler. Every row shares one scale that starts at zero, so lengths can be compared.
 * The ruler is one overlay behind the rows, and each row is a line of text a screen reader can read.
 */
export function Plot({ rows, max, step, unit, heads, marks = [] }: {
  rows: readonly PlotRow[];
  max: number;
  step: number;
  unit: string;
  heads?: readonly [string, string];
  marks?: readonly { at: number; label: string }[];
}) {
  const ticks = Array.from({ length: Math.floor(max / step) + 1 }, (_, i) => i * step);
  return (
    <div className="plot small" data-heads={heads && ''} data-marks={marks.length ? '' : undefined}>
      <div className="plot-ruler" aria-hidden="true">
        {ticks.map(t => <i key={t} style={vars({ '--at': t / max })}><b>{t.toLocaleString('en-US')}{t === 0 && <span> {unit}</span>}</b></i>)}
        {marks.map(m => <i key={m.label} className="plot-mark" style={vars({ '--at': m.at / max })}><b>{m.label}</b></i>)}
      </div>
      {heads && <div className="plot-heads" aria-hidden="true">{heads.map(h => <span key={h}>{h}</span>)}</div>}
      <ol>
        {rows.map(row => (
          <li key={row.label} style={vars({ '--v': Math.min(1, row.value / max) })}>
            <strong>{row.label}</strong>
            <span className="plot-rail" aria-hidden="true"><i className={'bar' + (row.base ? ' base' : '')} /></span>
            <span className="plot-value num">{row.text}</span>
            {heads && row.cells?.map((cell, i) => <span key={heads[i]} className="plot-cell num"><i>{heads[i]} </i>{cell}</span>)}
          </li>
        ))}
      </ol>
    </div>
  );
}
