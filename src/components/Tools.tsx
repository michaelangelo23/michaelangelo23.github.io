import { type Tool, tools } from '../data/profile';
import { projects } from '../data/projects';

/** One line for each project in a group, in the order the projects first appear. */
const linesOf = (items: readonly Tool[]) =>
  [...new Set(items.flatMap(tool => tool.used))]
    .map(slug => ({ slug, items: items.filter(tool => tool.used.includes(slug)) }));

export function Tools() {
  return (
    <>
      {tools.map(({ group, items }) => (
        <section key={group} className="tool-group">
          <h3>{group}</h3>
          <ul className="tool-rows">
            {linesOf(items).map(({ slug, items: used }) => {
              const project = projects.find(p => p.slug === slug)!;
              return (
                <li key={slug} className="tool-row">
                  <span>{used.map(t => t.name).join(', ')}</span>
                  <a data-focus-id={`tool-${slug}`} href={'#/projects/' + slug}>{project.name}</a>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </>
  );
}
