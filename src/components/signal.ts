/* signal.ts: turns one route into the values that motion.css reads.
   A route is the list of a trace's corners in px. Speed is the same on every trace. */
export type Point = readonly [x: number, y: number];
export type Route = { points: readonly Point[]; color?: string }; // no color, no signal

export const CYCLE = 8; // seconds, the same as --cycle
const SPEED = 130; // px per second

const pct = (share: number) => `${(share * 100).toFixed(2)}%`;

export function signal(points: readonly Point[]) {
  const at = [0];
  for (let i = 1; i < points.length; i++) {
    at.push(at[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  }
  const length = at[at.length - 1];
  if (length <= 0) {
    return {
      x: { far: 0, ease: 'linear(0 0%, 0 100%)' },
      y: { far: 0, ease: 'linear(0 0%, 0 100%)' },
      fade: 'linear(0 0%, 0 100%)',
      travel: 0,
    };
  }
  const travel = Math.min(0.86, length / (SPEED * CYCLE)); // the rest of the cycle is a pause

  // One axis: the farthest it gets from the start, and an easing that visits every corner on time.
  const axis = (n: 0 | 1) => {
    const moved = points.map((p) => p[n] - points[0][n]);
    const far = moved.reduce((a, b) => (Math.abs(b) > Math.abs(a) ? b : a), 0);
    const share = (d: number) => (far ? Number((d / far).toFixed(4)) : 0);
    const stops = moved.map((d, i) => `${share(d)} ${pct((at[i] / length) * travel)}`);
    return { far, ease: `linear(${stops.join(', ')}, ${share(moved[moved.length - 1])} 100%)` };
  };

  return { x: axis(0), y: axis(1), fade: `linear(0 0%, 1 1.5%, 1 ${pct(travel - 0.015)}, 0 ${pct(travel)}, 0 100%)`, travel };
}

/** A ring that opens for a tenth of the cycle, starting at the given share of it. */
export const ring = (at: number) => ({
  grow: `linear(0 0%, 0 ${pct(at)}, 1 ${pct(at + 0.1)}, 1 100%)`,
  fade: `linear(0 0%, 0 ${pct(at)}, 1 ${pct(at + 0.005)}, 0 ${pct(at + 0.1)}, 0 100%)`,
});
