import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { SHOWCASE_PROJECTS, type ShowcaseProject } from '../data/portfolioData';
import { getRowAccentTone } from '../utils/portfolio';

interface ShowcaseSectionProps {
  onJumpToVelaUma: () => void;
}

export function ShowcaseSection({ onJumpToVelaUma }: ShowcaseSectionProps) {
  const [expandedId, setExpandedId] = useState<ShowcaseProject['id'] | null>(
    null
  );

  const toggleExpand = (id: ShowcaseProject['id']) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="projects"
      className="relative z-10 border-t border-[#1c1c20] bg-[#0a0a0a]/95"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-10">
        {/* Section Heading: "Projects" + count "7" */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-baseline gap-3">
              <h2 className="text-[28px] leading-[34px] font-semibold tracking-[-0.02em] text-[#f4f4f6]">
                Projects
              </h2>
              <span className="font-mono text-[14px] text-[#858594] tabular-nums">
                {SHOWCASE_PROJECTS.length}
              </span>
            </div>
            <p className="text-[14px] text-[#858594]">
              Verified systems, GPU compute, binary security, custom 8086 PCB,
              embedded reverse engineering, and web builds.
            </p>
          </div>

          <a
            href="https://github.com/michaelangelo23"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[12px] text-[#e6e6ea] hover:text-white hover:underline underline-offset-4 whitespace-nowrap self-start md:self-auto"
          >
            All repositories on GitHub ↗
          </a>
        </div>

        {/* All 7 Verified Projects Index */}
        <div className="border-t border-[#1c1c20]">
          {SHOWCASE_PROJECTS.map((item, idx) => {
            const accent = getRowAccentTone(idx);
            const isExpanded = expandedId === item.id;
            const isFlagship = item.id === 'velauma';

            return (
              <article
                key={item.id}
                id={`project-${item.id}`}
                data-accent={accent}
                className="editorial-row group"
              >
                <span aria-hidden="true" className="editorial-row-tick" />

                <div className="py-5 pl-5 pr-3 grid grid-cols-1 md:grid-cols-12 gap-y-2.5 md:gap-x-5 items-baseline">
                  {/* Title + Stars / Flagship tag */}
                  <div className="md:col-span-3 min-w-0 flex flex-wrap items-baseline gap-2">
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-row-title text-[16px] leading-[24px] font-semibold text-[#e6e6ea] hover:text-white hover:underline underline-offset-4"
                    >
                      {item.name}
                    </a>
                    {item.stars && (
                      <span className="font-mono text-[12px] text-[#e6e6ea] tabular-nums">
                        {item.stars}
                      </span>
                    )}
                    {isFlagship && (
                      <span className="font-mono text-[11px] text-[#ff6321]">
                        FLAGSHIP
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <div className="md:col-span-4 min-w-0">
                    <p className="text-[14px] leading-[22px] text-[#9c9ca8]">
                      {item.tagline}
                    </p>
                  </div>

                  {/* Stack */}
                  <div className="md:col-span-3 min-w-0">
                    <span className="font-mono text-[12px] leading-[20px] text-[#858594] block">
                      {item.stack}
                    </span>
                  </div>

                  {/* Actions: Expand / Flagship jump + Direct GitHub Link */}
                  <div className="md:col-span-2 flex items-center md:justify-end gap-3 font-mono text-[12px] shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleExpand(item.id)}
                      aria-expanded={isExpanded}
                      aria-label={`${isExpanded ? 'Collapse' : 'Expand'} details for ${item.name}`}
                      className="inline-flex items-center gap-1 text-[#858594] hover:text-[#f4f4f6] transition-colors cursor-pointer"
                    >
                      <span>{isExpanded ? 'Hide' : 'Specs'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>

                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${item.name} on GitHub`}
                      className="inline-flex items-center gap-1 text-[#e6e6ea] hover:text-white transition-colors"
                    >
                      <span>Repo</span>
                      <span aria-hidden="true" className="editorial-row-arrow">
                        ↗
                      </span>
                    </a>
                  </div>
                </div>

                {/* Expandable Technical Details Drawer */}
                {isExpanded && (
                  <div className="px-5 pb-5 pt-2 border-t border-[#1c1c20] bg-[#0d0d0f] space-y-4">
                    <p className="text-[14px] leading-[23px] text-[#c8c8d0] max-w-[78ch]">
                      {item.summary}
                    </p>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      <ul className="lg:col-span-8 space-y-2 text-[14px] leading-[22px] text-[#c8c8d0]">
                        {item.architecturePoints.map((pt, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="text-[#858594] select-none shrink-0"
                            >
                              –
                            </span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="lg:col-span-4 space-y-3 border-t lg:border-t-0 lg:border-l border-[#1c1c20] pt-3 lg:pt-0 lg:pl-5">
                        <dl className="space-y-2 font-mono text-[12px]">
                          <div>
                            <dt className="text-[#858594]">Target</dt>
                            <dd className="text-[#e6e6ea] mt-0.5">
                              {item.targetHardware}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[#858594]">Repository</dt>
                            <dd className="mt-0.5">
                              <a
                                href={item.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#e6e6ea] hover:text-white underline underline-offset-4"
                              >
                                {item.repoDisplay} ↗
                              </a>
                            </dd>
                          </div>
                        </dl>

                        {isFlagship && (
                          <button
                            type="button"
                            onClick={onJumpToVelaUma}
                            className="px-3 py-1.5 rounded-[5px] bg-[#ff6321] hover:bg-[#ff814d] text-[#0a0a0a] font-mono text-[12px] font-semibold transition-colors cursor-pointer"
                          >
                            Open velaUma Deep View ↓
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* 28px hover/focus caption strip + 3-segment 2px bottom bar */}
                {!isExpanded && (
                  <div className="editorial-row-caption" aria-hidden="true">
                    <div className="editorial-row-caption-bar px-5 flex items-center justify-between gap-4 font-mono text-[12px] leading-none">
                      <span className="truncate">
                        {item.domain} · {item.targetHardware}
                      </span>
                      <span className="shrink-0 tabular-nums">
                        {item.repoDisplay} · {item.year}
                      </span>
                    </div>
                    <div className="editorial-row-triseg">
                      <span style={{ backgroundColor: 'var(--panel-emerald)' }} />
                      <span style={{ backgroundColor: 'var(--panel-amber)' }} />
                      <span style={{ backgroundColor: 'var(--panel-violet)' }} />
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
