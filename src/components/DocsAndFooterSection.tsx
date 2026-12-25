import { ArrowUp } from 'lucide-react';
import {
  AUTHOR_PROFILE,
  DOC_DIRECTORY_COLUMNS,
  type DocDirectoryColumn,
} from '../data/portfolioData';
import { BrandMark } from './BrandMark';

interface DocsAndFooterSectionProps {
  onNavigateAction: (
    action: DocDirectoryColumn['links'][number]['action']
  ) => void;
  onOpenSearch: () => void;
}

export function DocsAndFooterSection({
  onNavigateAction,
  onOpenSearch,
}: DocsAndFooterSectionProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* 4-Column Index Directory */}
      <section
        id="docs"
        className="relative z-10 border-t border-[#1c1c20] bg-[#0a0a0a]/95"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="text-[28px] leading-[34px] font-semibold tracking-[-0.02em] text-[#f4f4f6]">
              Index &amp; Specs
            </h2>

            <button
              type="button"
              onClick={onOpenSearch}
              className="self-start sm:self-auto px-3.5 py-2 rounded-[6px] border border-[#6b6b75] bg-[#111113] font-mono text-[12px] text-[#e6e6ea] hover:text-white hover:bg-[#16161a] transition-colors cursor-pointer whitespace-nowrap"
            >
              Filter via Command Palette (Ctrl+K)
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {DOC_DIRECTORY_COLUMNS.map((col) => (
              <div key={col.heading} className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-[15px] font-semibold text-[#f4f4f6]">
                    {col.heading}
                  </h3>
                  <p className="text-[13px] text-[#858594] leading-relaxed">
                    {col.description}
                  </p>
                </div>

                <ul className="border-t border-[#1c1c20] pt-3 space-y-2.5">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => onNavigateAction(item.action)}
                        className="group w-full text-left py-1 flex flex-col gap-0.5 transition-colors cursor-pointer"
                      >
                        <span className="text-[14px] font-medium text-[#e6e6ea] group-hover:text-white group-hover:underline underline-offset-4 transition-colors">
                          {item.label}
                        </span>
                        <span className="font-mono text-[12px] text-[#858594]">
                          {item.meta}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clean, Restrained Architectural Footer */}
      <footer className="relative z-10 border-t border-[#1c1c20] bg-[#0a0a0a]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[13px] text-[#858594]">
            <span className="inline-flex items-center gap-2 text-[#f4f4f6] font-medium">
              <BrandMark className="w-4 h-4 shrink-0" />
              <span>© 2026 {AUTHOR_PROFILE.name}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{AUTHOR_PROFILE.degree}</span>
            <span aria-hidden="true">·</span>
            <span>{AUTHOR_PROFILE.community}</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={AUTHOR_PROFILE.githubProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[12px] text-[#e6e6ea] hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              github.com/michaelangelo23 ↗
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="px-3 py-1.5 rounded-[6px] border border-[#6b6b75] bg-[#111113] font-mono text-[12px] text-[#e6e6ea] hover:text-white hover:bg-[#16161a] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
              aria-label="Back to top of page"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to top</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
