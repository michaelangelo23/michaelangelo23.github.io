import { flushSync } from 'react-dom';

/* animates open/close via translate instead of height on the compositor */

const root = document.documentElement;

// minifiers can rewrite 200ms as .2s, so handle both units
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

// flip-animate native <details> disclosures instead of height
export function slideDetails(e: { preventDefault(): void; currentTarget: HTMLElement }) {
  e.preventDefault();
  const details = e.currentTarget.parentElement as HTMLDetailsElement;
  slide(details, () => { details.open = !details.open; });
}

// flip-slide `from` and its siblings after running `change`
export function slide(from: HTMLElement, change: () => void) {
  const duration = time('--t-move'); // 0 under reduced motion or sleeping mascot
  if (!duration) { cancelSlides(); flushSync(change); return; }

  // collect target and siblings up to body
  const blocks: HTMLElement[] = [from];
  for (let el: HTMLElement = from; el.parentElement && el !== document.body; el = el.parentElement) {
    for (const other of el.parentElement.children) if (other !== el) blocks.push(other as HTMLElement);
  }

  const before = blocks.map((el) => el.getBoundingClientRect().top); // captures mid-slide offset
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
