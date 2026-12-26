import { useRef, useState } from 'react';
import { ColorPanel } from '../components/ColorPanel';
import { Chevron } from '../components/Chevron';
import { HeroTerminal } from '../components/HeroTerminal';
import { MascotPerch } from '../components/MascotPerch';
import { LatencyBars, Rerank, Results, VoxChart } from '../components/Benchmarks';
import { MerkleProofSvg } from '../components/MerkleProofSvg';
import { PillarsFooter } from '../components/PillarsFooter';
import { Traces } from '../components/Traces';
import { useOnScreen } from '../components/useOnScreen';
import { useSlider } from '../components/useSlider';
import { useUrlTab } from '../components/useUrlTab';
import { VelaUmaDiagram } from '../components/VelaUmaDiagram';
import type { Route } from '../components/signal';
import { storage, zero } from '../data/measurements';
import { notes, topics, type Note } from '../data/notes';
import { github, school } from '../data/profile';
import { projects } from '../data/projects';
import { BENCH_TAB_IDS, formatDate, hasRead } from '../utils/portfolio';
import { NoteDrawer } from './Notes';

type BenchTab = (typeof BENCH_TAB_IDS)[number];

const BENCH_TABS: readonly { id: BenchTab; label: string }[] = [
  { id: 'latency', label: 'Latency' },
  { id: 'reranking', label: 'Reranking' },
  { id: 'storage', label: 'Storage' },
  { id: 'proof', label: 'Merkle proof' },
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
      color: i < 4 ? '#ff6321' : undefined,
    };
  });
};

const FEATURED_NOTES = [notes[0], notes[1], notes[3]];

