import { useState } from 'react';
import { ArrowUpRight, Menu, Search, X } from 'lucide-react';
import { AUTHOR_PROFILE } from '../data/portfolioData';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  onOpenSearch: () => void;
}

const NAV_LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#velauma', label: 'velaUma' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#research', label: 'Research' },
];

export function Navbar({ onOpenSearch }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0a0a0a] border-b border-[#1c1c20]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-6">
        {/* Zone 1: Brand wordmark (monochrome 3x3 grid mark with one #ff6321 cell) */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-[#f4f4f6] hover:text-white transition-colors whitespace-nowrap shrink-0"
          aria-label="Mickel Angelo Castroverde home"
        >
          <BrandMark className="w-5 h-5 shrink-0" />
          <span className="font-semibold tracking-tight text-[15px]">
            {AUTHOR_PROFILE.brandName}
          </span>
        </a>

        {/* Zone 2: Clean underlined navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm text-[#c8c8d0]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#f4f4f6] transition-colors after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-[#ff6321] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Interactive Search & GitHub profile link */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="h-9 px-3 rounded-[6px] border border-[#6b6b75] bg-[#111113] inline-flex items-center gap-2 text-xs text-[#e6e6ea] hover:bg-[#16161a] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Open command palette search (press slash or Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-[#858594]" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="font-mono text-[11px] text-[#858594] px-1 leading-none">
              /
            </kbd>
          </button>

          <a
            href={AUTHOR_PROFILE.githubProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="h-9 px-3 rounded-[6px] border border-[#6b6b75] bg-[#0a0a0a] inline-flex items-center gap-1.5 text-xs font-medium text-[#e6e6ea] hover:bg-[#111113] hover:text-white transition-colors whitespace-nowrap shrink-0"
            aria-label="View Mickel Angelo on GitHub (@michaelangelo23)"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden h-9 w-9 rounded-[6px] border border-[#6b6b75] bg-[#111113] inline-flex items-center justify-center text-[#e6e6ea] hover:text-white hover:bg-[#16161a] transition-colors cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile disclosure menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#1c1c20] bg-[#0a0a0a] px-4 py-3"
        >
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm text-[#e6e6ea] hover:text-white hover:bg-[#111113] rounded-[6px] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
