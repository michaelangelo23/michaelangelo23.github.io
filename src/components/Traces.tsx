import { Fragment, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { CYCLE, ring, signal, type Point, type Route } from './signal';

const vars = (values: Record<`--${string}`, string>, rest: CSSProperties = {}) => ({ ...rest, ...values }) as CSSProperties;

type Props = {
  /** Called with the real width of the box, on load and whenever it changes. Define it outside your component, or every render restarts the signals. */
  routes: (width: number, box: HTMLElement) => Route[];
  /** Which end has the pad and the pulse. */
  pad: 'start' | 'end';
  className?: string;
};

export function Traces({ routes, pad, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState<Route[]>([]);

  useLayoutEffect(() => {
    const box = ref.current!;
    let width = 0;
    const draw = () => { if (box.offsetWidth !== width) { width = box.offsetWidth; setDrawn(routes(width, box)); } };
    draw();
    const watch = new ResizeObserver(draw);
    watch.observe(box);
    return () => watch.disconnect();
  }, [routes]);

  const spot = (points: readonly Point[]) => points[pad === 'start' ? 0 : points.length - 1];
  const live = drawn.filter((route) => route.color);

  return (
    <div ref={ref} className={`traces ${className}`} aria-hidden="true">
      <svg>
        {drawn.map(({ points }, i) => (
          <Fragment key={i}>
            <path d={`M${points.map((p) => p.join(' ')).join('L')}`} />
            <circle cx={spot(points)[0]} cy={spot(points)[1]} r="4" />
          </Fragment>
        ))}
      </svg>
      {live.map(({ points, color }, i) => {
        const s = signal(points);
        const r = ring(pad === 'start' ? 0 : s.travel);
        return (
          <div key={i} style={vars({ '--wait': `${((-CYCLE * i) / live.length).toFixed(2)}s`, '--signal': color! })}>
            <span className="dot" style={vars({ '--dx': `${s.x.far}px`, '--ease': s.x.ease }, { left: points[0][0], top: points[0][1] })}>
              <i style={vars({ '--dy': `${s.y.far}px`, '--ease': s.y.ease })}><b style={vars({ '--ease': s.fade })} /></i>
            </span>
            <span className="pad" style={{ left: spot(points)[0], top: spot(points)[1] }}>
              <i style={vars({ '--ease': r.grow })}><b style={vars({ '--ease': r.fade })} /></i>
            </span>
          </div>
        );
      })}
    </div>
  );
}
