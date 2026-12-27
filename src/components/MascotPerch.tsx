import { useEffect, useRef, type CSSProperties } from 'react';
import { isAsleep, setAsleep, useAsleep } from './motionSwitch';
import { BOARD, FURNITURE, type LayerPath } from './mascot/furniture';
import { useArtPixel } from './mascot/useArtPixel';

const OUTLINE = 'M5 0H11V1H13V2H14V3H15V6H16V9H15V14H14V15H15V16H16V20H15V21H14V22H13V23H9V22H7V23H3V22H2V21H1V20H0V16H1V15H2V14H1V9H0V6H1V3H2V2H3V1H5Z';

// one cell is 16 art px (mascot width); order sets drop sequence, y sets hat top
type Band = { color: string; top: number; columns: number[]; order: number[] };
const SCENES: Record<'panel' | 'canvas', { height: number; y: number; bands: Band[] }> = {
  // hero: he stands on a laptop board; its parts drop in the order they would be fitted
  panel: { height: 55, y: 0, bands: [] },
  // yellow wall behind mascot on #0a0a0a since outline contrast is 1.08:1
  canvas: { height: 48, y: 9, bands: [
    { color: '#fa500f', top: 32, columns: [0, 1, 2, 3, 4, 5], order: [0, 2, 1, 4, 3, 5] },
    { color: '#ffaf00', top: 16, columns: [2, 3], order: [7, 8] },
    { color: '#ff7000', top: 16, columns: [1, 4], order: [6, 9] },
    { color: '#ffaf00', top: 0, columns: [2, 3], order: [10, 11] },
  ] },
};

let landed = false;

const EYES_RIGHT = 'M5 10H7V12H6V11H5ZM9 10H11V12H10V11H9Z';
const EYES_LEFT = 'M5 10H7V11H6V12H5ZM9 10H11V11H10V12H9Z';

function Layer({ of }: { of: readonly LayerPath[] }) {
  return (
    <>
      {of.map(([fill, d], i) => <path key={i} fill={fill} d={d} />)}
    </>
  );
}

function Head({ look = 'right' }: { look?: 'left' | 'right' }) {
  return (
    <>
      <g className="bob"><svg x="-1" y="-1" width="18" height="15" viewBox="-1 -1 18 15"><path fill="#0f1520" d={OUTLINE} /></svg></g>
      <g className="bob">
        <path fill="#ebb88f" d="M2 9H14V12H12V14H5V13H4V12H2Z" />
        <path fill="#c98a60" d="M2 9H14V10H3V12H2Z" />
        <path fill="#e88a86" d="M3 11H4V12H3ZM13 11H14V12H13Z" />
        <path fill="#bd625f" d="M8 12H10V13H8Z" />
        <path className="eyes" fill="#0f1520" d={look === 'left' ? EYES_LEFT : EYES_RIGHT} />
        <path className="shut" fill="#0f1520" d="M5 11H7V12H5ZM9 11H11V12H9Z" />
        <path fill="#7d818e" d="M5 1H11V2H13V3H14V6H15V9H1V6H2V3H3V2H5Z" />
        <path fill="#a3a7b2" d="M6 1H7V5H6ZM8 1H9V5H8ZM10 1H11V5H10ZM4 2H5V5H4ZM12 2H13V5H12ZM2 3H3V5H2ZM1 6H13V9H12V7H11V9H10V7H9V9H8V7H7V9H6V7H5V9H4V7H3V9H2V7H1Z" />
        <path fill="#535662" d="M13 3H14V6H2V5H13ZM14 7H15V9H14Z" />
      </g>
    </>
  );
}

type SceneName = keyof typeof SCENES | keyof typeof FURNITURE;

