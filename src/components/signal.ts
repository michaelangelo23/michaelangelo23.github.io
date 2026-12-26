/* signal.ts: turns one route into the values that motion.css reads.
   A route is the list of a trace's corners in px. Speed is the same on every trace. */
export type Point = readonly [x: number, y: number];
export type Route = { points: readonly Point[]; color?: string }; // no color, no signal

const SPEED = 520; // px per second

export function signal(points: readonly Point[]) {
  const at = [0];
  for (let i = 1; i < points.length; i++) {
    at.push(at[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  }
  const length = at[at.length - 1];
  if (!(length > 0)) return null;

  // One axis: the farthest it gets from the start, and an easing that visits every corner on time.
  const axis = (n: 0 | 1) => {
    const moved = points.map((p) => p[n] - points[0][n]);
    const far = moved.reduce((a, b) => (Math.abs(b) > Math.abs(a) ? b : a), 0);
    const stops = moved.map((d, i) => `${far ? Number((d / far).toFixed(4)) : 0} ${((at[i] / length) * 100).toFixed(2)}%`);
    return { far, ease: `linear(${stops.join(', ')})` };
  };

  return { x: axis(0), y: axis(1), run: `${Math.round((length / SPEED) * 1000)}ms` };
}
