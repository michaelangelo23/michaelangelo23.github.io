import { DEEP_DIVE_TABS, type DeepDiveTab } from '../data/portfolioData';
import { HardwareSoftwareStackDiagram } from './MermaidFlowDiagrams';
import { MerkleProofSvg } from './MerkleProofSvg';

interface DeepDiveSectionProps {
  activeTabId: DeepDiveTab['id'];
  onSelectTab: (id: DeepDiveTab['id']) => void;
}

export function DeepDiveSection({
  activeTabId,
  onSelectTab,
}: DeepDiveSectionProps) {
  const currentTab =
    DEEP_DIVE_TABS.find((t) => t.id === activeTabId) ?? DEEP_DIVE_TABS[0];

  return (
    <section
      id="architecture"
      className="relative z-10 border-t border-[#1c1c20] bg-[#0a0a0a]/95"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-12">
        {/* Diagram 2: Hardware-to-Software Engineering Stack */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div className="space-y-1.5">
              <p className="font-mono text-[12px] tracking-[0.06em] uppercase text-[#858594]">
                SYSTEMS ARCHITECTURE · SILICON TO TOOLING
              </p>
              <h2 className="text-[28px] leading-[34px] font-semibold tracking-[-0.02em] text-[#f4f4f6] [text-wrap:balance]">
                Architecture
              </h2>
            </div>
            <p className="text-[14px] leading-[22px] text-[#858594] max-w-[46ch]">
              Full-stack engineering span from FPGA &amp; RF hardware through
              C11/CUDA runtimes to deterministic diagnostic interfaces.
            </p>
          </div>

          <HardwareSoftwareStackDiagram />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-2">
          {/* Sticky Left Rail */}
          <div className="lg:col-span-4 min-w-0 lg:sticky lg:top-20 space-y-6">
            <div className="space-y-2.5">
              <h3 className="text-[20px] leading-[26px] font-semibold tracking-[-0.015em] text-[#f4f4f6]">
                velaUma Runtime Invariants
              </h3>
              <p className="text-[14px] leading-[22px] text-[#858594]">
                Four low-level guarantees behind the flagship engine: unified
                memory zero-copy DMA, hardware Merkle verification, hybrid RRF
                fusion, and archival disk isolation.
              </p>
            </div>

            {/* 4 Interactive Left-Rail Tabs (no 01/02/03 prefixes; single active accent indicator) */}
            <div
              role="tablist"
              aria-label="velaUma architecture deep dive topics"
              className="border-t border-[#1c1c20]"
            >
              {DEEP_DIVE_TABS.map((tab) => {
                const isActive = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectTab(tab.id)}
                    className={`w-full text-left py-3.5 px-3 border-b border-[#1c1c20] flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#111113] text-[#f4f4f6]'
                        : 'text-[#858594] hover:text-[#e6e6ea] hover:bg-[#111113]/60'
                    }`}
                  >
                    <span className="text-[14px] font-medium truncate">
                      {tab.shortTitle}
                    </span>
                    <span
                      className={`font-mono text-[12px] shrink-0 ${
                        isActive ? 'text-[#ff6321]' : 'text-[#858594]'
                      }`}
                      aria-hidden="true"
                    >
                      {isActive ? '→' : '+'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Pane: Borderless Narrative + Single-Border Code Block */}
          <div
            role="tabpanel"
            aria-label={currentTab.title}
            className="lg:col-span-8 min-w-0 space-y-8"
          >
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="font-mono text-[12px] text-[#858594]">
                  {currentTab.terminalLang} · {currentTab.terminalTitle}
                </p>
                <h3 className="text-[24px] leading-[30px] font-semibold tracking-[-0.015em] text-[#f4f4f6]">
                  {currentTab.title}
                </h3>
                <p className="text-[15px] leading-[25px] text-[#c8c8d0]">
                  {currentTab.summary}
                </p>
              </div>

              {/* Borderless 2x2 / 4-col Key Facts Definition List */}
              <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 pt-2 border-t border-[#1c1c20]">
                {currentTab.keyFacts.map((fact) => (
                  <div key={fact.label} className="pt-3 space-y-1">
                    <dt className="font-mono text-[12px] text-[#858594]">
                      {fact.label}
                    </dt>
                    <dd className="font-mono text-[13px] font-medium text-[#e6e6ea] tabular-nums">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Interactive SVG Proof Tree when Tab .vprf Merkle Proofs is active */}
            {currentTab.id === 'merkle' && <MerkleProofSvg />}

            {/* Code Block (single border level) */}
            <div className="border border-[#1c1c20] bg-[#111113]">
              <div className="px-4 py-2.5 border-b border-[#1c1c20] flex flex-wrap items-center justify-between gap-2 font-mono text-[12px]">
                <span className="text-[#e6e6ea]">{currentTab.terminalTitle}</span>
                <span className="text-[#858594]">{currentTab.terminalLang}</span>
              </div>
              <pre className="p-5 bg-[#0a0a0a] font-mono text-[12px] sm:text-[13px] leading-relaxed text-[#e6e6ea] overflow-x-auto">
                <code>{currentTab.terminalCode}</code>
              </pre>
              <div className="px-4 py-3 border-t border-[#1c1c20] text-[13px] text-[#858594]">
                {currentTab.footnote}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
