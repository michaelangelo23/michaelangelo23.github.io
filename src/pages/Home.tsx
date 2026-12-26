import { useRef, useState } from 'react';
import { ColorPanel } from '../components/ColorPanel';
import { HeroTerminal } from '../components/HeroTerminal';
import { MascotPerch } from '../components/MascotPerch';
import { isAsleep } from '../components/motionSwitch';
import { LatencyBars, Rerank, Results, VoxChart } from '../components/Benchmarks';
import { MerkleProofSvg } from '../components/MerkleProofSvg';
import { PillarsFooter } from '../components/PillarsFooter';
import { Traces } from '../components/Traces';
import { useOnScreen } from '../components/useOnScreen';
import { VelaUmaDiagram } from '../components/VelaUmaDiagram';
import type { Route } from '../components/signal';
import { bus, evaluation, format, rerank, rerankRatio, sched, storage, voxRatio } from '../data/measurements';
import { notes, topics, type Note } from '../data/notes';
import { experience, github, school } from '../data/profile';
import { projects } from '../data/projects';
import { getRowAccentTone, hasRead } from '../utils/portfolio';
import { NoteDrawer } from './Notes';

type BenchTab = 'latency' | 'rerank' | 'storage' | 'merkle';

const BENCH_TABS: readonly { id: BenchTab; label: string; panel: 'emerald' | 'amber' }[] = [
  { id: 'latency', label: 'Pipeline & Latency', panel: 'emerald' },
  { id: 'rerank', label: 'INT4 Rerank', panel: 'amber' },
  { id: 'storage', label: 'Storage & Bus', panel: 'emerald' },
  { id: 'merkle', label: 'Merkle Proof', panel: 'amber' },
];

const HERO_SIGNALS: readonly (string | undefined)[] = [
  '#ff6321', '#0f9f6e', '#7c3aed', '#f59e0b',
  undefined, undefined, undefined, undefined,
];

const heroRoutes = (width: number): Route[] => {
  const count = 8;
  const step = width / count;
  const targets = [0.22, 0.36, 0.5, 0.64, 0.78, 0.88, 0.14, 0.42];
  return Array.from({ length: count }, (_, i) => {
    const x0 = Math.round(step * i + step / 2);
    const x1 = Math.round(width * targets[i]);
    const yMid = 26 + (i % 4) * 10;
    return {
      points: [[x0, 12], [x0, yMid], [x1, yMid], [x1, 76]],
      color: HERO_SIGNALS[i],
    };
  });
};

const PROOF_CELLS = [
  { value: format(evaluation[0]), label: 'velaUma Recall@5 (296 pos.)' },
  { value: format(evaluation[6]), label: 'Archive spinning HDD read' },
  { value: voxRatio.toFixed(1) + 'x', label: 'vox (CPU+iGPU) vs deepFilter (CPU)' },
  { value: rerankRatio.toFixed(2) + 'x', label: 'INT4 rerank vs CPU 4T INT4' },
  { value: '0 errors', label: 'Silia KiCad ERC (49 warnings)' },
];

