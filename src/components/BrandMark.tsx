interface BrandMarkProps {
  className?: string;
}

/**
 * Monochrome 3x3 page-grid brand mark with one burnt-orange cell ("the local page").
 */
export function BrandMark({ className = 'w-5 h-5' }: BrandMarkProps) {
  const cells = [
    { x: 1, y: 1, active: false },
    { x: 9, y: 1, active: false },
    { x: 17, y: 1, active: false },
    { x: 1, y: 9, active: false },
    { x: 9, y: 9, active: true },
    { x: 17, y: 9, active: false },
    { x: 1, y: 17, active: false },
    { x: 9, y: 17, active: false },
    { x: 17, y: 17, active: false },
  ];

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {cells.map((cell, idx) => (
        <rect
          key={idx}
          x={cell.x}
          y={cell.y}
          width="6"
          height="6"
          fill={cell.active ? '#ff6321' : '#d4d4dc'}
          fillOpacity={cell.active ? 1 : 0.85}
        />
      ))}
    </svg>
  );
}
