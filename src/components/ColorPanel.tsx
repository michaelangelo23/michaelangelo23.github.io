import type { ReactNode } from 'react';

export type EditorialTone = 'emerald' | 'amber' | 'violet';

export function ColorPanel({ tone, children, overlay, grid = false, className = '' }: {
  tone: EditorialTone;
  children: ReactNode;
  overlay?: ReactNode;
  grid?: boolean;
  className?: string;
}) {
  return (
    <div className={`color-panel color-panel-${tone} ${className}`}>
      {grid && (
        <div className="color-panel-grid" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => <span key={i} />)}
        </div>
      )}
      {overlay}
      <div className="color-panel-body">{children}</div>
    </div>
  );
}

export function TerminalCard({ headerRight, children, className = '' }: {
  headerRight?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`terminal ${className}`}>
      <div className="terminal-bar">
        {headerRight}
      </div>
      {children}
    </div>
  );
}