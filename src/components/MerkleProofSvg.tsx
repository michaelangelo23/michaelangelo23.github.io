import { useState, type CSSProperties } from 'react';
import { rerank, format } from '../data/measurements';
import { computeMerkleProof, MERKLE_NODES } from '../utils/portfolio';

const tamper = rerank[6];
const label = (id: string) => MERKLE_NODES.find(n => n.id === id)!.label;

// root first; columns divide width in eighths so nodes align above covered pages
const LEVELS = [['ROOT'], ['H03', 'H47'], ['H01', 'H23', 'H45', 'H67']] as const;
const PAGES = [0, 1, 2, 3, 4, 5, 6, 7];
const ROW = 40;
const PITCH = 72;

// child-to-parent edges in sixteenths of width and px
const EDGES = [...LEVELS.slice(1), PAGES.map(i => 'L' + i)].flatMap((ids, depth) => ids.map((id, i) => {
  const x = (2 * i + 1) * (8 / ids.length);
  const parent = (2 * Math.floor(i / 2) + 1) * (16 / ids.length);
  const top = PITCH * depth + ROW;
  return { id, d: `M${x} ${top + PITCH - ROW}V${top + (PITCH - ROW) / 2}H${parent}V${top}` };
}));

export function MerkleProofSvg() {
  const [page, setPage] = useState(3);
  const { pathNodeIds: path, siblingNodeIds: siblings } = computeMerkleProof(page);
  const state = (id: string) => (path.includes(id) ? 'path' : siblings.includes(id) ? 'given' : undefined);
  const bits = page.toString(2).padStart(3, '0');
  // the lit path is its own layer, remounted per page so it can climb from the page to the root
  const lit = path.slice(0, -1).map(id => EDGES.find(e => e.id === id)!);

  return (
    <figure className="plot-figure">
      <h3>Proof for page {page}, address {bits}</h3>
      <div className="merkle">
        <div className="merkle-tree">
          <svg viewBox={`0 0 16 ${PITCH * 3 + ROW}`} preserveAspectRatio="none" fill="none" aria-hidden="true">
            {EDGES.map(({ id, d }) => <path key={id} data-state={state(id) === 'given' ? 'given' : undefined} d={d} vectorEffect="non-scaling-stroke" />)}
            {lit.map(({ id, d }, i) => <path key={page + id} className="light" style={{ '--i': i } as CSSProperties} d={d} vectorEffect="non-scaling-stroke" />)}
          </svg>
          {LEVELS.map((ids, depth) => (
            <div key={ids[0]} className="merkle-row" style={{ '--n': ids.length, '--i': 3 - depth } as CSSProperties} aria-hidden="true">
              {ids.map(id => <span key={id} className="mono" data-state={state(id)}>{label(id)}</span>)}
            </div>
          ))}
          <div className="merkle-row" style={{ '--n': 8, '--i': 0 } as CSSProperties} role="group" aria-label="Page to prove">
            {PAGES.map(i => (
              <button key={i} type="button" className="num" aria-pressed={i === page} aria-label={`Page ${i}`} data-state={state('L' + i)} onClick={() => setPage(i)}>{i}</button>
            ))}
          </div>
        </div>
        <ol className="merkle-steps small">
          <li><strong>Read page {page}</strong><span>from the drive, not trusted yet</span></li>
          {siblings.map((sibling, k) => {
            const mine = path[k];
            const right = bits[2 - k] === '1';
            const [a, b] = right ? [sibling, mine] : [mine, sibling];
            return (
              <li key={sibling}>
                <code>{label(path[k + 1])} = H({label(a)}, {label(b)})</code>
                <span>bit {k} is {bits[2 - k]}, so {label(mine)} goes on the {right ? 'right' : 'left'}</span>
              </li>
            );
          })}
        </ol>
      </div>
      <figcaption>
        <p>Illustrative 8-page tree. Orange is computed again from the page. Blue is the stored hash next to it. The page passes if the root it gives matches the stored root.</p>
        <p>Tamper suite: {format(tamper)} caught. <a href={tamper.source.url}><code>{tamper.source.file}</code></a></p>
      </figcaption>
    </figure>
  );
}
