import { useEffect, useState, type ReactNode } from 'react';
import { type Project, projects, velaFiles } from '../data/projects';
import { notes } from '../data/notes';
import { formatDate, initialOpenProjects, toggleOpenProject } from '../utils/portfolio';
import { syncHash } from '../utils/navigation';
import { Chevron } from '../components/Chevron';
import { cancelSlides, slide } from '../components/slide';
import { useReadNotes } from '../components/useReadNotes';
import { VoxChart } from '../components/Benchmarks';
import { Flags, PascalResults, VelaResults } from '../components/Sheets';
import { Silia } from '../components/Silia';
import { VelaUmaDiagram } from '../components/VelaUmaDiagram';

// project sheets; projects without a visual use the full text width
const SHEETS: Record<string, (project: Project) => ReactNode> = {
  velauma: () => <><VelaUmaDiagram /><VelaResults /></>,
  vox: () => <VoxChart />,
  silia: () => <Silia />,
  malaware: ({ url }) => <Flags url={url} />,
  openvindex: () => <PascalResults />,
};

function ProjectRow({
  p, open, target, onToggle,
}: {
  p: Project;
  open: boolean;
  target: boolean;
  onToggle: (row: HTMLElement) => void;
}) {
  const read = useReadNotes();
  const related = notes.filter(n => n.project === p.slug);
  const files = p.slug === 'velauma' ? velaFiles : [];
  const sheet = SHEETS[p.slug]?.(p);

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
            <span>
              <span className="editorial-row-title">{p.name}</span>
              <span className="editorial-row-status">{p.status}</span>
            </span>
            <span>
              <span className="editorial-row-summary">{p.summary}</span>
              <span className="editorial-row-stack">{p.stack}</span>
            </span>
          </span>
          <Chevron />
        </button>
      </h2>

      <div id={'panel-' + p.slug} className="row-panel" data-open={open || undefined} inert={!open}>
        <div className="project-drawer-body" data-plain={sheet ? undefined : ''}>
          <div className="project-intro">
            <p className="project-facts small muted">
              {p.date && <span>Last commit {formatDate(p.date)}</span>}
              {p.url ? <a href={p.url}>{p.name} on GitHub</a> : <span>No public repository</span>}
            </p>
            <p className="prose">{p.detail}</p>
          </div>

          {sheet && <div className="sheet">{sheet}</div>}

          <div className="project-more">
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
                        className={read(n.slug) ? 'read' : ''}
                        href={'/notes/' + n.slug}
                      >
                        {n.title}
                      </a>
                    </li>
                  ))}
                </ul>
                {files.length > 0 && (
                  <>
                    <h3>Source files</h3>
                    <ul>
                      {files.map(file => <li key={file}><a href={p.url + '/blob/main/' + file}><code>{file}</code></a></li>)}
                    </ul>
                  </>
                )}
              </div>
            )}
          </div>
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
    <div className="wrap page-wrap projects-page">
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
      <div className="editorial-list-foot" aria-hidden="true" />
    </div>
  );
}