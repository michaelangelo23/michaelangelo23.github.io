import { useState } from 'react';
import { storage } from '../data/measurements';
import { computeMerkleProof, MERKLE_NODES } from '../utils/portfolio';

const POS: Record<string, readonly [number, number]> = {
  ROOT: [320, 32],
  H03: [168, 98], H47: [472, 98],
  H01: [92, 164], H23: [244, 164], H45: [396, 164], H67: [548, 164],
  L0: [54, 234], L1: [130, 234], L2: [206, 234], L3: [282, 234],
  L4: [358, 234], L5: [434, 234], L6: [510, 234], L7: [586, 234],
};
const EDGES: readonly (readonly [string, string])[] = [
  ['ROOT', 'H03'], ['ROOT', 'H47'],
  ['H03', 'H01'], ['H03', 'H23'], ['H47', 'H45'], ['H47', 'H67'],
  ['H01', 'L0'], ['H01', 'L1'], ['H23', 'L2'], ['H23', 'L3'],
  ['H45', 'L4'], ['H45', 'L5'], ['H67', 'L6'], ['H67', 'L7'],
];

export function MerkleProofSvg() {
  const [leaf, setLeaf] = useState(3);
  const proof = computeMerkleProof(leaf);
  const pathSet = new Set(proof.pathNodeIds);
  const sibSet = new Set(proof.siblingNodeIds);

  return (
    <div className="merkle-box">
      <div className="merkle-bar">
        <div className="merkle-picks" role="group" aria-label="Select leaf page to trace Merkle proof">
          <span className="muted small">Leaf</span>
          {[0, 1, 2, 3, 4, 5, 6, 7].map(idx => (
            <button key={idx} type="button" className="mono" aria-pressed={idx === leaf} onClick={() => setLeaf(idx)}>
              L{idx}
            </button>
          ))}
        </div>
        <span className="muted small">
          Tamper suite: <span className="pass-tag">6/6 caught</span>
        </span>
      </div>
      <div className="merkle-svg-wrap">
        <svg
          viewBox="0 0 640 266"
          fill="none"
          role="img"
          aria-label={`Illustrative Merkle proof path from ${proof.leafId} through ${proof.pathNodeIds.join(', ')} with siblings ${proof.siblingNodeIds.join(', ')}`}
        >
          {EDGES.map(([p, c]) => {
            const [x1, y1] = POS[p];
            const [x2, y2] = POS[c];
            const active = pathSet.has(p) && pathSet.has(c);
            const sib = pathSet.has(p) && sibSet.has(c);
            return (
              <line
                key={p + c}
                x1={x1} y1={y1 + 17} x2={x2} y2={y2 - 17}
                stroke={active ? '#ff6321' : sib ? '#7db4ff' : '#27272b'}
                strokeWidth={active ? 2 : 1.2}
                strokeDasharray={sib ? '4 3' : undefined}
              />
            );
          })}
          {MERKLE_NODES.map(node => {
            const [cx, cy] = POS[node.id];
            const active = pathSet.has(node.id);
            const sib = sibSet.has(node.id);
            return (
              <g key={node.id}>
                <rect
                  x={cx - 32} y={cy - 17} width="64" height="34" rx="4"
                  fill={active ? '#16161a' : '#111113'}
                  stroke={active ? '#ff6321' : sib ? '#7db4ff' : '#303037'}
                  strokeWidth={active ? 1.5 : 1}
                />
                <text
                  x={cx} y={cy + 4} textAnchor="middle" fontSize="11"
                  fill={active ? '#f4f4f6' : sib ? '#c8c8d0' : '#8c8c9b'}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="terminal-foot">
        <span>Illustrative 8-page binary tree (orange is proof path, dashed blue is sibling hashes).</span>
        <span>4T storage verification overhead: 0.34% (<a href={storage[0].source.url}><code>phase1Storage.json</code></a>)</span>
      </div>
    </div>
  );
}
