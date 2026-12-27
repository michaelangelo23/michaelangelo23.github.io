import { useState, type CSSProperties, type ReactNode } from 'react';
import u1 from '../assets/silia/u1.webp';
import { BenchSheet } from '../components/BenchSheet';
import { VoxChart } from '../components/Benchmarks';
import { Chevron } from '../components/Chevron';
import { ColorPanel } from '../components/ColorPanel';
import { HeroTerminal } from '../components/HeroTerminal';
import { MascotPerch } from '../components/MascotPerch';
import { VelaUmaDiagram } from '../components/VelaUmaDiagram';
import { evaluation, format } from '../data/measurements';
import { notes, type Note } from '../data/notes';
import { repairMail } from '../data/profile';
import { type Project, projects } from '../data/projects';
import { formatDate, projectFor } from '../utils/portfolio';
import { useReadNotes } from '../components/useReadNotes';
import { NoteDrawer } from './Notes';

const FEATURED_NOTE_SLUGS = ['velauma-int4', 'vox-vs-deepfilter', 'lm35'] as const;
const FEATURED_NOTES = FEATURED_NOTE_SLUGS.map(slug => {
  const match = notes.find(n => n.slug === slug);
  if (!match) throw new Error('Missing note: ' + slug);
  return match;
});

function Tile({ p, children }: { p: Project; children: ReactNode }) {
  return (
    <article className="tile" data-project={p.slug}>
      <div className="tile-head">
        <h3><a className="row-target" data-focus-id={'tile-title-' + p.slug} href={'/projects/' + p.slug}>{p.name}</a></h3>
        <Chevron />
      </div>
      <p className="tile-summary">{p.summary}</p>
      <div className="tile-artifact">{children}</div>
      <p className="tile-foot muted">{p.stack}</p>
    </article>
  );
}

export function Home({ resume }: { resume: () => void }) {
  const [drawerNote, setDrawerNote] = useState<Note | null>(null);
  const read = useReadNotes();

  const vela = projectFor('velauma');
  const vox = projectFor('vox');
  const silia = projectFor('silia');
  const malaware = projectFor('malaware');

  return (
    <>
      <section className="band" aria-label="Introduction">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 tabIndex={-1}>
              I like being curious because it makes me feel alive:D
            </h1>
            <div className="hero-actions">
              <a className="btn btn-primary press" data-focus-id="hero-cta" href="/projects">View projects</a>
              <button type="button" className="btn press" data-focus-id="hero-resume" aria-haspopup="dialog" onClick={resume}>
                View resume
              </button>
              <a className="hero-link" href={repairMail}>Laptop won’t boot? Email me</a>
            </div>
            <p className="lead prose hero-first">
              Hi, I’m Mickel. I spent over three years diagnosing and repairing laptops down to the board level, overlapping into my first semester of Computer Engineering at the University of San Carlos.
            </p>
            <p className="prose">
              I carry that into embedded systems, malware forensics, and building software in my free time. Most days I still spend my time around computer hardware, tracing circuits, figuring out why a board won’t boot, and poking at how things actually work underneath.
            </p>
          </div>

          <div className="hero-stage">
            <ColorPanel tone="violet" grid className="scene hero-violet" overlay={<MascotPerch on="panel" />}>
              <HeroTerminal />
            </ColorPanel>
          </div>
        </div>
      </section>

      <section className="band" aria-label="Laptop repair">
        <div className="wrap split repair">
          <div>
            <h2>Laptop that won’t turn on?</h2>
            <p>I did board-level repair at RTech Electronics for over three years: power rails, MOSFETs, micro-soldering and damaged BIOS firmware.</p>
          </div>
          <div className="repair-act">
            <span className="rails mono" aria-hidden="true">
              {['19V', '5V', '3V3', 'VCORE'].map((net, i) => <i key={net} style={{ '--i': i } as CSSProperties}>{net}</i>)}
            </span>
            <a className="btn press" data-focus-id="repair-mail" href={repairMail}>Email me the model and the symptom</a>
          </div>
        </div>
      </section>

      <section className="band" aria-label="Selected projects">
        <div className="wrap band-inner">
          <div className="section-head">
            <h2>Selected projects</h2>
            <a data-focus-id="selected-all-projects" href="/projects">All {projects.length} projects</a>
          </div>
          <div className="tiles">
            <Tile p={vela}>
              <dl className="tile-figures">
                <div><dt>median query, 331 queries</dt><dd className="num">{format(evaluation[4])}</dd></div>
                <div><dt>Recall@5</dt><dd className="num">{format(evaluation[0])}</dd></div>
                <div><dt>read from the hard drives</dt><dd className="num">{format(evaluation[6])}</dd></div>
              </dl>
              <VelaUmaDiagram compact />
            </Tile>
            <Tile p={vox}><VoxChart compact /></Tile>
            <Tile p={silia}>
              <div className="tile-paper">
                <img src={u1} width="1060" height="1000" loading="lazy" decoding="async" alt="KiCad symbol of the 8086 in Silia’s schematic, with its address, interrupt and control pins wired" />
                <div>
                  <p className="small muted">Example LCD screen</p>
                  <pre><code>{'U1:+05C OK  R:OFF\nU2:+02C OK  R:OFF\nU3:-03C OK  R:OFF\n14:05:16  *PIN #STAT'}</code></pre>
                </div>
              </div>
            </Tile>
            <Tile p={malaware}>
              <dl className="tile-facts small">
                <div><dt>Checks</dt><dd>ASLR, DEP, CFG, SEH, signatures, TLS callbacks, entropy</dd></div>
                <div><dt>Hashes</dt><dd>8 formats, MD5 to TLSH and VHash</dd></div>
                <div><dt>Reads</dt><dd>.exe, .dll and .sys</dd></div>
                <div><dt>Never</dt><dd>runs or unpacks the file</dd></div>
              </dl>
            </Tile>
          </div>
        </div>
      </section>

      <section className="band" aria-label="Measurements" data-target={/[?&]bench=/.test(location.search) || undefined}>
        <div className="wrap band-inner">
          <BenchSheet />
        </div>
      </section>

      <section className="band" aria-label="Notes">
        <div className="wrap band-inner">
          <div className="section-head">
            <h2>Notes</h2>
            <a data-focus-id="home-all-notes" href="/notes">All notes</a>
          </div>
          <div className="editorial-list">
            {FEATURED_NOTES.map(n => (
              <div key={n.slug} className="editorial-row row-link note-row" data-project={n.project}>
                <div className="row-link-body">
                  <time className="small muted num" dateTime={n.date}>{formatDate(n.date)}</time>
                  <h3 className="note-heading">
                    <a
                      href={'/notes/' + n.slug}
                      data-focus-id={`home-note-btn-${n.slug}`}
                      className={'row-target' + (read(n.slug) ? ' read' : '')}
                      onClick={e => {
                        if (e.button || (['Meta', 'Control', 'Shift', 'Alt'] as const).some(m => e.getModifierState(m))) return;
                        e.preventDefault();
                        setDrawerNote(n);
                      }}
                    >
                      {n.title}
                    </a>
                  </h3>
                  <span className="small muted">{projects.find(p => p.slug === n.project)!.name}</span>
                </div>
                <Chevron />
              </div>
            ))}
          </div>
        </div>
      </section>

      <NoteDrawer
        note={drawerNote}
        onClose={() => setDrawerNote(null)}
        returnFocusId={drawerNote ? `home-note-btn-${drawerNote.slug}` : undefined}
      />
    </>
  );
}