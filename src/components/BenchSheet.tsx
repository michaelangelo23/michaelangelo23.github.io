import { useRef, type CSSProperties, type KeyboardEvent } from 'react';
import { evaluation, format, latency, rerank, storage, zero } from '../data/measurements';
import { BENCH_TAB_IDS } from '../utils/portfolio';
import { MerkleProofSvg } from './MerkleProofSvg';
import { LatencyPlot, RerankPlot, StoragePlot } from './Plots';
import { useUrlTab } from './useUrlTab';

const queries = latency.reduce((sum, row) => sum + row.n, 0);

// Each tab carries its own headline reading, so the list is a results table before anyone picks a view.
const VIEWS = [
  { id: 'latency', name: 'Latency', reading: format(evaluation[4]), what: `p50 over ${queries} queries`, View: LatencyPlot },
  { id: 'reranking', name: 'Reranking', reading: format(rerank[3]), what: 'verified INT4, 1 million vectors', View: RerankPlot },
  { id: 'storage', name: 'Storage', reading: format(storage[3]), what: 'verification overhead, paired 4T', View: StoragePlot },
  { id: 'proof', name: 'Merkle proof', reading: format(rerank[6]), what: 'tamper cases caught', View: MerkleProofSvg },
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
          <h2>velaUma benchmarks</h2>
          <p className="small">Measured on an {zero}</p>
        </div>
        <div className="bench-tabs" role="tablist" aria-label="velaUma benchmark views" aria-orientation="vertical" style={{ '--i': at } as CSSProperties} onKeyDown={onKeyDown}>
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
              <span className="bench-reading"><b className="num">{reading}</b> <span className="small">{what}</span></span>
            </button>
          ))}
        </div>
      </div>
      <div className="bench-figure panes panes-fit">
        {VIEWS.map(({ id, View }, i) => (
          <div key={id} id={`bench-panel-${id}`} role="tabpanel" aria-labelledby={`bench-tab-${id}`} className="pane" data-on={i === at || undefined} inert={i !== at} aria-hidden={i !== at}>
            <View />
          </div>
        ))}
      </div>
    </div>
  );
}
