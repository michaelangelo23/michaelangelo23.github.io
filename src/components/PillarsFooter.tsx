import { useRef, useState } from 'react';
import { projects, type Project } from '../data/projects';
import { Traces } from './Traces';
import { useOnScreen } from './useOnScreen';
import { useSlider } from './useSlider';
import type { Route } from './signal';

type PillarLook = { height: number; top: string; left: string; right: string; signal?: string };

const LOOK: Record<'active' | 'completed' | 'stopped', PillarLook> = {
  active: { height: 96, top: '#34d399', left: '#0f9f6e', right: '#064e3b', signal: '#35c493' },
  completed: { height: 72, top: '#fcd34d', left: '#f59e0b', right: '#b45309', signal: '#fbbf4d' },
  stopped: { height: 48, top: '#464652', left: '#34343c', right: '#1e1e24' },
};

const lookFor = (status: Project['status']): PillarLook => {
  if (status === 'Active') return LOOK.active;
  if (status === 'Completed') return LOOK.completed;
  return LOOK.stopped;
};

const pillarRoutes = (width: number, box: HTMLElement): Route[] => {
  const grid = box.parentElement?.querySelector('.pillars-grid');
  const buttons = grid ? Array.from(grid.querySelectorAll<HTMLElement>('.pillar')) : [];
  const boxRect = box.getBoundingClientRect();
  const cols = matchMedia('(min-width: 820px)').matches ? projects.length : 4;
  const targets = projects.slice(0, cols);
  const mid = Math.round(width / 2);
  return targets.map((p, i) => {
    const btnRect = buttons[i]?.getBoundingClientRect();
    const cx = btnRect
      ? Math.round(btnRect.left - boxRect.left + btnRect.width / 2)
      : Math.round((width / cols) * i + width / cols / 2);
    return {
      points: [[mid, 8], [mid, 24], [cx, 24], [cx, 48]],
      color: lookFor(p.status).signal,
    };
  });
};

export function PillarsFooter({ initialSlug }: { initialSlug?: string }) {
  const [selectedIdx, setSelectedIdx] = useState(() => {
    const idx = initialSlug ? projects.findIndex(p => p.slug === initialSlug) : -1;
    return idx >= 0 ? idx : 0;
  });
  const [sent, setSent] = useState(() => projects.map(() => 0));
  const { ref, away } = useOnScreen<HTMLElement>();
  const gridRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  useSlider(gridRef);

  const selected = projects[selectedIdx] ?? projects[0];

  const select = (idx: number, moveFocus = false) => {
    const next = (idx + projects.length) % projects.length;
    setSelectedIdx(next);
    setSent(all => all.map((n, k) => (k === next ? n + 1 : n)));
    if (moveFocus) btnRefs.current[next]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if ((['Meta', 'Control', 'Shift', 'Alt'] as const).some(m => e.getModifierState(m))) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      select(selectedIdx + 1, true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      select(selectedIdx - 1, true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      select(0, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      select(projects.length - 1, true);
    }
  };

  return (
    <section
      ref={ref}
      className="band"
      data-away={away ? '' : undefined}
      data-selected-pillar={selected.slug}
      aria-label="Project index pillars"
    >
      <div className="wrap band-inner pillars-band">
        <div className="section-head">
          <div className="section-head-copy">
            <h2>Project index</h2>
            <p>Green is active, amber is finished, and gray has stopped or lives only on my machine. Height also represents project status.</p>
          </div>
          <a data-focus-id="pillars-all-projects" href="#/projects">All projects</a>
        </div>

        <div className="pillars-traces">
          <Traces routes={pillarRoutes} pad="end" sent={sent} on={selectedIdx} />
        </div>

        <div
          ref={gridRef}
          className="pillars-grid slider"
          role="tablist"
          aria-label="Select a project pillar"
          onKeyDown={onKeyDown}
        >
          {projects.map((p, i) => {
            const st = lookFor(p.status);
            const h = st.height;
            const yTop = 104 - h;
            return (
              <button
                key={p.slug}
                ref={el => { btnRefs.current[i] = el; }}
                id={`pillar-tab-${p.slug}`}
                type="button"
                role="tab"
                className="pillar"
                aria-selected={selectedIdx === i}
                aria-controls="pillar-detail-panel"
                tabIndex={selectedIdx === i ? 0 : -1}
                data-focus-id={`pillar-${p.slug}`}
                onClick={() => select(i)}
              >
                <svg viewBox="0 0 80 120" aria-hidden="true">
                  <polygon points="40,120 8,104 40,90 72,104" fill="#1c1c20" />
                  <g className="lift">
                    <polygon points={`40,${yTop} 8,${yTop + 14} 40,${yTop + 28} 72,${yTop + 14}`} fill={st.top} />
                    <polygon points={`8,${yTop + 14} 40,${yTop + 28} 40,118 8,104`} fill={st.left} />
                    <polygon points={`72,${yTop + 14} 40,${yTop + 28} 40,118 72,104`} fill={st.right} />
                  </g>
                </svg>
                <span className="pillar-label">{p.name}</span>
              </button>
            );
          })}
        </div>

        <div
          id="pillar-detail-panel"
          role="tabpanel"
          aria-labelledby={`pillar-tab-${selected.slug}`}
          className="pillar-detail"
        >
          <div className="prose">
            <h3>{selected.name} <span className="muted small">{selected.status}</span></h3>
            <p className="muted small">{selected.summary}</p>
            <p className="muted small">{selected.stack}</p>
          </div>
          <div className="project-links">
            <a className="btn press" data-focus-id={`pillar-detail-${selected.slug}`} href={'#/projects/' + selected.slug}>Open {selected.name}</a>
            {selected.url && <a href={selected.url}>{selected.name} on GitHub</a>}
          </div>
        </div>
      </div>
    </section>
  );
}