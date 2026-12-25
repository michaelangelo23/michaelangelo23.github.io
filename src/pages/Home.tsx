import { evaluation, format } from '../data/measurements';
import { email, experience, github, roles, school } from '../data/profile';
import { projects } from '../data/projects';
import { notes } from '../data/notes';
import { Mascot } from '../components/Mascot';
import { NoteRows } from './Notes';

const featured = [
  { label: 'Median query time', reading: evaluation[4] },
  { label: 'Recall@5', reading: evaluation[0] },
  { label: 'Archive HDD read', reading: evaluation[6] },
];

export function Home({ resume }: { resume: () => void }) {
  return <>
    <div className="intro home-intro">
      <div>
        <h1 tabIndex={-1}>I repaired laptop boards for over three years. Now I build <span className="unbroken">low-level</span> software and circuits.</h1>
        <p className="lead">I’m a Computer Engineering student at the University of San Carlos in Cebu City, Philippines. My recent projects are an offline search engine, a program that cleans up voice recordings on my old laptop, and an Intel 8086 circuit that watches three cold-storage units.</p>
        <div className="actions">
          <button className="btn press" aria-haspopup="dialog" onClick={resume}>Resume</button>
          <a href={github}>GitHub</a><a href={'mailto:' + email}>Email</a>
        </div>
      </div>
      <dl className="facts small">
        <div><dt>School</dt><dd>{school}, BS Computer Engineering <span className="unbroken">(2024 - 2028)</span></dd></div>
        <div><dt>Repair</dt><dd>{experience.place}, <span className="unbroken">{experience.dates}</span></dd></div>
        <div><dt>Roles</dt>{roles.map(r => <dd key={r.role}>{r.role}, {r.place}</dd>)}</div>
      </dl>
    </div>
    <div className="ledge home-ledge">
      <Mascot scale={3} breathe className="peek" />
      <section className="slab block">
        <div>
          <h2>velaUma</h2>
          <p className="lead">I can search my archive without spinning up its hard drives. The index fits on NVMe, and the CPU and GPU share the same pages in memory.</p>
          <div className="actions"><a href="#/projects/velauma">How it works</a><a href={projects[0].url}>Repository</a></div>
        </div>
        <div className="small">
          <dl className="metrics">{featured.map(({ label, reading }) => <div key={label}>
            <dt>{label}</dt>
            <dd>{format(reading)}</dd>
          </div>)}</dl>
          <p>331 queries on an AMD Athlon 200GE with Vega 3. One run in <a href={evaluation[0].source.url}><code>{evaluation[0].source.file}</code></a>.</p>
        </div>
      </section>
    </div>
    <section className="section">
      <div className="section-heading"><h2>More projects</h2><a href="#/projects">All projects</a></div>
      {projects.slice(1, 4).map(p => <div key={p.slug} className="row">
        <h3><a href={'#/projects/' + p.slug}>{p.name}</a></h3>
        <p>{p.summary}</p><p className="small muted">{p.stack}</p>
      </div>)}
    </section>
    <section className="section">
      <div className="section-heading"><h2>Technical notes</h2><a href="#/notes">All notes</a></div>
      <NoteRows items={[notes[0], notes[1], notes[3]]} />
    </section>
  </>;
}
