import type { ReactNode } from 'react';

export type EditorialTone = 'emerald' | 'amber' | 'violet';

interface ColorPanelProps {
  tone: EditorialTone;
  children: ReactNode;
  className?: string;
}

const TONE_CLASS: Record<EditorialTone, string> = {
  emerald: 'color-panel-emerald',
  amber: 'color-panel-amber',
  violet: 'color-panel-violet',
};

/**
 * Mistral-style solid editorial color-block panel:
 * - Flat fill (amber: 135deg linear-gradient --panel-amber -> --panel-orange)
 * - Zero border-radius, 32px desktop / 20px mobile padding
 * - 1px inner hairline rgba(0, 0, 0, .18)
 * - Subtle 12-column hairline grid at 8% opacity
 */
export function ColorPanel({ tone, children, className = '' }: ColorPanelProps) {
  return (
    <div
      data-panel-tone={tone}
      className={`color-panel ${TONE_CLASS[tone]} relative rounded-none p-[20px] sm:p-[32px] ${className}`}
    >
      {/* Subtle 12-column hairline grid at 8% opacity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-12"
      >
        {Array.from({ length: 12 }).map((_, idx) => (
          <div
            key={idx}
            className={`h-full ${
              idx < 11 ? 'border-r border-current opacity-[0.08]' : ''
            }`}
          />
        ))}
      </div>

      {/* 1px inner hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 border border-black/[0.18]"
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
}

interface TerminalCardProps {
  filename: string;
  headerRight?: ReactNode;
  offset?: boolean;
  children: ReactNode;
  className?: string;
}

/**
 * Dark terminal/code card intended to sit inside <ColorPanel>.
 * bg: --viz-surface, 1px rgba(255,255,255,.10), 6px radius,
 * title bar with mono filename (--viz-ink-2) and three 8px #3a3a3a dots,
 * offset 16px down and right by default.
 */
export function TerminalCard({
  filename,
  headerRight,
  offset = true,
  children,
  className = '',
}: TerminalCardProps) {
  return (
    <div
      className={`rounded-[6px] border border-white/10 bg-[var(--viz-surface)] text-[var(--viz-ink)] ${
        offset ? 'translate-x-4 translate-y-4 mb-4' : ''
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-white/10">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2 h-2 rounded-full bg-[#3a3a3a] block" />
            <span className="w-2 h-2 rounded-full bg-[#3a3a3a] block" />
            <span className="w-2 h-2 rounded-full bg-[#3a3a3a] block" />
          </div>
          <span className="font-mono text-[12px] text-[var(--viz-ink-2)] truncate">
            {filename}
          </span>
        </div>
        {headerRight && <div className="shrink-0">{headerRight}</div>}
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}
