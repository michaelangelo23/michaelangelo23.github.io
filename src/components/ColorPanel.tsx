import type { ReactNode } from 'react';

export type EditorialTone = 'emerald' | 'amber' | 'violet';

export function ColorPanel({ tone, children, overlay, className = '' }: {
  tone: EditorialTone;
  children: ReactNode;
  overlay?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`color-panel color-panel-${tone} ${className}`}>
      <div className="color-panel-grid" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => <span key={i} />)}
      </div>
      <div className="color-panel-frame" aria-hidden="true" />
      {overlay}
      <div className="color-panel-body">{children}</div>
    </div>
  );
}

export function TerminalCard({ filename, headerRight, children, className = '' }: {
  filename: string;
  headerRight?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`terminal ${className}`}>
      <div className="terminal-bar">
        <div className="terminal-left">
          <div className="terminal-dots" aria-hidden="true"><i /><i /><i /></div>
          <span className="mono muted">{filename}</span>
        </div>
        {headerRight}
      </div>
      {children}
    </div>
  );
}
