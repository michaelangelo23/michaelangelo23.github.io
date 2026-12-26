import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { signal, type Route } from './signal';

const vars = (values: Record<`--${string}`, string>, rest: CSSProperties = {}) => ({ ...rest, ...values }) as CSSProperties;
const line = ({ points }: Route) => `M${points.map((p) => p.join(' ')).join('L')}`;
const pad = ({ points }: Route) => points[points.length - 1];

type Props = {
  /** Called with the real size of the box, on load and whenever it changes. Define it outside your component. */
  routes: (width: number, box: HTMLElement) => Route[];
  /** One counter for each route. Add 1 to send another signal down that route. */
  sent: readonly number[];
  /** The lit route. */
  on: number;
};

export function Traces({ routes, sent, on }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState<Route[]>([]);

  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;
    let size = '';
    const draw = () => {
      const now = `${box.offsetWidth} ${box.offsetHeight}`;
      if (now !== size) { size = now; setDrawn(routes(box.offsetWidth, box)); }
    };
    draw();
    const watch = new ResizeObserver(draw);
    watch.observe(box);
    return () => watch.disconnect();
  }, [routes]);

  const lit = drawn[on];

  return (
    <div ref={ref} className="traces" aria-hidden="true">
      <svg>
        {drawn.map((route, i) => (
          <g key={i}>
            <path d={line(route)} />
            <circle cx={pad(route)[0]} cy={pad(route)[1]} r="4" />
          </g>
        ))}
        {/* SVG has no z-index: what comes last is on top. The routes share one bus, so the lit one is drawn again, after all of them. */}
        {lit && (
          <g className="lit" style={lit.color ? vars({ '--signal': lit.color }) : undefined}>
            <path d={line(lit)} />
            <circle cx={pad(lit)[0]} cy={pad(lit)[1]} r="4" />
          </g>
        )}
      </svg>
      {drawn.map(({ points, color }, i) => {
        const s = color && signal(points);
        if (!s) return null;
        // A new key mounts the dot again, and that is what starts its animation again.
        return (
          <span key={`${i}:${sent[i]}`} className="dot" style={vars({ '--signal': color, '--run': s.run, '--wait': sent[i] ? '0s' : `${(0.2 + i * 0.25).toFixed(2)}s`, '--dx': `${s.x.far}px`, '--ease': s.x.ease }, { left: points[0][0], top: points[0][1] })}>
            <i style={vars({ '--dy': `${s.y.far}px`, '--ease': s.y.ease })}><b /></i>
          </span>
        );
      })}
    </div>
  );
}