export function Home({ resume }: { resume: () => void }) {
  const { ref: stageRef, away } = useOnScreen<HTMLDivElement>();
  const lightRef = useRef<HTMLSpanElement>(null);
  const tilesRef = useRef<HTMLDivElement>(null);
  const benchBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [benchTab, setBenchTab] = useState<BenchTab>('latency');
  const [drawerNote, setDrawerNote] = useState<Note | null>(null);

  const moveLight = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || isAsleep()) return;
    const box = tilesRef.current;
    const light = lightRef.current;
    if (!box || !light) return;
    const r = box.getBoundingClientRect();
    light.style.transform = `translate3d(${Math.round(e.clientX - r.left)}px, ${Math.round(e.clientY - r.top)}px, 0)`;
    box.toggleAttribute('data-lit', true);
  };

  const clearLight = () => {
    tilesRef.current?.toggleAttribute('data-lit', false);
  };

  const selectBenchAt = (idx: number) => {
    const next = (idx + BENCH_TABS.length) % BENCH_TABS.length;
    setBenchTab(BENCH_TABS[next].id);
    benchBtnRefs.current[next]?.focus();
  };

  const onBenchKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if ((['Meta', 'Control', 'Shift', 'Alt'] as const).some(m => e.getModifierState(m))) return;
    const idx = BENCH_TABS.findIndex(t => t.id === benchTab);
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectBenchAt(idx + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectBenchAt(idx - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectBenchAt(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      selectBenchAt(BENCH_TABS.length - 1);
    }
  };

  const activeBench = BENCH_TABS.find(t => t.id === benchTab) ?? BENCH_TABS[0];
  const vela = projects[0];
  const voxProject = projects[1];
  const siliaProject = projects[2];
  const malawareProject = projects[3];

  return (
    <>
      <section className="band" aria-label="Introduction">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <a className="hero-chip edge" data-focus-id="hero-chip" href="#/projects/velauma">
              <span className="pass-tag mono">Active</span>
              <strong>velaUma</strong>
              <span className="mono muted">offline NVMe archive search</span>
            </a>
            <h1 tabIndex={-1}>
              I repaired laptop boards for over three years. Now I build <span className="unbroken">low-level</span> software and circuits.
            </h1>
            <p className="lead prose">
              I’m a Computer Engineering student at the {school} in Cebu City, Philippines. My recent projects are an offline search engine, a program that cleans up voice recordings on my old laptop, and an Intel 8086 circuit that watches three cold-storage units.
            </p>
            <div className="hero-actions">
              <a className="btn btn-accent press" data-focus-id="hero-cta" href="#/projects">Explore projects</a>
              <button type="button" className="btn btn-ghost press" data-focus-id="hero-resume" aria-haspopup="dialog" onClick={resume}>
                Read my resume
              </button>
              <a className="hero-link" href={github}>GitHub</a>
            </div>
            <p className="small muted">
              {experience.place}, <span className="unbroken">{experience.dates}</span> · <span className="unbroken">BS CpE (2024 - 2028)</span>
            </p>
          </div>

          <div ref={stageRef} className="hero-stage" data-away={away ? '' : undefined}>
            <div className="traces-band">
              <Traces routes={heroRoutes} pad="start" />
            </div>
            <ColorPanel tone="violet" className="scene hero-violet" overlay={<MascotPerch on="panel" />}>
              <HeroTerminal />
            </ColorPanel>
          </div>
        </div>
      </section>

      <section className="band" aria-label="Measured highlights">
        <div className="wrap proof-strip">
          {PROOF_CELLS.map(cell => (
            <div className="proof-cell" key={cell.label}>
              <strong className="mono">{cell.value}</strong>
              <span>{cell.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="band" aria-label="Flagship projects">
        <div className="wrap band-inner">
          <div className="section-head">
            <div className="section-head-copy">
              <h2>Selected work</h2>
              <p>Four projects with runnable code, schematics, or measured outputs.</p>
            </div>
            <a className="mono" data-focus-id="selected-all-projects" href="#/projects">All 8 projects</a>
          </div>

          <div
            ref={tilesRef}
            className="tiles"
            onPointerMove={moveLight}
            onPointerLeave={clearLight}
          >
            <span ref={lightRef} className="light" aria-hidden="true" />

            <article className="tile">
              <div className="tile-head">
                <h3><a data-focus-id="tile-title-velauma" href="#/projects/velauma">{vela.name}</a></h3>
                <span className="mono pass-tag">{vela.status}</span>
              </div>
              <p className="tile-summary">{vela.summary}</p>
              <div className="tile-artifact">
                <VelaUmaDiagram compact />
                <dl className="tile-metrics mono">
                  <div>
                    <dt>Recall@5</dt>
                    <dd>{format(evaluation[0])}</dd>
                  </div>
                  <div>
                    <dt>MRR@10</dt>
                    <dd>{format(evaluation[1])}</dd>
                  </div>
                  <div>
                    <dt>OOD reject</dt>
                    <dd>{format(evaluation[3])}</dd>
                  </div>
                </dl>
              </div>
              <div className="tile-foot mono muted">
                <span>{vela.stack}</span>
                <a data-focus-id="tile-detail-velauma" href="#/projects/velauma">Details</a>
              </div>
            </article>

            <article className="tile">
              <div className="tile-head">
                <h3><a data-focus-id="tile-title-vox" href="#/projects/vox">{voxProject.name}</a></h3>
                <span className="mono pass-tag">{voxProject.status}</span>
              </div>
              <p className="tile-summary">{voxProject.summary}</p>
              <div className="tile-artifact">
                <VoxChart compact />
              </div>
              <div className="tile-foot mono muted">
                <span>{voxProject.stack}</span>
                <a data-focus-id="tile-detail-vox" href="#/projects/vox">Details</a>
              </div>
            </article>

            <article className="tile">
              <div className="tile-head">
                <h3><a data-focus-id="tile-title-silia" href="#/projects/silia">{siliaProject.name}</a></h3>
                <span className="mono">{siliaProject.status}</span>
              </div>
              <p className="tile-summary">{siliaProject.summary}</p>
              <div className="tile-artifact">
                <p className="mono muted">20 × 4 LCD · ports 80H to BFH (even)</p>
                <pre className="tile-lcd"><code>{'U1:+05C OK  R:OFF\nU2:+02C OK  R:OFF\nU3:-03C OK  R:OFF\n14:05:16  *PIN #STAT'}</code></pre>
              </div>
              <div className="tile-foot mono muted">
                <span>{siliaProject.stack}</span>
                <a data-focus-id="tile-detail-silia" href="#/projects/silia">Details</a>
              </div>
            </article>

            <article className="tile">
              <div className="tile-head">
                <h3><a data-focus-id="tile-title-malaware" href="#/projects/malaware">{malawareProject.name}</a></h3>
                <span className="mono">{malawareProject.status}</span>
              </div>
              <p className="tile-summary">{malawareProject.summary}</p>
              <div className="tile-artifact">
                <p className="mono muted">Documented CLI flags</p>
                <pre><code>{'--quick         --security\n--malware       --forensic\n--show-imports  --show-exports\n--only-hashes'}</code></pre>
              </div>
              <div className="tile-foot mono muted">
                <span>{malawareProject.stack}</span>
                <a data-focus-id="tile-detail-malaware" href="#/projects/malaware">Details</a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="band" aria-label="velaUma benchmarks">
        <div className="wrap band-inner">
          <div className="section-head">
            <div className="section-head-copy">
              <h2>velaUma readings</h2>
              <p>Measured on an AMD Athlon 200GE with Radeon Vega 3, 8 GB DDR4-2400, 256 GB NVMe, Linux 6.14.</p>
            </div>
            <a className="mono" href={evaluation[0].source.url}>results/evalPhaseBV241.json</a>
          </div>

          <div className="stat-grid">
            <div className="stat-tile">
              <span>Recall@5</span>
              <strong className="mono">{format(evaluation[0])}</strong>
              <small>296 positive, 331 total</small>
            </div>
            <div className="stat-tile">
              <span>MRR@10</span>
              <strong className="mono">{format(evaluation[1])}</strong>
              <small>Top-1 {format(evaluation[2])}</small>
            </div>
            <div className="stat-tile">
              <span>Median / p95</span>
              <strong className="mono">{format(evaluation[4])}</strong>
              <small>p95 {format(evaluation[5])}</small>
            </div>
            <div className="stat-tile">
              <span>INT4 rerank (phase2Rerank.json)</span>
              <strong className="mono">{format(rerank[3])}</strong>
              <small>{rerankRatio.toFixed(2)}x vs CPU 4T INT4 · 1M vec</small>
            </div>
            <div className="stat-tile">
              <span>Archive HDD read</span>
              <strong className="mono">{format(evaluation[6])}</strong>
              <small>NVMe-resident index</small>
            </div>
          </div>

          <div
            className="tab-bar"
            role="tablist"
            aria-label="velaUma benchmark views"
            onKeyDown={onBenchKeyDown}
          >
            {BENCH_TABS.map((tab, i) => (
              <button
                key={tab.id}
                ref={el => { benchBtnRefs.current[i] = el; }}
                id={`bench-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={tab.id === benchTab}
                aria-controls={`bench-panel-${tab.id}`}
                tabIndex={tab.id === benchTab ? 0 : -1}
                onClick={() => setBenchTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <ColorPanel tone={activeBench.panel}>
            <div className="panel-inner-card">
              {BENCH_TABS.map(tab => (
                <div
                  key={tab.id}
                  id={`bench-panel-${tab.id}`}
                  role="tabpanel"
                  aria-labelledby={`bench-tab-${tab.id}`}
                  className="bench-tabpanel"
                  hidden={tab.id !== benchTab}
                >
                  {tab.id === benchTab && (
                    <>
                      {benchTab === 'latency' && (
                        <>
                          <VelaUmaDiagram />
                          <LatencyBars />
                        </>
                      )}
                      {benchTab === 'rerank' && <Rerank />}
                      {benchTab === 'storage' && (
                        <>
                          <Results title="Storage and verification" data={storage} />
                          <Results title="Memory bus contention" data={bus} />
                          <Results title="GPU bandwidth by scheduler" data={sched} />
                        </>
                      )}
                      {benchTab === 'merkle' && <MerkleProofSvg />}
                    </>
                  )}
                </div>
              ))}
            </div>
          </ColorPanel>
        </div>
      </section>

      <section className="band" aria-label="More projects">
        <div className="wrap band-inner">
          <div className="section-head">
            <div className="section-head-copy">
              <h2>More projects</h2>
              <p>Four more builds across web apps, local CUDA experiments, and desktop Java.</p>
            </div>
            <a className="mono" data-focus-id="more-all-projects" href="#/projects">Expandable index</a>
          </div>
          <div className="editorial-list">
            {projects.slice(4).map((p, idx) => (
              <div key={p.slug} className="editorial-row" data-accent={getRowAccentTone(idx)}>
                <span className="editorial-row-tick" aria-hidden="true" />
                <div className="editorial-row-main">
                  <span className="editorial-row-title">
                    <a data-focus-id={`more-row-${p.slug}`} href={'#/projects/' + p.slug}>{p.name}</a>
                  </span>
                  <span className="editorial-row-summary">{p.summary}</span>
                  <span className="editorial-row-stack mono">{p.stack}</span>
                  <span className="editorial-row-actions mono">
                    <span className="muted">{p.status}</span>
                    {p.url && <a href={p.url}>GitHub</a>}
                  </span>
                </div>
                <div className="editorial-row-triseg" aria-hidden="true">
                  <span style={{ background: 'var(--panel-emerald)' }} />
                  <span style={{ background: 'var(--panel-amber)' }} />
                  <span style={{ background: 'var(--panel-violet)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" aria-label="Technical notes">
        <div className="wrap band-inner">
          <div className="section-head">
            <div className="section-head-copy">
              <h2>Technical notes</h2>
              <p>Open any note in a panel, or read the full page under Notes.</p>
            </div>
            <a className="mono" data-focus-id="home-all-notes" href="#/notes">All notes</a>
          </div>
          <div className="editorial-list">
            {notes.map((n, idx) => (
              <div key={n.slug} className="editorial-row" data-accent={getRowAccentTone(idx)}>
                <span className="editorial-row-tick" aria-hidden="true" />
                <div className="note-row-grid">
                  <time className="mono muted" dateTime={n.date}>{n.date}</time>
                  <button
                    type="button"
                    data-focus-id={`home-note-btn-${n.slug}`}
                    className={'row-link-btn' + (hasRead(n.slug) ? ' read' : '')}
                    style={{ textAlign: 'left' }}
                    onClick={() => setDrawerNote(n)}
                  >
                    {n.title}
                  </button>
                  <span className="mono muted">{topics[n.topic]}</span>
                  <a className="mono" data-focus-id={`home-note-link-${n.slug}`} href={'#/notes/' + n.slug}>Full page</a>
                </div>
                <div className="editorial-row-triseg" aria-hidden="true">
                  <span style={{ background: 'var(--panel-emerald)' }} />
                  <span style={{ background: 'var(--panel-amber)' }} />
                  <span style={{ background: 'var(--panel-violet)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PillarsFooter />

      {drawerNote && <NoteDrawer note={drawerNote} close={() => setDrawerNote(null)} />}
    </>
  );
}