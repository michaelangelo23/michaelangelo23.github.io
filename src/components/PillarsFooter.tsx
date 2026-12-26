import { useState } from 'react';
import { projects } from '../data/projects';
import { Traces } from './Traces';
import { useOnScreen } from './useOnScreen';
import type { Route } from './signal';

const PILLAR_STYLE: Record<string, { top: string; left: string; right: string; height: number; signal?: string }> = {
  velauma: { top: '#ff814d', left: '#c2410c', right: '#7c2d12', height: 96, signal: '#ff6321' },
  vox: { top: '#34d399', left: '#0f9f6e', right: '#064e3b', height: 84, signal: '#0f9f6e' },
  silia: { top: '#a78bfa', left: '#5b21b6', right: '#2e1065', height: 76, signal: '#7c3aed' },
  malaware: { top: '#fbbf24', left: '#d97706', right: '#78350f', height: 68, signal: '#f59e0b' },
  grrrs: { top: '#3a3a42', left: '#27272b', right: '#18181b', height: 50 },
  carolink: { top: '#3a3a42', left: '#27272b', right: '#18181b', height: 46 },
  openvindex: { top: '#4a4a55', left: '#27272b', right: '#18181b', height: 58 },
  javallama: { top: '#4a4a55', left: '#27272b', right: '#18181b', height: 42 },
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
      color: PILLAR_STYLE[p.slug]?.signal,
    };
  });
};

export function PillarsFooter() {
  const [selectedSlug, setSelectedSlug] = useState(projects[0].slug);
  const { ref, away } = useOnScreen<HTMLElement>();
  const selected = projects.find(p => p.slug === selectedSlug) ?? projects[0];

  return (
    <section ref={ref} className="band" data-away={away ? '' : undefined} aria-label="Project index pillars">
      <div className="wrap band-inner pillars-band">
        <div className="section-head">
          <div className="section-head-copy">
            <h2>Project Index</h2>
            <p>Colored pillars are active or completed. Gray ones are discontinued or local only. Click a pillar to inspect it.</p>
          </div>
          <a className="mono" href="#/projects" data-focus-id="pillars-all-projects">All 8 projects</a>
        </div>

        <div className="pillars-traces">
          <Traces routes={pillarRoutes} pad="end" />
        </div>

        <div className="pillars-grid" role="group" aria-label="Select a project pillar">
          {projects.map(p => {
            const st = PILLAR_STYLE[p.slug];
            const h = st.height;
            const yTop = 104 - h;
            return (
              <button
                key={p.slug}
                type="button"
                className="pillar"
                aria-pressed={selectedSlug === p.slug}
                data-focus-id={`pillar-${p.slug}`}
                onClick={() => setSelectedSlug(p.slug)}
              >
                <svg viewBox="0 0 80 120" aria-hidden="true">
                  <polygon points="40,120 8,104 40,90 72,104" fill="#1c1c20" />
                  <g className="lift">
                    <polygon points={`40,${yTop} 8,${yTop + 14} 40,${yTop + 28} 72,${yTop + 14}`} fill={st.top} />
                    <polygon points={`8,${yTop + 14} 40,${yTop + 28} 40,118 8,104`} fill={st.left} />
                    <polygon points={`72,${yTop + 14} 40,${yTop + 28} 40,118 72,104`} fill={st.right} />
                  </g>
                </svg>
                <span className="pillar-label mono">{p.name}</span>
              </button>
            );
          })}
        </div>

        <div className="pillar-detail">
          <div className="prose">
            <h3>{selected.name} <span className="mono muted">{selected.status}</span></h3>
            <p className="muted small">{selected.summary}</p>
            <p className="mono muted">{selected.stack}</p>
          </div>
          <div className="project-links">
            <a className="btn btn-ghost press" data-focus-id={`pillar-detail-${selected.slug}`} href={'#/projects/' + selected.slug}>Open details</a>
            {selected.url && <a href={selected.url}>GitHub</a>}
          </div>
        </div>
      </div>
    </section>
  );
}