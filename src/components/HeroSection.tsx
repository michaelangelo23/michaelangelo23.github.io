import { useState } from 'react';
import {
  AUTHOR_PROFILE,
  HERO_TERMINAL_TABS,
  type HeroTerminalTab,
} from '../data/portfolioData';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onJumpToVelaUma: () => void;
}

export function HeroSection({
  onExploreProjects,
  onJumpToVelaUma,
}: HeroSectionProps) {
  const [activeTabId, setActiveTabId] =
    useState<HeroTerminalTab['id']>('whoami');

  const activeTab =
    HERO_TERMINAL_TABS.find((t) => t.id === activeTabId) ??
    HERO_TERMINAL_TABS[0];

  return (
    <section id="hero" className="relative z-10 bg-transparent">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-[56px] lg:pt-[88px] pb-16 lg:pb-24">
        <div className="grid grid-cols-1 min-[1140px]:grid-cols-12 gap-10 min-[1140px]:gap-10 items-start">
          {/* Left Column: Main Personal Engineering Identity */}
          <div className="min-[1140px]:col-span-6 max-w-[640px] min-w-0 space-y-6 hero-reveal">
            <p className="font-mono text-[12px] leading-4 tracking-[0.04em] text-[#858594]">
              COMPUTER ENGINEERING · USC CEBU · GDGOC SAN CARLOS
            </p>

            <h1 className="font-semibold text-[36px] leading-[40px] lg:text-[52px] lg:leading-[56px] tracking-[-0.03em] text-[#f4f4f6] [text-wrap:balance]">
              Systems, GPU compute, and bare-metal hardware.
            </h1>

            <p className="text-[16px] leading-[26px] text-[#c8c8d0]">
              Building offline-first C11/Vulkan search engines, CUDA kernels, PE
              binary analyzers, 8086/FPGA hardware, and RF digital twins.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <button
                type="button"
                onClick={onExploreProjects}
                className="inline-flex items-center justify-center px-5 py-2.5 text-[14px] font-semibold bg-[#ff6321] hover:bg-[#ff814d] text-[#0a0a0a] rounded-[6px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Projects
              </button>

              <a
                href={AUTHOR_PROFILE.githubProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] font-medium text-[#e6e6ea] hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                GitHub (@michaelangelo23) ↗
              </a>
            </div>
          </div>

          {/* Right Column: Interactive System Telemetry & Artifact Terminal */}
          <div className="min-[1140px]:col-span-6 min-w-0">
            <div className="rounded-[6px] border border-[#2a2a30] bg-[#111113] overflow-hidden">
              {/* Terminal Chrome + Tab Switcher */}
              <div className="px-4 py-2.5 border-b border-[#1c1c20] bg-[#0d0d0f] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span className="w-2 h-2 rounded-full bg-[#3a3a42] block" />
                    <span className="w-2 h-2 rounded-full bg-[#3a3a42] block" />
                    <span className="w-2 h-2 rounded-full bg-[#3a3a42] block" />
                  </div>
                  <span className="font-mono text-[12px] text-[#858594] truncate">
                    {activeTab.filename}
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="System telemetry and artifact views"
                  className="flex flex-wrap items-center gap-1"
                >
                  {HERO_TERMINAL_TABS.map((tab) => {
                    const active = tab.id === activeTab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTabId(tab.id)}
                        className={`px-2.5 py-1 rounded-[4px] font-mono text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#19191d] text-[#f4f4f6] border border-[#6b6b75]'
                            : 'text-[#858594] hover:text-[#e6e6ea] border border-transparent'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Terminal Body */}
              <div
                role="tabpanel"
                aria-label={`${activeTab.label} telemetry`}
                className="p-4 sm:p-5 bg-[#0c0c0e] font-mono text-[12px] leading-[22px] space-y-4"
              >
                <div className="text-[#858594] truncate">{activeTab.command}</div>

                <dl className="divide-y divide-[#1c1c20]">
                  {activeTab.lines.map((line) => (
                    <div
                      key={line.key}
                      className="py-2 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-x-4 gap-y-0.5 items-baseline"
                    >
                      <dt className="sm:col-span-4 text-[#858594] truncate">
                        {line.key}
                      </dt>
                      <dd className="sm:col-span-8 text-[#e6e6ea] tabular-nums break-words">
                        {line.pass ? (
                          <span className="inline-flex flex-wrap items-center gap-2">
                            <span>{line.value}</span>
                            <span className="text-[#4ade80]">PASS</span>
                          </span>
                        ) : (
                          line.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Terminal Footer */}
              <div className="px-4 py-2.5 border-t border-[#1c1c20] bg-[#0d0d0f] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#858594]">
                <span className="truncate">{activeTab.footerNote}</span>
                {activeTab.id === 'velauma' ? (
                  <button
                    type="button"
                    onClick={onJumpToVelaUma}
                    className="text-[#e6e6ea] hover:text-white underline underline-offset-4 cursor-pointer shrink-0"
                  >
                    Open velaUma view ↓
                  </button>
                ) : (
                  <a
                    href={AUTHOR_PROFILE.githubProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#e6e6ea] hover:text-white hover:underline underline-offset-4 shrink-0"
                  >
                    @michaelangelo23 ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
