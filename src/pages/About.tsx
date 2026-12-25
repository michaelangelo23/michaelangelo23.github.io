import { useEffect } from 'react';
import { certificates, city, credly, education, email, experience, github, linkedin, name, roles, school, tools } from '../data/profile';
import { projects } from '../data/projects';
import { Modal } from '../components/Modal';

function Timeline({ title, items }: { title: string; items: typeof experience[] }) {
  return <section className="section">
    <h2>{title}</h2>
    {items.map(item => <div className="row" key={item.role}>
      <p className="small muted">{item.dates}</p>
      <div><h3>{item.role}</h3><p>{item.place}</p><p className="description">{item.detail}</p></div>
      <p className="small muted">{item.location}</p>
    </div>)}
  </section>;
}

export function About({ resume }: { resume: () => void }) {
  useEffect(() => {
    let closed: HTMLDetailsElement[] = [];
    const before = () => {
      closed = [...document.querySelectorAll<HTMLDetailsElement>('.about details:not([open])')];
      closed.forEach(d => { d.open = true; });
    };
    const after = () => closed.forEach(d => { d.open = false; });
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => {
      window.removeEventListener('beforeprint', before);
      window.removeEventListener('afterprint', after);
    };
  }, []);
  return <div className="about">
    <div className="intro">
      <div>
        <h1 tabIndex={-1}>About</h1>
        <p className="lead">I’m {name}, a Computer Engineering student at the {school} in {city}.</p>
        <p className="prose description">At RTech Electronics I learned to follow a fault from a schematic to a component on the board. These days I also trace how data moves between storage, memory and the GPU.</p>
        <div className="actions"><a href={github}>@michaelangelo23</a><a href={linkedin}>LinkedIn</a><a href={'mailto:' + email}>{email}</a></div>
      </div>
      <aside className="slab-compact">
        <h2>Resume</h2>
        <p>Education, work, selected projects and credentials on one page.</p>
        <button className="text-button" onClick={resume} aria-haspopup="dialog">View and print resume</button>
      </aside>
    </div>
    <Timeline title="Board-level repair work" items={[experience]} />
    <Timeline title="Student leadership" items={roles} />
    <Timeline title="Education" items={education} />
    <div className="section">
      <details id="certificates" open>
        <summary><h2>Certifications</h2></summary>
        <table><thead><tr><th>Issuer</th><th>Certificate</th><th>Credential ID</th></tr></thead>
          <tbody>{certificates.map(c => <tr key={c.title}><td>{c.issuer}</td>
            <td>{c.url ? <a href={c.url}>{c.title}</a> : c.title}</td><td>{c.id}</td></tr>)}</tbody>
        </table><p className="description"><a href={credly}>Credly profile</a></p>
      </details>
      <details id="tools" open>
        <summary><h2>Tools</h2></summary>
        <table><thead><tr><th>Tool</th><th>Used in</th></tr></thead>
          <tbody>{tools.map(([tool, used]) => <tr key={tool}><td>{tool}</td><td>{used}</td></tr>)}</tbody>
        </table>
      </details>
    </div>
  </div>;
}

export function Resume({ close }: { close: () => void }) {
  return <Modal kind="resume" label="Resume" close={close}>
    <div className="dialog-bar">
      <button onClick={() => window.print()}>Print</button><a href={github}>GitHub</a>
      <button onClick={close}>Close</button>
    </div>
    <article>
      <h2>{name}</h2>
      <p>{city} · <a href={'mailto:' + email}>{email}</a> · <a href={github}>github.com/michaelangelo23</a> · <a href={linkedin}>linkedin.com/in/mncastrov</a></p>
      <h3>Education</h3>
      {education.map(e => <p key={e.role}><strong>{e.role}</strong>, {e.place} · {e.dates}<br />{e.detail}</p>)}
      <h3>Experience</h3>
      <p><strong>{experience.role}</strong>, {experience.place} · {experience.location} · {experience.dates}<br />{experience.detail}</p>
      <h3>Projects</h3>
      {projects.slice(0, 4).map(p => <p key={p.slug}><strong><a href={p.url}>{p.name}</a></strong> · {p.summary} {p.stack}.</p>)}
      <h3>Student roles</h3>
      {roles.map(r => <p key={r.role}><strong>{r.role}</strong>, {r.place} · {r.dates}<br />{r.detail}</p>)}
      <h3>Certificates</h3>
      <p>{certificates.map((c, i) => <span key={c.title}>{i > 0 && ' · '}{!c.title.startsWith(c.issuer) && c.issuer + ', '}{c.title}{c.id ? ' (' + c.id + ')' : ''}</span>)}</p>
    </article>
  </Modal>;
}
