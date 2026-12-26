import { Fragment } from 'react';
import { tools } from '../data/profile';
import { projects } from '../data/projects';
import { IssuerMark } from './OrgMarks';
import { toolMarks } from './toolMarks';

/** Marks that are a word. On a 24 px square nobody can read them. */
const WORDS = ['vulkan', 'kicad'];

function ToolMark({ mark }: { mark?: string }) {
  if (mark === 'nvidia') return <IssuerMark issuer="NVIDIA" />;
  const d = mark && toolMarks[mark];
  return d ? <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" data-word={WORDS.includes(mark) || undefined}><path d={d} /></svg> : null;
}

/** The mark sits at the end of a block, so a tool without one is still a clean block of text. */
export function Tools() {
  return (
    <>
      {tools.map(({ group, items }) => (
        <section key={group} className="tool-group">
          <h3>{group}</h3>
          <ul>
            {items.map(({ name, used, mark }) => (
              <li key={name} className="tool">
                <strong>{name}</strong>
                <span className="small muted">
                  {used.map((slug, i) => (
                    <Fragment key={slug}>{i > 0 && ', '}<a data-focus-id={`tool-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${slug}`} href={'#/projects/' + slug}>{projects.find(p => p.slug === slug)!.name}</a></Fragment>
                  ))}
                </span>
                <ToolMark mark={mark} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
