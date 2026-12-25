import { useState } from 'react';
import { computeMerkleProof, MERKLE_NODES } from '../utils/portfolio';

interface NodePos {
  id: string;
  x: number;
  y: number;
}

const NODE_POSITIONS: NodePos[] = [
  { id: 'ROOT', x: 320, y: 34 },
  { id: 'H03', x: 168, y: 102 },
  { id: 'H47', x: 472, y: 102 },
  { id: 'H01', x: 92, y: 170 },
  { id: 'H23', x: 244, y: 170 },
  { id: 'H45', x: 396, y: 170 },
  { id: 'H67', x: 548, y: 170 },
  { id: 'L0', x: 54, y: 242 },
  { id: 'L1', x: 130, y: 242 },
  { id: 'L2', x: 206, y: 242 },
  { id: 'L3', x: 282, y: 242 },
  { id: 'L4', x: 358, y: 242 },
  { id: 'L5', x: 434, y: 242 },
  { id: 'L6', x: 510, y: 242 },
  { id: 'L7', x: 586, y: 242 },
];

const EDGES: [string, string][] = [
  ['ROOT', 'H03'],
  ['ROOT', 'H47'],
  ['H03', 'H01'],
  ['H03', 'H23'],
  ['H47', 'H45'],
  ['H47', 'H67'],
  ['H01', 'L0'],
  ['H01', 'L1'],
  ['H23', 'L2'],
  ['H23', 'L3'],
  ['H45', 'L4'],
  ['H45', 'L5'],
  ['H67', 'L6'],
  ['H67', 'L7'],
];

const POS_MAP = Object.fromEntries(NODE_POSITIONS.map((n) => [n.id, n]));

export function MerkleProofSvg() {
  const [selectedLeaf, setSelectedLeaf] = useState(3);
  const proof = computeMerkleProof(selectedLeaf);

  const pathSet = new Set(proof.pathNodeIds);
  const siblingSet = new Set(proof.siblingNodeIds);

  return (
    <div className="border border-[#1c1c20] bg-[#0d0d0f] min-w-0 max-w-full overflow-hidden">
      {/* Leaf picker bar */}
      <div
        role="group"
        aria-label="Select 4 KiB .vgraph leaf page to trace Merkle proof"
        className="px-4 py-3 border-b border-[#1c1c20] flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[12px] text-[#858594] mr-1.5">
            Leaf page:
          </span>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
            const active = idx === selectedLeaf;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedLeaf(idx)}
                aria-pressed={active}
                className={`px-2.5 py-1 rounded-[4px] font-mono text-[12px] border cursor-pointer ${
                  active
                    ? 'border-[#e6e6ea] bg-[#e6e6ea] text-[#0a0a0a] font-semibold'
                    : 'border-[#6b6b75] bg-transparent text-[#e6e6ea] hover:bg-[#16161a]'
                }`}
              >
                L{idx}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[12px] text-[#858594]">
          Merkle root:{' '}
          <span className="text-[#4ade80]">PASS</span>
        </span>
      </div>

      {/* SVG Binary Merkle Tree (only active path edges are #ff6321; nodes use #2a2a30) */}
      <div className="p-4 overflow-x-auto">
        <svg
          viewBox="0 0 640 274"
          className="w-full min-w-[540px] h-auto block"
          role="img"
          aria-label={`Merkle proof path from leaf ${proof.leafId} through ${proof.pathNodeIds.join(', ')} verified against root ${proof.rootHash}`}
        >
          {EDGES.map(([parentId, childId]) => {
            const p = POS_MAP[parentId];
            const c = POS_MAP[childId];
            const isPathEdge = pathSet.has(parentId) && pathSet.has(childId);
            const isSiblingEdge = pathSet.has(parentId) && siblingSet.has(childId);
            const stroke = isPathEdge
              ? '#ff6321'
              : isSiblingEdge
                ? '#6b6b75'
                : '#1c1c20';
            return (
              <line
                key={`${parentId}-${childId}`}
                x1={p.x}
                y1={p.y + 18}
                x2={c.x}
                y2={c.y - 18}
                stroke={stroke}
                strokeWidth={isPathEdge ? 2 : 1.25}
                strokeDasharray={isSiblingEdge ? '4 3' : undefined}
              />
            );
          })}

          {NODE_POSITIONS.map((pos) => {
            const node = MERKLE_NODES[pos.id];
            const isPath = pathSet.has(pos.id);
            const isSibling = siblingSet.has(pos.id);
            const isLeaf = node.level === 3;
            const boxW = pos.id === 'ROOT' ? 132 : isLeaf ? 68 : 88;
            const boxH = 36;

            return (
              <g
                key={pos.id}
                onClick={isLeaf ? () => setSelectedLeaf(node.index) : undefined}
                style={isLeaf ? { cursor: 'pointer' } : undefined}
              >
                <rect
                  x={pos.x - boxW / 2}
                  y={pos.y - boxH / 2}
                  width={boxW}
                  height={boxH}
                  rx="3"
                  fill={isPath || isSibling ? '#16161a' : '#111113'}
                  stroke={isPath || isSibling ? '#6b6b75' : '#2a2a30'}
                  strokeWidth="1"
                />
                <text
                  x={pos.x}
                  y={pos.y - 2}
                  textAnchor="middle"
                  fill={isPath || isSibling ? '#f4f4f6' : '#858594'}
                  fontSize="12"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight={isPath ? '600' : '400'}
                >
                  {pos.id === 'ROOT' ? 'ROOT' : pos.id}
                </text>
                <text
                  x={pos.x}
                  y={pos.y + 12}
                  textAnchor="middle"
                  fill={isPath ? '#e6e6ea' : '#858594'}
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.hash}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Verification Transcript */}
      <div className="px-4 py-3 border-t border-[#1c1c20] font-mono text-[12px] text-[#858594] flex flex-wrap items-center justify-between gap-2 tabular-nums">
        <span>
          Active Leaf: <strong className="text-[#e6e6ea]">{proof.leafId}</strong>{' '}
          ({proof.leafHash}) · Siblings: {proof.siblingNodeIds.join(', ')}
        </span>
        <span>
          Root {proof.rootHash}: <span className="text-[#4ade80]">PASS</span>
        </span>
      </div>
    </div>
  );
}
