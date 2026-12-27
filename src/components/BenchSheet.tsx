import { useRef, type CSSProperties, type KeyboardEvent } from 'react';
import { evaluation, format, latency, transient, vox } from '../data/measurements';
import { BENCH_TAB_IDS } from '../utils/portfolio';
import { LatencyPlot, PascalPlot, VoxPlot } from './Plots';
import { useUrlTab } from './useUrlTab';

const queries = latency.reduce((sum, row) => sum + row.n, 0);

// One tab per machine, so three projects share the band and no tab repeats another project's reading.
const VIEWS = [
  { id: 'i3', slug: 'vox', name: 'Core i3-10110U, Intel UHD', reading: format(vox.gpu.time), what: 'vox, one 47.36 s voiceover', View: VoxPlot },
  { id: 'athlon', slug: 'velauma', name: 'Athlon 200GE, Vega 3', reading: format(evaluation[4]), what: `velaUma, median of ${queries} searches`, View: LatencyPlot },
  { id: 'gtx', slug: 'openvindex', name: 'GTX 1080 Max-Q', reading: `${format(transient[0])} vs ${format(transient[1])}`, what: 'OpenVindex, the GPU lost to the CPU', View: PascalPlot },
] as const;
const STEP: Record<string, (i: number) => number> = {
  ArrowDown: i => i + 1, ArrowRight: i => i + 1, ArrowUp: i => i - 1, ArrowLeft: i => i - 1, Home: () => 0, End: () => VIEWS.length - 1,
};

export function BenchSheet() {
  const [view, setView] = useUrlTab('bench', BENCH_TAB_IDS);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const at = VIEWS.findIndex(v => v.id === view);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if ((['Meta', 'Control', 'Shift', 'Alt'] as const).some(m => e.getModifierState(m)) || !Object.hasOwn(STEP, e.key)) return;
    e.preventDefault();
    const next = (STEP[e.key](at) + VIEWS.length) % VIEWS.length;
    setView(VIEWS[next].id);
    buttons.current[next]?.focus();
  };

  return (
    <div className="bench">
      <div className="bench-rail">
        <div className="bench-head">
          <h2>Measurements</h2>
          <p>Three machines, three projects. Each reading names its source file.</p>
        </div>
        <div className="bench-tabs" role="tablist" aria-label="Measurements by machine" aria-orientation="vertical" style={{ '--i': at } as CSSProperties} data-project={VIEWS[at].slug} onKeyDown={onKeyDown}>
          {VIEWS.map(({ id, name, reading, what }, i) => (
            <button
              key={id}
              ref={el => { buttons.current[i] = el; }}
              id={`bench-tab-${id}`}
              type="button"
              role="tab"
              aria-selected={i === at}
              aria-controls={`bench-panel-${id}`}
              tabIndex={i === at ? 0 : -1}
              onClick={() => setView(id)}
            >
              <span className="bench-name">{name}</span>
              <b className="bench-reading num">{reading}</b>
              <span className="small">{what}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="bench-figure panes panes-fit">
        {VIEWS.map(({ id, slug, View }, i) => (
          <div key={id} data-project={slug} id={`bench-panel-${id}`} role="tabpanel" aria-labelledby={`bench-tab-${id}`} className="pane" data-on={i === at || undefined} tabIndex={i === at ? 0 : -1} inert={i !== at} aria-hidden={i !== at}>
            <View />
          </div>
        ))}
      </div>
    </div>
  );
}
