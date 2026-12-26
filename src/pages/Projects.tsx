import { useEffect, useState } from 'react';
import { type Project, projects, velaFiles } from '../data/projects';
import { notes } from '../data/notes';
import { getRowAccentTone, hasRead } from '../utils/portfolio';
import { VelaResults, VoxChart, PascalResults } from '../components/Benchmarks';
import { Silia } from '../components/Silia';
import grrrs from '../assets/plates/grrrsStudioPlate.webp';
import carolink from '../assets/plates/carolinkStudioPlate.webp';
import javallama from '../assets/plates/javallamaStudioPlate.webp';

const plates: Record<string, [string, number, number]> = {
  grrrs: [grrrs, 760, 666],
  carolink: [carolink, 847, 770],
  javallama: [javallama, 917, 724],
};

function Documentation({ project }: { project: Project }) {
  switch (project.slug) {
    case 'velauma':
      return (
        <>
          <VelaResults />
          <h3>Source files</h3>
          <ul>
            {velaFiles.map(file => (
              <li key={file}>
                <a href={project.url + '/blob/main/' + file}>
                  <code>{file}</code>
                </a>
              </li>
            ))}
          </ul>
        </>
      );
    case 'vox':
      return <VoxChart />;
    case 'silia':
      return <Silia />;
    case 'openvindex':
      return <PascalResults />;
    case 'malaware':
      return (
        <figure>
          <figcaption>
            <a href={project.url + '#command-line-options'}>Documented CLI flags from readme</a>
          </figcaption>
          <pre>
            <code>
              {'-q, --quiet\n-s, --summary\n-v, --verbose\n-A, --all\n--quick\n--security\n--malware\n--forensic\n--show-imports\n--show-exports\n--only-hashes'}
            </code>
          </pre>
        </figure>
      );
    default: {
      const [src, width, height] = plates[project.slug];
      return (
        <figure className="figure plate">
          <img
            src={src}
            width={width}
            height={height}
            loading="lazy"
            decoding="async"
            alt={project.name + ' concept render'}
          />
          <figcaption>Concept render, not an application screenshot.</figcaption>
        </figure>
      );
    }
  }
}

function ProjectRow({ p, idx, target, initialOpen }: { p: Project; idx: number; target: boolean; initialOpen: boolean }) {
  const related = notes.filter(n => n.project === p.slug);
  const [open, setOpen] = useState(() => target || initialOpen);

  useEffect(() => {
    if (target) setOpen(true);
  }, [target]);

  return (
    <article
      id={p.slug}
      className="editorial-row"
      data-accent={getRowAccentTone(idx)}
      data-target={target || undefined}
    >
      <span className="editorial-row-tick" aria-hidden="true" />
      <button
        type="button"
        className="editorial-row-main"
        data-project-slug={p.slug}
        data-focus-id={`project-toggle-${p.slug}`}
        aria-expanded={open}
        aria-controls={'panel-' + p.slug}
        onClick={() => setOpen(v => !v)}
      >
        <span className="editorial-row-title">{p.name}</span>
        <span className="editorial-row-summary">{p.summary}</span>
        <span className="editorial-row-stack mono">{p.stack}</span>
        <span className="editorial-row-actions mono">
          <span className={p.status === 'Active' ? 'pass-tag' : 'muted'}>{p.status}</span>
          <span className="project-expand-btn">{open ? 'Hide' : 'Inspect'}</span>
        </span>
      </button>
      <div className="editorial-row-triseg" aria-hidden="true">
        <span style={{ background: 'var(--panel-emerald)' }} />
        <span style={{ background: 'var(--panel-amber)' }} />
        <span style={{ background: 'var(--panel-violet)' }} />
      </div>

      <div id={'panel-' + p.slug} className="project-drawer-body" hidden={!open}>
        {open && (
          <>
            <div className="project-row-head mono muted">
              <span>{p.date ? 'Last commit ' + p.date : 'Local workspace only'}</span>
              <div className="project-links">
                <a data-focus-id={`project-direct-${p.slug}`} href={'#/projects/' + p.slug}>Direct link</a>
                {p.url ? <a href={p.url}>GitHub repository</a> : <span>No public repository</span>}
              </div>
            </div>

            <p className="prose">{p.detail}</p>
            <Documentation project={p} />

            <div>
              <h3>What it does not do</h3>
              <p className="prose">{p.limits}</p>
            </div>

            {related.length > 0 && (
              <div>
                <h3>Related notes</h3>
                <ul>
                  {related.map(n => (
                    <li key={n.slug}>
                      <a
                        data-focus-id={`project-note-${p.slug}-${n.slug}`}
                        className={hasRead(n.slug) ? 'read' : ''}
                        href={'#/notes/' + n.slug}
                      >
                        {n.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </div>
    </article>
  );
}

export function Projects({ slug, savedOpen = [] }: { slug?: string; savedOpen?: string[] }) {
  return (
    <div className="wrap page-wrap">
      <div className="section-head">
        <div className="section-head-copy">
          <h1 tabIndex={-1}>Projects</h1>
          <p>
            Eight projects across systems software, GPU compute, digital hardware, and web apps. Click any row to inspect documentation, measurements, and limits.
          </p>
        </div>
      </div>

      <div className="editorial-list">
        {projects.map((p, idx) => (
          <ProjectRow
            key={p.slug}
            p={p}
            idx={idx}
            target={p.slug === slug}
            initialOpen={savedOpen.includes(p.slug)}
          />
        ))}
      </div>
    </div>
  );
}