export function Home({ resume, savedPillar }: { resume: () => void; savedPillar?: string }) {
  const { ref: stageRef, away } = useOnScreen<HTMLDivElement>();
  const benchTabsRef = useRef<HTMLDivElement>(null);
  const benchBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [benchTab, setBenchTab] = useUrlTab('bench', BENCH_TAB_IDS);
  const [drawerNote, setDrawerNote] = useState<Note | null>(null);
  useSlider(benchTabsRef);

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

  const vela = projects[0];
  const voxProject = projects[1];
  const siliaProject = projects[2];
  const malawareProject = projects[3];

  return (
    <>
      <section className="band" aria-label="Introduction">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 tabIndex={-1}>
              I repaired laptop boards for over three years. Now I build <span className="unbroken">low-level</span> software and circuits.
            </h1>
            <p className="lead prose">
              I’m a Computer Engineering student at the {school} in Cebu City, Philippines. My recent projects are an offline search engine, a program that cleans up voice recordings on my old laptop, and a simulated Intel 8086 circuit for monitoring three cold-storage units.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary press" data-focus-id="hero-cta" href="#/projects">View projects</a>
              <button type="button" className="btn press" data-focus-id="hero-resume" aria-haspopup="dialog" onClick={resume}>
                View resume
              </button>
              <a className="hero-link" href={github}>GitHub</a>
            </div>
          </div>

          <div ref={stageRef} className="hero-stage" data-away={away ? '' : undefined}>
            <div className="traces-band">
              <Traces routes={heroRoutes} pad="start" />
            </div>
            <ColorPanel tone="violet" grid className="scene hero-violet" overlay={<MascotPerch on="panel" />}>
              <HeroTerminal />
            </ColorPanel>
          </div>
        </div>
      </section>

      <section className="band" aria-label="Selected projects">
        <div className="wrap band-inner">
          <div className="section-head">
            <div className="section-head-copy">
              <h2>Selected projects</h2>
            </div>
            <a data-focus-id="selected-all-projects" href="#/projects">All projects</a>
          </div>

          <div className="tiles">
            <article className="tile">
              <div className="tile-head">
                <h3><a className="row-target" data-focus-id="tile-title-velauma" href="#/projects/velauma">{vela.name}</a></h3>
                <Chevron />
              </div>
              <p className="tile-summary">{vela.summary}</p>
              <div className="tile-artifact">
                <VelaUmaDiagram compact />
              </div>
              <div className="tile-foot muted">
                <span>{vela.stack}</span>
              </div>
            </article>

            <article className="tile">
              <div className="tile-head">
                <h3><a className="row-target" data-focus-id="tile-title-vox" href="#/projects/vox">{voxProject.name}</a></h3>
                <Chevron />
              </div>
              <p className="tile-summary">{voxProject.summary}</p>
              <div className="tile-artifact">
                <VoxChart compact />
              </div>
              <div className="tile-foot muted">
                <span>{voxProject.stack}</span>
              </div>
            </article>

            <article className="tile">
              <div className="tile-head">
                <h3><a className="row-target" data-focus-id="tile-title-silia" href="#/projects/silia">{siliaProject.name}</a></h3>
                <Chevron />
              </div>
              <p className="tile-summary">{siliaProject.summary}</p>
              <div className="tile-artifact">
                <p className="small muted">Example LCD screen</p>
                <pre><code>{'U1:+05C OK  R:OFF\nU2:+02C OK  R:OFF\nU3:-03C OK  R:OFF\n14:05:16  *PIN #STAT'}</code></pre>
              </div>
              <div className="tile-foot muted">
                <span>{siliaProject.stack}</span>
              </div>
            </article>

            <article className="tile">
              <div className="tile-head">
                <h3><a className="row-target" data-focus-id="tile-title-malaware" href="#/projects/malaware">{malawareProject.name}</a></h3>
                <Chevron />
              </div>
              <p className="tile-summary">{malawareProject.summary}</p>
              <div className="tile-artifact">
                <ul className="tile-flags">
                  {['--quick', '--security', '--malware', '--forensic', '--show-imports', '--show-exports', '--only-hashes'].map(flag => (
                    <li key={flag}><code>{flag}</code></li>
                  ))}
                </ul>
              </div>
              <div className="tile-foot muted">
                <span>{malawareProject.stack}</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="band" aria-label="velaUma benchmarks" data-target={/[?&]bench=/.test(location.hash) || undefined}>
        <div className="wrap band-inner">
          <div className="section-head">
            <div className="section-head-copy">
              <h2>velaUma benchmarks</h2>
              <p>Measured on an {zero}</p>
            </div>
          </div>

          <div
            ref={benchTabsRef}
            className="tab-bar slider"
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

          <ColorPanel tone="emerald">
            <div className="panel-inner-card">
              <div className="panes panes-fit">
                <div
                  id="bench-panel-latency"
                  role="tabpanel"
                  aria-labelledby="bench-tab-latency"
                  className="pane bench-tabpanel"
                  data-on={benchTab === 'latency' || undefined}
                  inert={benchTab !== 'latency'}
                  aria-hidden={benchTab !== 'latency'}
                >
                  <LatencyBars />
                </div>

                <div
                  id="bench-panel-reranking"
                  role="tabpanel"
                  aria-labelledby="bench-tab-reranking"
                  className="pane bench-tabpanel"
                  data-on={benchTab === 'reranking' || undefined}
                  inert={benchTab !== 'reranking'}
                  aria-hidden={benchTab !== 'reranking'}
                >
                  <Rerank />
                </div>

                <div
                  id="bench-panel-storage"
                  role="tabpanel"
                  aria-labelledby="bench-tab-storage"
                  className="pane bench-tabpanel"
                  data-on={benchTab === 'storage' || undefined}
                  inert={benchTab !== 'storage'}
                  aria-hidden={benchTab !== 'storage'}
                >
                  <Results title="Storage and verification" data={storage} />
                </div>

                <div
                  id="bench-panel-proof"
                  role="tabpanel"
                  aria-labelledby="bench-tab-proof"
                  className="pane bench-tabpanel"
                  data-on={benchTab === 'proof' || undefined}
                  inert={benchTab !== 'proof'}
                  aria-hidden={benchTab !== 'proof'}
                >
                  <MerkleProofSvg />
                </div>
              </div>
            </div>
          </ColorPanel>
        </div>
      </section>

      <section className="band" aria-label="Notes">
        <div className="wrap band-inner">
          <div className="section-head">
            <div className="section-head-copy">
              <h2>Notes</h2>
            </div>
            <a data-focus-id="home-all-notes" href="#/notes">All notes</a>
          </div>
          <div className="editorial-list">
            {FEATURED_NOTES.map(n => (
              <div key={n.slug} className="editorial-row row-link">
                <div className="row-link-body">
                  <time className="small muted num" dateTime={n.date}>{formatDate(n.date)}</time>
                  <button
                    type="button"
                    data-focus-id={`home-note-btn-${n.slug}`}
                    className={'row-target' + (hasRead(n.slug) ? ' read' : '')}
                    onClick={() => setDrawerNote(n)}
                  >
                    {n.title}
                  </button>
                  <span className="small muted">{topics[n.topic]}</span>
                </div>
                <Chevron />
              </div>
            ))}
          </div>
        </div>
      </section>

      <PillarsFooter initialSlug={savedPillar} />

      <NoteDrawer
        note={drawerNote}
        onClose={() => setDrawerNote(null)}
        returnFocusId={drawerNote ? `home-note-btn-${drawerNote.slug}` : undefined}
      />
    </>
  );
}