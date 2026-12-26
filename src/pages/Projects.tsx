import { useEffect, useState } from 'react';
import { type Project, projects, velaFiles } from '../data/projects';
import { notes } from '../data/notes';
import { formatDate, hasRead, initialOpenProjects, toggleOpenProject } from '../utils/portfolio';
import { syncHash } from '../utils/navigation';
import { Chevron } from '../components/Chevron';
import { cancelSlides, slide } from '../components/slide';
import { VelaResults, VoxChart, PascalResults } from '../components/Benchmarks';
import { Silia } from '../components/Silia';
import { VelaUmaDiagram } from '../components/VelaUmaDiagram';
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
          <VelaUmaDiagram />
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

function ProjectRow({
  p, open, target, onToggle,
}: {
  p: Project;
  open: boolean;
  target: boolean;
  onToggle: (row: HTMLElement) => void;
}) {
  const related = notes.filter(n => n.project === p.slug);

  return (
    <article
      id={p.slug}
      className="editorial-row"
      data-target={target || undefined}
    >
      <h2>
        <button
          type="button"
          className="editorial-row-main"
          data-project-slug={p.slug}
          data-focus-id={`project-toggle-${p.slug}`}
          aria-expanded={open}
          aria-controls={'panel-' + p.slug}
          onClick={e => onToggle(e.currentTarget.closest<HTMLElement>('.editorial-row')!)}
        >
          <span className="editorial-row-lead">
            <span className="editorial-row-title">{p.name}</span>
            <span className="editorial-row-summary">{p.summary}</span>
            <span className="editorial-row-stack">{p.stack}</span>
            <span className="editorial-row-status">{p.status}</span>
          </span>
          <Chevron />
        </button>
      </h2>

      <div id={'panel-' + p.slug} className="row-panel" data-open={open || undefined} inert={!open}>
        <div className="project-drawer-body">
          <div className="project-row-head muted">
            <span>{p.date ? 'Last commit ' + formatDate(p.date) : 'Local only'}</span>
            <div className="project-links">
              {p.url ? <a href={p.url}>{p.name} on GitHub</a> : <span>No public repository</span>}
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
        </div>
      </div>
    </article>
  );
}

export function Projects({ slug, savedOpen = [] }: { slug?: string; savedOpen?: string[] }) {
  const [openSlugs, setOpenSlugs] = useState<string[]>(() => initialOpenProjects(slug, savedOpen));
  useEffect(() => {
    if (!slug) return;
    setOpenSlugs(prev => (prev.includes(slug) ? prev : [...prev, slug]));
  }, [slug]);
  useEffect(() => () => cancelSlides(), []);

  const toggle = (targetSlug: string, row: HTMLElement) => {
    const { openSlugs: next, hash } = toggleOpenProject(openSlugs, targetSlug);
    slide(row, () => setOpenSlugs(next));
    syncHash(hash);
  };

  return (
    <div className="wrap page-wrap">
      <div className="section-head">
        <div className="section-head-copy">
          <h1 tabIndex={-1}>Projects</h1>
        </div>
      </div>

      <div className="editorial-list">
        {projects.map(p => (
          <ProjectRow
            key={p.slug}
            p={p}
            open={openSlugs.includes(p.slug)}
            target={p.slug === slug}
            onToggle={row => toggle(p.slug, row)}
          />
        ))}
      </div>
    </div>
  );
}