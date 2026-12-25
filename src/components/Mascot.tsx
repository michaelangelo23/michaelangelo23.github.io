import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';

const OUTLINE = 'M5 0H11V1H13V2H14V3H15V6H16V9H15V14H14V15H15V16H16V20H15V21H14V22H13V23H9V22H7V23H3V22H2V21H1V20H0V16H1V15H2V14H1V9H0V6H1V3H2V2H3V1H5Z';
const HALO = 'M5 -1H11V0H13V1H14V2H15V3H16V6H17V9H16V14H15V15H16V16H17V20H16V21H15V22H14V23H13V24H9V23H7V24H3V23H2V22H1V21H0V20H-1V16H0V15H1V14H0V9H-1V6H0V3H1V2H2V1H3V0H5Z';

const useMedia = (query: string) => useSyncExternalStore(
  (changed) => {
    const media = matchMedia(query);
    media.addEventListener('change', changed);
    return () => media.removeEventListener('change', changed);
  },
  () => matchMedia(query).matches,
);

// round art pixels to device pixels so Windows 125%/150% stays sharp
const useUnit = (scale: number) => {
  const ratio = useSyncExternalStore(
    (changed) => { addEventListener('resize', changed); return () => removeEventListener('resize', changed); },
    () => devicePixelRatio,
  );
  return Math.max(1, Math.round(scale * ratio)) / ratio;
};

const flash = (el: Element, frame: string, ms: number) => {
  el.toggleAttribute(frame, true);
  return setTimeout(() => el.toggleAttribute(frame, false), ms);
};

const loop = (tick: () => void, min: number, max: number) => {
  let id: ReturnType<typeof setTimeout>;
  const next = () => { id = setTimeout(() => { tick(); next(); }, min + Math.random() * (max - min)); };
  next();
  return () => clearTimeout(id);
};

const readSleep = () => { try { return localStorage.getItem('mascot') === 'asleep'; } catch { return false; } };

type Props = { scale?: 2 | 3 | 4 | 6; breathe?: boolean; nodOnOpen?: boolean; className?: string };

export function Mascot({ scale = 3, breathe = false, nodOnOpen = false, className = '' }: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  const [asleep, setAsleep] = useState(readSleep);
  const still = useMedia('(prefers-reduced-motion: reduce)');
  const unit = useUnit(scale);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const awake = !asleep && !still;

  const nod = (el: Element) => {
    timersRef.current.push(flash(el, 'data-dip', 140));
    timersRef.current.push(setTimeout(() => {
      timersRef.current.push(flash(el, 'data-dip', 140));
    }, 280));
  };

  useEffect(() => {
    if (!awake) return;
    const el = ref.current!;
    const stop = [loop(() => { timersRef.current.push(flash(el, 'data-shut', 140)); }, 3600, 6400)];
    if (breathe) stop.push(loop(() => { timersRef.current.push(flash(el, 'data-dip', 1400)); }, 2800, 2800));
    const hello = nodOnOpen ? setTimeout(() => nod(el), 500) : undefined;
    return () => {
      stop.forEach((end) => end());
      if (hello) clearTimeout(hello);
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current = [];
    };
  }, [awake, breathe, nodOnOpen]);

  const toggle = () => {
    setAsleep(!asleep);
    try { localStorage.setItem('mascot', asleep ? 'awake' : 'asleep'); } catch { /* private window */ }
  };

  return (
    <button
      ref={ref} type="button" className={`mascot ${className}`} style={{ '--unit': unit } as CSSProperties}
      aria-label="Pause the mascot" aria-pressed={asleep} title={asleep ? 'Asleep. Click to wake.' : 'Click to let it sleep.'}
      onClick={toggle} onPointerEnter={(e) => { if (awake && e.pointerType === 'mouse') nod(e.currentTarget); }}
    >
      <svg viewBox="-1 -1 18 25" width={18 * unit} height={25 * unit} preserveAspectRatio="none" shapeRendering="crispEdges" aria-hidden="true">
        <g className="head">
          <svg x="-1" y="-1" width="18" height="15" viewBox="-1 -1 18 15"><path className="halo" fillRule="evenodd" d={HALO + OUTLINE} /><path fill="#0f1520" d={OUTLINE} /></svg>
        </g>
        <svg x="-1" y="13" width="18" height="11" viewBox="-1 13 18 11"><path className="halo" fillRule="evenodd" d={HALO + OUTLINE} /><path fill="#0f1520" d={OUTLINE} /></svg>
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
        <g className="head">
          <path fill="#ebb88f" d="M2 9H14V12H12V14H5V13H4V12H2Z" />
          <path fill="#c98a60" d="M2 9H14V10H3V12H2Z" />
          <path fill="#e88a86" d="M3 11H4V12H3ZM13 11H14V12H13Z" />
          <path fill="#bd625f" d="M8 12H10V13H8Z" />
          <path className="eyes" fill="#0f1520" d="M5 10H7V12H6V11H5ZM9 10H11V12H10V11H9Z" />
          <path className="shut" fill="#0f1520" d="M5 11H7V12H5ZM9 11H11V12H9Z" />
          <path fill="#7d818e" d="M5 1H11V2H13V3H14V6H15V9H1V6H2V3H3V2H5Z" />
          <path fill="#a3a7b2" d="M6 1H7V5H6ZM8 1H9V5H8ZM10 1H11V5H10ZM4 2H5V5H4ZM12 2H13V5H12ZM2 3H3V5H2ZM1 6H13V9H12V7H11V9H10V7H9V9H8V7H7V9H6V7H5V9H4V7H3V9H2V7H1Z" />
          <path fill="#535662" d="M13 3H14V6H2V5H13ZM14 7H15V9H14Z" />
        </g>
      </svg>
    </button>
  );
}
