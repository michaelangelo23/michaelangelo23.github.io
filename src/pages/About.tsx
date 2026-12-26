import { useEffect } from 'react';
import { certificates, city, credly, education, email, experience, github, linkedin, name, resumeSkills, roles, school, website } from '../data/profile';
import { projects } from '../data/projects';
import { Certificates } from '../components/Certificates';
import { Chevron } from '../components/Chevron';
import { CopyEmail } from '../components/CopyEmail';
import { MascotPerch } from '../components/MascotPerch';
import { Modal } from '../components/Modal';
import { GitHubMark, LinkedInMark } from '../components/OrgMarks';
import { slideDetails } from '../components/slide';
import { Tools } from '../components/Tools';

const formatDates = (d: string) => d.replace(' - ', ' to ');

function Timeline({ title, items }: { title: string; items: Omit<typeof experience, 'location' | 'resumeDetail'>[] }) {
  return (
    <section className="timeline-section">
      <h2>{title}</h2>
      <div>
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
      </div>
    </section>
  );
}

export function About({ resume }: { resume: () => void }) {
  useEffect(() => {
    let closed: HTMLDetailsElement[] = [];
    const before = () => {
      closed = [...document.querySelectorAll<HTMLDetailsElement>('.about details:not([open])')];
      closed.forEach(d => { d.open = true; });
    };
    const after = () => {
      closed.forEach(d => { d.open = false; });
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
      <section className="about-hero" aria-label="Introduction">
        <div className="about-heading">
          <h1 tabIndex={-1}>About</h1>
          <div className="about-perch">
            <MascotPerch on="desk" />
          </div>
        </div>
        <div className="about-intro">
          <p className="lead">
            I’m {name}, a Computer Engineering student at the {school} in {city}.
          </p>
          <p className="prose">
            At RTech Electronics I learned to use a schematic to track a fault down to one part on the board. In velaUma I do the same with data: I follow it from storage to memory to the GPU and remove the copies it doesn’t need.
          </p>
          <div className="about-contact">
            <a className="icon-link" href={github}><GitHubMark size={16} /><span>GitHub</span></a>
            <a className="icon-link" href={linkedin}><LinkedInMark size={16} /><span>LinkedIn</span></a>
            <CopyEmail address={email} />
          </div>
          <div className="about-resume">
            <h2>Resume</h2>
            <p>One printable A4 page.</p>
            <div className="about-resume-actions">
              <a className="btn btn-primary press" data-focus-id="about-resume-pdf" href="./Mickel-Angelo-Castroverde-Resume.pdf" download>Download PDF</a>
              <button type="button" className="btn press" data-focus-id="about-resume" onClick={resume} aria-haspopup="dialog">View</button>
            </div>
          </div>
        </div>
      </section>

      <Timeline title="Board-level repair work" items={[experience]} />
        <Timeline title="Student leadership" items={roles} />
        <Timeline title="Education" items={education} />

        <details id="certificates" className="about-section" open>
          <summary onClick={slideDetails}><h2>Certificates</h2><Chevron /></summary>
          <Certificates />
          <p className="certs-credly"><a href={credly}>All badges on Credly</a></p>
        </details>

      <details id="tools" className="about-section" open>
        <summary onClick={slideDetails}><h2>Tools</h2><Chevron /></summary>
        <Tools />
      </details>

      <section className="closing" aria-labelledby="closing-heading">
        <div className="closing-steps" aria-hidden="true">
          <span /><span /><span />
        </div>
        <div className="closing-copy">
          <h2 id="closing-heading">Want to talk hardware, security, or build something?</h2>
          <p>Open to hardware, systems, and software roles or laptop repair inquiries. Reach out by email or review my resume.</p>
        </div>
        <div className="closing-actions">
          <a className="closing-email" href={'mailto:' + email}>{email}</a>
          <div className="closing-buttons">
            <CopyEmail address={email} showAddress={false} />
            <button type="button" className="btn press" data-focus-id="about-closing-resume" onClick={resume} aria-haspopup="dialog">View resume</button>
          </div>
        </div>
      </section>
    </div>
  );
}

export function Resume({ close }: { close: () => void }) {
  useEffect(() => {
    let prevTitle = '';
    const before = () => {
      prevTitle = document.title;
      document.title = name + ' - Resume';
    };
    const after = () => {
      if (prevTitle) {
        document.title = prevTitle;
        prevTitle = '';
      }
    };
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => {
      window.removeEventListener('beforeprint', before);
      window.removeEventListener('afterprint', after);
      if (prevTitle) document.title = prevTitle;
    };
  }, []);

  return (
    <Modal kind="resume" label="Resume" close={close}>
      <div className="dialog-bar">
        <a href="./Mickel-Angelo-Castroverde-Resume.pdf" download>Download PDF</a>
        <button type="button" onClick={() => window.print()}>Print</button>
        <button type="button" className="bar-close" onClick={close}>Close</button>
      </div>
      <div className="resume-scroll">
        <article>
          <h2 tabIndex={-1} data-modal-initial>{name}</h2>
          <p>
            <span className="unbroken">{city}</span>{', '}
            <a className="unbroken" href={'mailto:' + email}>{email}</a>{', '}
            <a className="unbroken" href={website}>michaelangelo23.github.io</a>{', '}
            <a className="unbroken" href={github}>github.com/michaelangelo23</a>{', '}
            <a className="unbroken" href={linkedin}>linkedin.com/in/mncastrov</a>
          </p>
          <h3>Skills</h3>
          {resumeSkills.map(s => (
            <p key={s.group}><strong>{s.group}:</strong> {s.items}</p>
          ))}
          <h3>Education</h3>
          {education.map(e => (
            <p key={e.role}>
              <strong>{e.role}</strong>, {e.place}, {formatDates(e.dates)}<br />{e.detail}
            </p>
          ))}
          <h3>Experience</h3>
          <p>
            <strong>{experience.role}</strong>, {experience.place}, {experience.location}, {formatDates(experience.dates)}<br />{experience.resumeDetail}
          </p>
          <h3>Projects</h3>
          {projects.slice(0, 4).map(p => (
            <p key={p.slug}>
              <strong><a href={p.url}>{p.name}</a></strong> ({p.stack}). {p.resumeSummary ?? p.summary}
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