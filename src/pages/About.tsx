import { useEffect } from 'react';
import {
  certificates, city, credly, education, email, experience, github, linkedin, name, roles, school, tools, website,
} from '../data/profile';
import { projects } from '../data/projects';
import { Chevron } from '../components/Chevron';
import { ColorPanel } from '../components/ColorPanel';
import { CopyEmail } from '../components/CopyEmail';
import { Modal } from '../components/Modal';
import { GitHubMark, hasIssuerMark, IssuerMark, LinkedInMark } from '../components/OrgMarks';

const formatDates = (d: string) => d.replace(' - ', ' to ');

function Timeline({ title, items }: { title: string; items: Omit<typeof experience, 'location'>[] }) {
  return (
    <section className="timeline-section">
      <h2>{title}</h2>
      {items.map(item => (
        <div className="timeline-row" key={item.role}>
          <p className="small muted num">{formatDates(item.dates)}</p>
          <div>
            <h3>{item.role}</h3>
            <p className="timeline-place">{item.place}</p>
            <p className="timeline-desc">{item.detail}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

export function About({ resume }: { resume: () => void }) {
  useEffect(() => {
    let closed: HTMLDetailsElement[] = [];
    const before = () => {
      closed = [...document.querySelectorAll<HTMLDetailsElement>('.about details:not([open])')];
      closed.forEach(d => { d.open = true; });
      if (document.querySelector('dialog.resume[open]')) {
        document.body.dataset.prevTitle = document.title;
        document.title = name + ' - Resume';
      }
    };
    const after = () => {
      closed.forEach(d => { d.open = false; });
      if (document.body.dataset.prevTitle) {
        document.title = document.body.dataset.prevTitle;
        delete document.body.dataset.prevTitle;
      }
    };
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => {
      window.removeEventListener('beforeprint', before);
      window.removeEventListener('afterprint', after);
    };
  }, []);

  return (
    <div className="wrap page-wrap about">
      <div className="about-hero">
        <div>
          <h1 tabIndex={-1}>About</h1>
          <p className="lead section-spacer">
            I’m {name}, a Computer Engineering student at the {school} in {city}.
          </p>
          <p className="prose timeline-desc">
            At RTech Electronics I learned to use a schematic to track a fault down to one part on the board. In velaUma I do the same with data: I follow it from storage to memory to the GPU and remove the copies it doesn’t need.
          </p>
          <div className="about-actions">
            <a className="icon-link" href={github}><GitHubMark size={16} /><span>GitHub</span></a>
            <a className="icon-link" href={linkedin}><LinkedInMark size={16} /><span>LinkedIn</span></a>
          </div>
          <CopyEmail address={email} />
        </div>

        <ColorPanel tone="amber" className="about-resume-panel">
          <h2>Resume</h2>
          <p>One printable A4 page.</p>
          <button type="button" className="text-button press" onClick={resume} aria-haspopup="dialog">
            View resume
          </button>
        </ColorPanel>
      </div>

      <Timeline title="Board-level repair work" items={[experience]} />
      <Timeline title="Student leadership" items={roles} />
      <Timeline title="Education" items={education} />

      <section className="timeline-section">
        <details id="certificates" open>
          <summary><h2>Certificates</h2><Chevron /></summary>
          <div className="table-scroll">
            <table className="certs-table" aria-label="Certificates">
              <thead>
                <tr><th>Issuer</th><th>Certificate</th></tr>
              </thead>
              <tbody>
                {certificates.map(c => (
                  <tr key={c.title}>
                    <td>
                      {hasIssuerMark(c.issuer) ? (
                        <span className="cert-issuer">
                          <span className="cert-mark"><IssuerMark issuer={c.issuer} /></span>
                          <span>{c.issuer}</span>
                        </span>
                      ) : c.issuer}
                    </td>
                    <td>
                      {c.url ? <a href={c.url}>{c.title.replace(c.issuer + ' ', '')}</a> : c.title}
                      {c.id && <><br /><span className="mono muted">{c.id}</span></>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="certs-credly"><a href={credly}>Credly profile</a></p>
        </details>
      </section>

      <section className="timeline-section">
        <details id="tools" open>
          <summary><h2>Tools</h2><Chevron /></summary>
          <div className="table-scroll">
            <table className="tools-table" aria-label="Tools used in projects">
              <thead>
                <tr><th>Tool</th><th>Used in</th></tr>
              </thead>
              <tbody>
                {tools.map(([tool, used]) => (
                  <tr key={tool}>
                    <td>{tool}</td>
                    <td className="muted">{used}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </section>
    </div>
  );
}

export function Resume({ close }: { close: () => void }) {
  return (
    <Modal kind="resume" label="Resume" close={close}>
      <div className="dialog-bar">
        <button type="button" onClick={() => window.print()}>Print</button>
        <button type="button" className="bar-close" onClick={close}>Close</button>
      </div>
      <div className="resume-scroll">
        <article>
          <h2>{name}</h2>
          <p>
            <span className="unbroken">{city}</span>{', '}
            <a className="unbroken" href={'mailto:' + email}>{email}</a>{', '}
            <a className="unbroken" href={website}>michaelangelo23.github.io</a>{', '}
            <a className="unbroken" href={github}>github.com/michaelangelo23</a>{', '}
            <a className="unbroken" href={linkedin}>linkedin.com/in/mncastrov</a>
          </p>
          <h3>Education</h3>
          {education.map(e => (
            <p key={e.role}>
              <strong>{e.role}</strong>, {e.place}, {formatDates(e.dates)}<br />{e.detail}
            </p>
          ))}
          <h3>Experience</h3>
          <p>
            <strong>{experience.role}</strong>, {experience.place}, {experience.location}, {formatDates(experience.dates)}<br />{experience.detail}
          </p>
          <h3>Projects</h3>
          {projects.slice(0, 4).map(p => (
            <p key={p.slug}>
              <strong><a href={p.url}>{p.name}</a></strong> ({p.stack}). {p.summary}
            </p>
          ))}
          <h3>Student roles</h3>
          {roles.map(r => (
            <p key={r.role}>
              <strong>{r.role}</strong>, {r.place}, {formatDates(r.dates)}<br />{r.detail}
            </p>
          ))}
          <h3>Certificates</h3>
          <p>
            {certificates.filter(c => c.resume !== false).map((c, i) => (
              <span key={c.title}>
                {i > 0 && '; '}
                {!c.title.startsWith(c.issuer) && c.issuer + ', '}
                {c.title}
                {c.id ? ' (' + c.id + ')' : ''}
              </span>
            ))}
          </p>
        </article>
      </div>
    </Modal>
  );
}