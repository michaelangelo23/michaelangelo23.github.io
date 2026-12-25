import { useEffect, useRef } from 'react';

interface Pulse {
  horizontal: boolean;
  track: number;
  pos: number;
  speed: number;
  len: number;
}

const GRID_STEP = 64;
const PULSES: Pulse[] = [
  { horizontal: true, track: 3, pos: 80, speed: 0.55, len: 52 },
  { horizontal: false, track: 6, pos: 140, speed: 0.45, len: 48 },
  { horizontal: true, track: 8, pos: 420, speed: 0.4, len: 60 },
  { horizontal: false, track: 14, pos: 60, speed: 0.5, len: 44 },
  { horizontal: true, track: 13, pos: 260, speed: 0.48, len: 56 },
];

/**
 * Minimal GitHub-Pages-safe dot-matrix + circuit-trace pulse background.
 * Uses a <30-line requestAnimationFrame loop and pauses automatically on prefers-reduced-motion.
 */
export function CircuitTraceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = (animate: boolean) => {
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.055)';
      for (let x = GRID_STEP / 2; x < w; x += GRID_STEP) {
        for (let y = GRID_STEP / 2; y < h; y += GRID_STEP) {
          ctx.fillRect(x, y, 1.25, 1.25);
        }
      }
      ctx.lineWidth = 1;
      for (const p of PULSES) {
        if (animate) p.pos = (p.pos + p.speed) % ((p.horizontal ? w : h) + p.len);
        const offset = p.track * GRID_STEP + GRID_STEP / 2;
        ctx.strokeStyle = 'rgba(255, 99, 33, 0.16)';
        ctx.beginPath();
        if (p.horizontal) {
          ctx.moveTo(p.pos - p.len, offset);
          ctx.lineTo(p.pos, offset);
        } else {
          ctx.moveTo(offset, p.pos - p.len);
          ctx.lineTo(offset, p.pos);
        }
        ctx.stroke();
      }
      if (animate) rafId = window.requestAnimationFrame(() => draw(true));
    };

    const start = () => {
      window.cancelAnimationFrame(rafId);
      draw(!reducedMotion.matches);
    };
    start();
    reducedMotion.addEventListener('change', start);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      reducedMotion.removeEventListener('change', start);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
}
