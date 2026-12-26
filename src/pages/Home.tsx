import { useState } from 'react';
import { BenchSheet } from '../components/BenchSheet';
import { VoxChart } from '../components/Benchmarks';
import { Chevron } from '../components/Chevron';
import { ColorPanel } from '../components/ColorPanel';
import { HeroTerminal } from '../components/HeroTerminal';
import { MascotPerch } from '../components/MascotPerch';
import { PillarsFooter } from '../components/PillarsFooter';
import { VelaUmaDiagram } from '../components/VelaUmaDiagram';
import { notes, topics, type Note } from '../data/notes';
import { github } from '../data/profile';
import { projects } from '../data/projects';
import { formatDate, hasRead } from '../utils/portfolio';
import { NoteDrawer } from './Notes';

const FEATURED_NOTES = [notes[0], notes[1], notes[3]];

export function Home({ resume, savedPillar }: { resume: () => void; savedPillar?: string }) {
  const [drawerNote, setDrawerNote] = useState<Note | null>(null);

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
              I like being curious because it makes me feel alive:D
            </h1>
            <p className="lead prose">
              Hi, I'm Mickel. I spent over three years diagnosing and repairing laptops down to the board level, overlapping into my first semester of Computer Engineering at USC. I carry that into embedded systems, malware forensics, and building software in my free time. Most days I still spend my time around computer hardware, tracing circuits, figuring out why a board won't boot, and poking at how things actually work underneath.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary press" data-focus-id="hero-cta" href="#/projects">View projects</a>
              <button type="button" className="btn press" data-focus-id="hero-resume" aria-haspopup="dialog" onClick={resume}>
                View resume
              </button>
              <a className="hero-link" href={github}>GitHub</a>
            </div>
          </div>

          <div className="hero-stage">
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
            <article className="tile" data-project="velauma">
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

            <article className="tile" data-project="vox">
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

            <article className="tile" data-project="silia">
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

            <article className="tile" data-project="malaware">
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
          <BenchSheet />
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
              <div key={n.slug} className="editorial-row row-link note-row" data-project={n.project}>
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