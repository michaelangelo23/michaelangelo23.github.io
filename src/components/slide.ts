import { flushSync } from 'react-dom';

/* slide.ts: opens, closes or resizes something without animating height.
   The layout changes once. Then everything that moved is put back where it was and slides to its new place,
   with translate only, so it runs on the compositor. */

const root = document.documentElement;

/** A time token in milliseconds. Build tools may rewrite 200ms as .2s, so both are read. */
const time = (name: string) => {
  const value = getComputedStyle(root).getPropertyValue(name).trim();
  return parseFloat(value) * (value.endsWith('ms') ? 1 : 1000) || 0;
};

let running: Animation[] = [];

export function cancelSlides() {
  const active = running;
  running = [];
  active.forEach((animation) => animation.cancel());
}

/** For <summary onClick={slideDetails}> so native disclosures animate via FLIP translate instead of height. */
export function slideDetails(e: { preventDefault(): void; currentTarget: HTMLElement }) {
  e.preventDefault();
  const details = e.currentTarget.parentElement as HTMLDetailsElement;
  slide(details, () => { details.open = !details.open; });
}

/**
 * @param from    the element that opens or closes, for example the row
 * @param change  sets the state, for example () => setOpen(id)
 */
export function slide(from: HTMLElement, change: () => void) {
  const duration = time('--t-move'); // 0 when the visitor asked for less motion or the mascot sleeps
  if (!duration) { cancelSlides(); flushSync(change); return; }

  // The element itself, and its neighbours at every level up to the page.
  const blocks: HTMLElement[] = [from];
  for (let el: HTMLElement = from; el.parentElement && el !== document.body; el = el.parentElement) {
    for (const other of el.parentElement.children) if (other !== el) blocks.push(other as HTMLElement);
  }

  const before = blocks.map((el) => el.getBoundingClientRect().top); // includes a slide that is still running
  cancelSlides();
  flushSync(change);

  const easing = getComputedStyle(root).getPropertyValue('--ease-out');
  const moves = blocks.map((el, i) => {
    const { top, height } = el.getBoundingClientRect();
    const seen = Math.min(top, before[i]) < innerHeight && Math.max(top, before[i]) + height > 0;
    return seen && el.isConnected ? before[i] - top : 0;
  });
  running = blocks.flatMap((el, i) => {
    if (Math.abs(moves[i]) < 0.5) return [];
    const animation = el.animate([{ translate: `0 ${moves[i]}px` }, { translate: '0 0' }], { duration, easing });
    const drop = () => { running = running.filter((item) => item !== animation); };
    animation.addEventListener('finish', drop, { once: true });
    animation.addEventListener('cancel', drop, { once: true });
    return [animation];
  });
}
