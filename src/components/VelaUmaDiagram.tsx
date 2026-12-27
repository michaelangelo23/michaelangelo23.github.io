export function VelaUmaDiagram({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <svg
        viewBox="0 0 460 110"
        className="mini-pipe"
        fill="none"
        role="img"
        aria-label="velaUma pipeline: NVMe through io_uring, memfd and udmabuf shared RAM with SHA-NI Merkle check, Vulkan RADV on Vega 3, and 3-way RRF."
      >
        <rect x="2" y="18" width="96" height="68" rx="4" fill="#141417" stroke="#52525c" strokeWidth="1.2" />
        <rect x="122" y="18" width="106" height="68" rx="4" fill="#141417" stroke="#52525c" strokeWidth="1.2" />
        <rect x="252" y="18" width="96" height="68" rx="4" fill="#141417" stroke="#52525c" strokeWidth="1.2" />
        <rect x="372" y="18" width="86" height="68" rx="4" fill="#141417" stroke="#52525c" strokeWidth="1.2" />
        <path d="M98 52h22M228 52h22M348 52h22" stroke="#8c8c9b" strokeWidth="1.4" />
        <path d="M122 52l-6-3.5v7zM252 52l-6-3.5v7zM372 52l-6-3.5v7z" fill="var(--deep)" />
        <g fill="#f4f4f6" fontSize="11" fontWeight="600" textAnchor="middle">
          <text x="50" y="47">NVMe</text>
          <text x="175" y="47">udmabuf</text>
          <text x="300" y="47">Vega 3</text>
          <text x="415" y="47">RRF</text>
        </g>
        <g fill="#8c8c9b" fontSize="10" textAnchor="middle">
          <text x="50" y="65">io_uring</text>
          <text x="175" y="65">0 B copy</text>
          <text x="300" y="65">RADV INT4</text>
          <text x="415" y="65">3-way</text>
        </g>
      </svg>
    );
  }
  return (
    <figure className="plot-figure">
      <h3>Read path</h3>
      <div className="pipe" role="img" aria-label="velaUma zero-copy read path from NVMe via io_uring into memfd and udmabuf shared RAM, verified with SHA-NI, scored by Vulkan RADV on Vega 3, and combined with 3-way Reciprocal Rank Fusion.">
        <Stage name="NVMe index" lines={['io_uring reads', '0 B HDD read']} />
        <span className="pipe-arrow">DMA</span>
        <div className="pipe-ram">
          <span className="pipe-label">Shared physical RAM</span>
          <Stage name="memfd + udmabuf" lines={['SHA-NI Merkle check', 'no host-to-GPU copy']} />
          <span className="pipe-arrow" />
          <Stage name="Vulkan RADV" lines={['Vega 3 compute', 'INT4 verified path']} />
        </div>
        <span className="pipe-arrow">scores</span>
        <Stage name="3-way RRF" lines={['BM25F + text + vision', 'NVMe-resident index']} />
      </div>
    </figure>
  );
}

function Stage({ name, lines }: { name: string; lines: readonly string[] }) {
  return <div className="pipe-stage"><strong>{name}</strong>{lines.map(line => <span key={line}>{line}</span>)}</div>;
}
