/**
 * Crisp Mermaid.js-style SVG flowchart diagrams with dark-bordered rounded-rect nodes,
 * monospace port/protocol labels, orthogonal/curved connectors, and subtle animated
 * dashed signal pulses (CSS stroke-dashoffset, paused on prefers-reduced-motion).
 */

export function VelaUmaMermaidDiagram() {
  return (
    <figure className="space-y-3">
      <div className="rounded-[6px] border border-[#242428] bg-[#111113] overflow-hidden">
        <div className="px-4 py-2.5 border-b border-[#1c1c20] bg-[#0d0d0f] flex flex-wrap items-center justify-between gap-2 font-mono text-[12px]">
          <span className="text-[#e6e6ea]">flowchart LR · velaUma_zero_copy_uma.mmd</span>
          <span className="text-[#858594]">0 B host↔GPU staging copy</span>
        </div>

        <div className="p-4 sm:p-5 overflow-x-auto bg-[#0c0c0e]">
          <svg
            viewBox="0 0 920 186"
            className="w-full min-w-[740px] lg:min-w-0 h-auto block"
            role="img"
            aria-label="Mermaid-style flowchart of velaUma Zero-Copy UMA: NVMe (.vidx/.vlex) via io_uring O_DIRECT to memfd/udmabuf, via SHA-NI .vprf to Vulkan RADV (INT4/INT8), then to 3-Way RRF + OOD Gate."
          >
            <defs>
              <marker
                id="mmd-arrow-orange"
                viewBox="0 0 10 10"
                refX="8.5"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#ff6321" />
              </marker>
              <marker
                id="mmd-arrow-muted"
                viewBox="0 0 10 10"
                refX="8.5"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#858594" />
              </marker>
            </defs>

            {/* Subgraph frame: Unified DDR4 Memory Domain */}
            <rect
              x="252"
              y="12"
              width="426"
              height="162"
              rx="6"
              fill="rgba(255, 255, 255, 0.015)"
              stroke="#2a2a30"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <text
              x="266"
              y="30"
              fill="#858594"
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
            >
              subgraph UMA_DDR4_COHERENT [Shared Physical Pages · 0 B Copy]
            </text>

            {/* Node 1: NVMe (.vidx/.vlex) */}
            <g>
              <rect
                x="10"
                y="46"
                width="160"
                height="104"
                rx="6"
                fill="#141417"
                stroke="#3a3a42"
                strokeWidth="1.25"
              />
              <rect
                x="10"
                y="46"
                width="160"
                height="26"
                rx="6"
                fill="#19191d"
              />
              <line x1="10" y1="72" x2="170" y2="72" stroke="#242428" strokeWidth="1" />
              <text
                x="22"
                y="63"
                fill="#f4f4f6"
                fontSize="12"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                NVMe (.vidx/.vlex)
              </text>
              <text
                x="22"
                y="94"
                fill="#c8c8d0"
                fontSize="12"
                fontFamily="JetBrains Mono, monospace"
              >
                4 KiB LBA pages
              </text>
              <text
                x="22"
                y="116"
                fill="#858594"
                fontSize="12"
                fontFamily="JetBrains Mono, monospace"
              >
                SQPOLL fixed buf
              </text>
              <text
                x="22"
                y="138"
                fill="#858594"
                fontSize="12"
                fontFamily="JetBrains Mono, monospace"
              >
                0 B HDD wake
              </text>
            </g>

            {/* Connector 1: io_uring O_DIRECT */}
            <path
              d="M 170 98 L 266 98"
              fill="none"
              stroke="#3a3a42"
              strokeWidth="1.5"
            />
            <path
              d="M 170 98 L 266 98"
              fill="none"
              stroke="#ff6321"
              strokeWidth="1.75"
              strokeDasharray="6 6"
              className="mermaid-pulse"
              markerEnd="url(#mmd-arrow-orange)"
            />
            <rect
              x="176"
              y="66"
              width="86"
              height="20"
              rx="3"
              fill="#0c0c0e"
              stroke="#2a2a30"
              strokeWidth="1"
            />
            <text
              x="219"
              y="80"
              textAnchor="middle"
              fill="#e6e6ea"
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
            >
              io_uring
            </text>
            <text
              x="219"
              y="116"
              textAnchor="middle"
              fill="#858594"
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
            >
              O_DIRECT
            </text>

            {/* Node 2: memfd/udmabuf */}
            <g>
              <rect
                x="268"
                y="46"
                width="164"
                height="104"
                rx="6"
                fill="#141417"
                stroke="#3a3a42"
                strokeWidth="1.25"
              />
              <rect
                x="268"
                y="46"
                width="164"
                height="26"
                rx="6"
                fill="#19191d"
              />
              <line x1="268" y1="72" x2="432" y2="72" stroke="#242428" strokeWidth="1" />
              <text
                x="280"
                y="63"
                fill="#f4f4f6"
                fontSize="12"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                memfd / udmabuf
              </text>
              <text
                x="280"
                y="94"
                fill="#c8c8d0"
                fontSize="12"
                fontFamily="JetBrains Mono, monospace"
              >
                F_SEAL_SHRINK
              </text>
              <text
                x="280"
                y="116"
                fill="#858594"
                fontSize="12"
                fontFamily="JetBrains Mono, monospace"
              >
                dma_fd pinned
              </text>
              <text
                x="280"
                y="138"
                fontSize="12"
                fontFamily="JetBrains Mono, monospace"
              >
                <tspan fill="#858594">Merkle: </tspan>
                <tspan fill="#4ade80">PASS</tspan>
              </text>
            </g>

            {/* Connector 2: SHA-NI .vprf */}
            <path
              d="M 432 98 L 512 98"
              fill="none"
              stroke="#3a3a42"
              strokeWidth="1.5"
            />
            <path
              d="M 432 98 L 512 98"
              fill="none"
              stroke="#ff6321"
              strokeWidth="1.75"
              strokeDasharray="6 6"
              className="mermaid-pulse"
              markerEnd="url(#mmd-arrow-orange)"
            />
            <rect
              x="436"
              y="66"
              width="72"
              height="20"
              rx="3"
              fill="#0c0c0e"
              stroke="#2a2a30"
              strokeWidth="1"
            />
            <text
              x="472"
              y="80"
              textAnchor="middle"
              fill="#e6e6ea"
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
            >
              SHA-NI
            </text>
            <text
              x="472"
              y="116"
              textAnchor="middle"
              fill="#858594"
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
            >
              .vprf root
            </text>

            {/* Node 3: Vulkan RADV (INT4/INT8) */}
            <g>
              <rect
                x="514"
                y="46"
                width="152"
                height="104"
                rx="6"
                fill="#141417"
                stroke="#3a3a42"
                strokeWidth="1.25"
              />
              <rect
                x="514"
                y="46"
                width="152"
                height="26"
                rx="6"
                fill="#19191d"
              />
              <line x1="514" y1="72" x2="666" y2="72" stroke="#242428" strokeWidth="1" />
              <text
                x="524"
                y="63"
                fill="#f4f4f6"
                fontSize="12"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                Vulkan RADV
              </text>
              <text
                x="524"
                y="94"
                fill="#c8c8d0"
                fontSize="12"
                fontFamily="JetBrains Mono, monospace"
              >
                INT4 / INT8 dot
              </text>
              <text
                x="524"
                y="116"
                fill="#858594"
                fontSize="12"
                fontFamily="JetBrains Mono, monospace"
              >
                Vega 3 (3 CU)
              </text>
              <text
                x="524"
                y="138"
                fill="#e6e6ea"
                fontSize="12"
                fontFamily="JetBrains Mono, monospace"
              >
                subgroupAdd
              </text>
            </g>

            {/* Connector 3: RADV -> 3-Way RRF + OOD Gate */}
            <path
              d="M 666 98 L 742 98"
              fill="none"
              stroke="#3a3a42"
              strokeWidth="1.5"
            />
            <path
              d="M 666 98 L 742 98"
              fill="none"
              stroke="#ff6321"
              strokeWidth="1.75"
              strokeDasharray="6 6"
              className="mermaid-pulse"
              markerEnd="url(#mmd-arrow-orange)"
            />
            <text
              x="704"
              y="86"
              textAnchor="middle"
              fill="#858594"
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
            >
              top-k
            </text>

            {/* Node 4: 3-Way RRF + OOD Gate */}
            <g>
              <rect
                x="744"
                y="46"
                width="166"
                height="104"
                rx="6"
                fill="#141417"
                stroke="#ff6321"
                strokeWidth="1.25"
              />
              <rect
                x="744"
                y="46"
                width="166"
                height="26"
                rx="6"
                fill="#1c1512"
              />
              <line x1="744" y1="72" x2="910" y2="72" stroke="#2c1d17" strokeWidth="1" />
              <text
                x="756"
                y="63"
                fill="#f4f4f6"
                fontSize="12"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                3-Way RRF + OOD
              </text>
              <text
                x="756"
                y="94"
                fill="#c8c8d0"
                fontSize="12"
                fontFamily="JetBrains Mono, monospace"
              >
                BM25F + Dense
              </text>
              <text
                x="756"
                y="116"
                fill="#858594"
                fontSize="12"
                fontFamily="JetBrains Mono, monospace"
              >
                + Vision Fusion
              </text>
              <text
                x="756"
                y="138"
                fontSize="12"
                fontFamily="JetBrains Mono, monospace"
              >
                <tspan fill="#e6e6ea">85.1 ms · </tspan>
                <tspan fill="#4ade80">PASS</tspan>
              </text>
            </g>
          </svg>
        </div>
      </div>

      <figcaption className="text-[13px] leading-[20px] text-[#858594]">
        Diagram 1 · velaUma Zero-Copy UMA read path: NVMe (.vidx/.vlex) → io_uring O_DIRECT → memfd/udmabuf → SHA-NI .vprf → Vulkan RADV (INT4/INT8) → 3-Way RRF + OOD Gate.
      </figcaption>
    </figure>
  );
}

