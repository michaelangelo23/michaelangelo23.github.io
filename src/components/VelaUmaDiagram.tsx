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
        <rect x="122" y="18" width="106" height="68" rx="4" fill="#141417" stroke="#0f9f6e" strokeWidth="1.2" />
        <rect x="252" y="18" width="96" height="68" rx="4" fill="#141417" stroke="#ff6321" strokeWidth="1.2" />
        <rect x="372" y="18" width="86" height="68" rx="4" fill="#141417" stroke="#7c3aed" strokeWidth="1.2" />
        <path d="M98 52h22M228 52h22M348 52h22" stroke="#8c8c9b" strokeWidth="1.4" />
        <path d="M122 52l-6-3.5v7zM252 52l-6-3.5v7zM372 52l-6-3.5v7z" fill="#ff6321" />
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
    <>
      <p className="small muted scroll-hint">Scroll sideways to view the full diagram.</p>
      <div className="wide-figure" tabIndex={0} role="region" aria-label="velaUma zero-copy pipeline diagram">
        <svg
          viewBox="0 0 904 166"
          fill="none"
          role="img"
          aria-label="velaUma zero-copy read path from NVMe via io_uring into memfd and udmabuf shared RAM, verified with SHA-NI, scored by Vulkan RADV on Vega 3, and combined with 3-way Reciprocal Rank Fusion."
        >
          <rect x="242" y="10" width="420" height="146" rx="6" fill="none" stroke="#303037" strokeWidth="1.2" strokeDasharray="4 4" />
          <text x="256" y="28" fill="#8c8c9b" fontSize="11">Shared physical RAM (no host-to-GPU copy)</text>

          <rect x="8" y="44" width="184" height="96" rx="6" fill="#111113" stroke="#52525c" strokeWidth="1.25" />
          <rect x="260" y="44" width="184" height="96" rx="6" fill="#111113" stroke="#0f9f6e" strokeWidth="1.25" />
          <rect x="468" y="44" width="176" height="96" rx="6" fill="#111113" stroke="#ff6321" strokeWidth="1.25" />
          <rect x="708" y="44" width="188" height="96" rx="6" fill="#111113" stroke="#7c3aed" strokeWidth="1.25" />

          <path d="M192 92h66M444 92h22M644 92h62" stroke="#8c8c9b" strokeWidth="1.5" />
          <path d="M260 92l-8-4.5v9zM468 92l-8-4.5v9zM708 92l-8-4.5v9z" fill="#ff6321" />

          <g fill="#f4f4f6" fontSize="13" fontWeight="600">
            <text x="24" y="72">NVMe index</text>
            <text x="276" y="72">memfd + udmabuf</text>
            <text x="484" y="72">Vulkan RADV</text>
            <text x="724" y="72">3-way RRF</text>
          </g>
          <g fill="#c8c8d0" fontSize="12">
            <text x="24" y="96">io_uring reads</text>
            <text x="24" y="116" fill="#4ade80">0 B HDD read</text>
            <text x="276" y="96">SHA-NI Merkle check</text>
            <text x="276" y="116" fill="#4ade80" fontSize="11">Storage read check: 0.34%</text>
            <text x="484" y="96">Vega 3 compute</text>
            <text x="484" y="116">INT4 verified path</text>
            <text x="724" y="96">BM25F + text + vision</text>
            <text x="724" y="116">NVMe-resident index</text>
          </g>
          <g fill="#8c8c9b" fontSize="11" textAnchor="middle">
            <text x="225" y="84">DMA</text>
            <text x="685" y="84">scores</text>
          </g>
        </svg>
      </div>
    </>
  );
}
