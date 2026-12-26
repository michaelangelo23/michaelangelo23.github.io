const CELLS = [
  [1, 1, false], [9, 1, false], [17, 1, false],
  [1, 9, false], [9, 9, true], [17, 9, false],
  [1, 17, false], [9, 17, false], [17, 17, false],
] as const;

export function BrandMark({ className = 'brand-mark' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      {CELLS.map(([x, y, active], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width="6"
          height="6"
          fill={active ? '#ff6321' : '#d4d4dc'}
          fillOpacity={active ? 1 : 0.88}
        />
      ))}
    </svg>
  );
}