export function HardwareSoftwareStackDiagram() {
  return (
    <figure className="space-y-3">
      <div className="rounded-[6px] border border-[#242428] bg-[#111113] overflow-hidden">
        <div className="px-4 py-2.5 border-b border-[#1c1c20] bg-[#0d0d0f] flex flex-wrap items-center justify-between gap-2 font-mono text-[12px]">
          <span className="text-[#e6e6ea]">flowchart LR · hardware_software_stack.mmd</span>
          <span className="text-[#858594]">Silicon &amp; RF → Systems Runtime → Interactive Tools</span>
        </div>

        <div className="p-4 sm:p-5 overflow-x-auto bg-[#0c0c0e]">
          <svg
            viewBox="0 0 920 226"
            className="w-full min-w-[720px] lg:min-w-0 h-auto block"
            role="img"
            aria-label="Mermaid-style flowchart of Mickel Angelo's Hardware-Software Stack: Silicon and RF (DE10-Lite FPGA, ESP32-S3/C6, Sionna RT) flowing into Systems Runtime (C11, CUDA 12.x, Linux 6.14) and into Interactive Tools (CLI, JSON, Three.js)."
          >
            <defs>
              <marker
                id="stack-arrow-orange"
                viewBox="0 0 10 10"
                refX="8.5"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#ff6321" />
              </marker>
            </defs>

            {/* Column 1 Group: Silicon & RF */}
            <rect
              x="12"
              y="14"
              width="254"
              height="198"
              rx="6"
              fill="#111113"
              stroke="#2a2a30"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <text
              x="24"
              y="34"
              fill="#e6e6ea"
              fontSize="12"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              Silicon &amp; RF
            </text>

            {/* Sub-nodes Col 1 */}
            {[
              { y: 48, title: 'DE10-Lite FPGA / 8086', sub: 'Verilog · 74HC573 · KiCad PCB' },
              { y: 102, title: 'ESP32-S3 / ESP32-C6', sub: 'SPI/UART · Bus Sniffing · TFT' },
              { y: 156, title: 'Sionna RT (6G / RF)', sub: 'Ray-traced RIS · Sub-THz DSP' },
            ].map((node) => (
              <g key={node.title}>
                <rect
                  x="24"
                  y={node.y}
                  width="230"
                  height="44"
                  rx="5"
                  fill="#16161a"
                  stroke="#3a3a42"
                  strokeWidth="1"
                />
                <text
                  x="36"
                  y={node.y + 18}
                  fill="#f4f4f6"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.title}
                </text>
                <text
                  x="36"
                  y={node.y + 34}
                  fill="#858594"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.sub}
                </text>
              </g>
            ))}

            {/* Connectors Col 1 -> Col 2 */}
            <path
              d="M 254 70 C 292 70, 294 70, 336 70"
              fill="none"
              stroke="#3a3a42"
              strokeWidth="1.25"
            />
            <path
              d="M 254 70 C 292 70, 294 70, 336 70"
              fill="none"
              stroke="#ff6321"
              strokeWidth="1.5"
              strokeDasharray="5 5"
              className="mermaid-pulse"
              markerEnd="url(#stack-arrow-orange)"
            />

            <path
              d="M 254 124 C 292 124, 294 124, 336 124"
              fill="none"
              stroke="#3a3a42"
              strokeWidth="1.25"
            />
            <path
              d="M 254 124 C 292 124, 294 124, 336 124"
              fill="none"
              stroke="#ff6321"
              strokeWidth="1.5"
              strokeDasharray="5 5"
              className="mermaid-pulse"
              markerEnd="url(#stack-arrow-orange)"
            />

            <path
              d="M 254 178 C 292 178, 294 178, 336 178"
              fill="none"
              stroke="#3a3a42"
              strokeWidth="1.25"
            />
            <path
              d="M 254 178 C 292 178, 294 178, 336 178"
              fill="none"
              stroke="#ff6321"
              strokeWidth="1.5"
              strokeDasharray="5 5"
              className="mermaid-pulse"
              markerEnd="url(#stack-arrow-orange)"
            />

            <text x="295" y="61" textAnchor="middle" fill="#858594" fontSize="11" fontFamily="JetBrains Mono, monospace">
              MMIO/DMA
            </text>
            <text x="295" y="115" textAnchor="middle" fill="#858594" fontSize="11" fontFamily="JetBrains Mono, monospace">
              USB/SPI
            </text>
            <text x="295" y="169" textAnchor="middle" fill="#858594" fontSize="11" fontFamily="JetBrains Mono, monospace">
              IQ/CIR
            </text>

            {/* Column 2 Group: Systems Runtime */}
            <rect
              x="326"
              y="14"
              width="268"
              height="198"
              rx="6"
              fill="#111113"
              stroke="#ff6321"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <text
              x="338"
              y="34"
              fill="#f4f4f6"
              fontSize="12"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              Systems Runtime
            </text>

            {[
              { y: 48, title: 'C11 + Linux 6.14 Kernel', sub: 'io_uring · memfd · udmabuf · PE' },
              { y: 102, title: 'CUDA 12.x / Vulkan RADV', sub: 'Pascal __dp4a · CCCL · INT4' },
              { y: 156, title: 'Bare-Metal OS & DSP', sub: 'Solus x86_64 · vox audio denoise' },
            ].map((node) => (
              <g key={node.title}>
                <rect
                  x="338"
                  y={node.y}
                  width="244"
                  height="44"
                  rx="5"
                  fill="#16161a"
                  stroke="#3a3a42"
                  strokeWidth="1"
                />
                <text
                  x="350"
                  y={node.y + 18}
                  fill="#f4f4f6"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.title}
                </text>
                <text
                  x="350"
                  y={node.y + 34}
                  fill="#858594"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.sub}
                </text>
              </g>
            ))}

            {/* Connectors Col 2 -> Col 3 */}
            {[70, 124, 178].map((y, idx) => (
              <g key={y}>
                <path
                  d={`M 582 ${y} C 622 ${y}, 624 ${y}, 664 ${y}`}
                  fill="none"
                  stroke="#3a3a42"
                  strokeWidth="1.25"
                />
                <path
                  d={`M 582 ${y} C 622 ${y}, 624 ${y}, 664 ${y}`}
                  fill="none"
                  stroke="#ff6321"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                  className="mermaid-pulse"
                  markerEnd="url(#stack-arrow-orange)"
                />
                <text
                  x="623"
                  y={y - 9}
                  textAnchor="middle"
                  fill="#858594"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {idx === 0 ? 'POSIX' : idx === 1 ? 'JSONL' : 'WebGL'}
                </text>
              </g>
            ))}

            {/* Column 3 Group: Interactive Tools */}
            <rect
              x="654"
              y="14"
              width="254"
              height="198"
              rx="6"
              fill="#111113"
              stroke="#2a2a30"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <text
              x="666"
              y="34"
              fill="#e6e6ea"
              fontSize="12"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              Interactive Tools
            </text>

            {[
              { y: 48, title: 'CLI & Eval Harnesses', sub: 'vela_eval · ctest · stress_v24' },
              { y: 102, title: 'JSON / Telemetry Artifacts', sub: 'PE dumps · eval_300 · golden' },
              { y: 156, title: 'Three.js / Web UI', sub: 'RF digital twins · Next.js apps' },
            ].map((node) => (
              <g key={node.title}>
                <rect
                  x="666"
                  y={node.y}
                  width="230"
                  height="44"
                  rx="5"
                  fill="#16161a"
                  stroke="#3a3a42"
                  strokeWidth="1"
                />
                <text
                  x="678"
                  y={node.y + 18}
                  fill="#f4f4f6"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.title}
                </text>
                <text
                  x="678"
                  y={node.y + 34}
                  fill="#858594"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.sub}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      <figcaption className="text-[13px] leading-[20px] text-[#858594]">
        Diagram 2 · End-to-end hardware-software stack spanning Silicon &amp; RF (DE10-Lite FPGA, ESP32-S3/C6, Sionna RT), Systems Runtime (C11, CUDA 12.x, Linux 6.14), and Interactive Tools (CLI, JSON, Three.js).
      </figcaption>
    </figure>
  );
}