// shared grid for blocks, furniture, and mascot with one global motion toggle
export function MascotPerch({ on = 'panel' }: { on?: SceneName }) {
  const ref = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const asleep = useAsleep();
  const calm = () => isAsleep();
  useArtPixel(ref);

  // brief attribute toggle for one-shot blink/dip frames
  const flash = (frame: string, ms: number) => {
    const stage = ref.current;
    if (!stage) return;
    stage.toggleAttribute(frame, true);
    const t = setTimeout(() => {
      stage.toggleAttribute(frame, false);
      timers.current = timers.current.filter((id) => id !== t);
    }, ms);
    timers.current.push(t);
  };
  const nod = () => {
    flash('data-dip', 140);
    const t = setTimeout(() => {
      flash('data-dip', 140);
      timers.current = timers.current.filter((id) => id !== t);
    }, 280);
    timers.current.push(t);
  };

  useEffect(() => {
    const stage = ref.current!;
    if (asleep) {
      landed = true; // waking him must not replay the drop
      timers.current.forEach(clearTimeout);
      timers.current = [];
      stage.removeAttribute('data-shut');
      stage.removeAttribute('data-dip');
      return;
    }
    let id: ReturnType<typeof setTimeout>;
    const blink = () => { id = setTimeout(() => { if (!calm() && !document.hidden) flash('data-shut', 140); blink(); }, 3600 + Math.random() * 2800); };
    blink();
    return () => {
      clearTimeout(id);
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, [asleep]);

  if (on === 'desk' || on === 'armchair' || on === 'box') {
    const prop = FURNITURE[on];
    return (
      <div
        ref={ref}
        className="stage"
        data-on={on}
        style={{ '--cols': prop.width, '--rows': prop.height, '--hx': prop.x, '--hat': 0 } as CSSProperties}
      >
        <svg viewBox={`0 0 ${prop.width} ${prop.height}`} shapeRendering="crispEdges" aria-hidden="true">
          {prop.back.length > 0 && (
            <g transform={prop.scale === 1 ? undefined : `scale(${1 / prop.scale})`}><Layer of={prop.back} /></g>
          )}
          <g transform={`translate(${prop.x} 0)`}><Head look={prop.look} /></g>
          <g transform={prop.scale === 1 ? undefined : `scale(${1 / prop.scale})`}><Layer of={prop.front} /></g>
        </svg>
        <button
          type="button" className="nap" aria-pressed={asleep}
          aria-label="Pause all motion"
          title={asleep ? 'Click to wake him and turn animations on.' : 'Click and he sleeps. Everything on the page stops moving.'}
          onClick={() => setAsleep(!asleep)} onPointerEnter={(e) => { if (e.pointerType === 'mouse' && !calm()) nod(); }}
        />
      </div>
    );
  }

  const { height, y, bands } = SCENES[on];
  return (
    <div ref={ref} className="stage" data-on={on} data-landed={landed || undefined} style={{ '--cols': 96, '--rows': height, '--hx': 40, '--hat': y } as CSSProperties}>
      <svg viewBox={`0 0 96 ${height}`} preserveAspectRatio="none" shapeRendering="crispEdges" aria-hidden="true">
        {on === 'panel' && BOARD.map(({ order, paths }) => <g key={order} className="fall" style={{ '--i': order } as CSSProperties}><Layer of={paths} /></g>)}
        {bands.map(({ color, top, columns, order }) => columns.map((column, n) => (
          <path key={`${column}-${top}`} className="fall" style={{ '--i': order[n] } as CSSProperties} fill={color} d={`M${column * 16} ${top}h16v16h-16z`} />
        )))}
        {/* OUTLINE is one path in mascot.svg. Two nested views cut it at row 13, so the head can move alone. */}
        <g className="fall" style={{ '--i': 4 } as CSSProperties} onAnimationEnd={() => { landed = true; if (!calm()) flash('data-dip', 140); }}><g transform={`translate(40 ${y})`}>
            <g className="bob"><svg x="-1" y="-1" width="18" height="15" viewBox="-1 -1 18 15"><path fill="#0f1520" d={OUTLINE} /></svg></g>
            <svg x="-1" y="13" width="18" height="11" viewBox="-1 13 18 11"><path fill="#0f1520" d={OUTLINE} /></svg>
            <path fill="#535662" d="M4 20H7V21H4ZM9 20H12V21H9Z" />
            <path fill="#fbf8f1" d="M3 21H7V22H3ZM9 21H13V22H9Z" />
            <path fill="#2a3a72" d="M2 12H4V13H5V14H12V12H14V14H13V15H12V16H11V20H5V16H4V15H3V14H2Z" />
            <path fill="#1a2347" d="M13 13H14V14H13ZM5 19H11V20H5Z" />
            <path fill="#3f5598" d="M2 12H3V14H2Z" />
            <path fill="#fbf8f1" d="M6 14H10V15H9V16H7V15H6Z" />
            <path fill="#d9ccb2" d="M6 16H7V19H6ZM9 16H10V18H9Z" />
            <path fill="#3a3843" d="M2 15H4V16H5V20H4V18H3V19H1V16H2ZM12 15H14V16H15V19H13V18H12V20H11V16H12Z" />
            <path fill="#77788c" d="M3 15H4V16H3ZM12 15H13V16H12ZM2 16H3V18H2ZM11 16H12V19H11Z" />
            <path fill="#a3a7b2" d="M4 16H5V19H4Z" />
            <path fill="#ebb88f" d="M1 19H3V20H1ZM13 19H15V20H13Z" />
            <g className="bob">
              <path fill="#ebb88f" d="M2 9H14V12H12V14H5V13H4V12H2Z" />
              <path fill="#c98a60" d="M2 9H14V10H3V12H2Z" />
              <path fill="#e88a86" d="M3 11H4V12H3ZM13 11H14V12H13Z" />
              <path fill="#bd625f" d="M8 12H10V13H8Z" />
              <g className="eyes" fill="#0f1520"><path className="look-left" d={EYES_LEFT} /><path className="look-right" d={EYES_RIGHT} /></g>
              <path className="shut" fill="#0f1520" d="M5 11H7V12H5ZM9 11H11V12H9Z" />
              <path fill="#7d818e" d="M5 1H11V2H13V3H14V6H15V9H1V6H2V3H3V2H5Z" />
              <path fill="#a3a7b2" d="M6 1H7V5H6ZM8 1H9V5H8ZM10 1H11V5H10ZM4 2H5V5H4ZM12 2H13V5H12ZM2 3H3V5H2ZM1 6H13V9H12V7H11V9H10V7H9V9H8V7H7V9H6V7H5V9H4V7H3V9H2V7H1Z" />
              <path fill="#535662" d="M13 3H14V6H2V5H13ZM14 7H15V9H14Z" />
            </g>
        </g></g>
      </svg>
      <button
        type="button" className="nap" aria-pressed={asleep}
        aria-label="Pause all motion"
        title={asleep ? 'Click to wake him and turn animations on.' : 'Click and he sleeps. Everything on the page stops moving.'}
        onClick={() => setAsleep(!asleep)} onPointerEnter={(e) => { if (e.pointerType === 'mouse' && !calm()) nod(); }}
      />
    </div>
  );
}
