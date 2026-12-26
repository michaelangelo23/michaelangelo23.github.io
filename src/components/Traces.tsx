import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { signal, type Point, type Route } from './signal';

const vars = (values: Record<`--${string}`, string>, rest: CSSProperties = {}) => ({ ...rest, ...values }) as CSSProperties;

type Props = {
  /** Called with the real width of the box, on load and whenever it changes. Define it outside your component. */
  routes: (width: number, box: HTMLElement) => Route[];
  /** Which end has the pad. */
  pad: 'start' | 'end';
  /** Seconds before the first signal. The rest follow a quarter of a second apart. */
  delay?: number;
  /** One counter for each route. Add 1 to send another signal down that route. */
  sent?: readonly number[];
  /** The route that is drawn brighter, because its project is selected. */
  on?: number;
  className?: string;
};

export function Traces({ routes, pad, delay = 0.2, sent, on, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState<Route[]>([]);

  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;
    let width = 0;
    const draw = () => { if (box.offsetWidth !== width) { width = box.offsetWidth; setDrawn(routes(width, box)); } };
    draw();
    const watch = new ResizeObserver(draw);
    watch.observe(box);
    return () => watch.disconnect();
  }, [routes]);

  const spot = (points: readonly Point[]) => points[pad === 'start' ? 0 : points.length - 1];

  return (
    <div ref={ref} className={`traces ${className}`} aria-hidden="true">
      <svg>
        {drawn.map(({ points, color }, i) => (
          <g key={i} data-on={on === i || undefined} style={color ? vars({ '--signal': color }) : undefined}>
            <path d={`M${points.map((p) => p.join(' ')).join('L')}`} />
            <circle cx={spot(points)[0]} cy={spot(points)[1]} r="4" />
          </g>
        ))}
      </svg>
      {drawn.map(({ points, color }, i) => {
        const s = color && signal(points);
        if (!s) return null;
        const again = sent?.[i] ?? 0;
        // A new key mounts the dot again, and that is what starts its animation again.
        return (
          <span key={`${i}:${again}`} className="dot" style={vars({ '--signal': color, '--run': s.run, '--wait': again ? '0s' : `${(delay + i * 0.25).toFixed(2)}s`, '--dx': `${s.x.far}px`, '--ease': s.x.ease }, { left: points[0][0], top: points[0][1] })}>
            <i style={vars({ '--dy': `${s.y.far}px`, '--ease': s.y.ease })}><b /></i>
          </span>
        );
      })}
    </div>
  );
}
