import { useLayoutEffect, type RefObject } from 'react';

const ACTIVE = '[aria-selected="true"], [aria-current]:not([aria-current="false"]), [aria-pressed="true"]';

/**
 * Keeps the orange bar of a .slider under its active item, however that item changed:
 * a click, an arrow key, the address or the back button. It also follows a new width and a font that arrives late.
 */
export function useSlider(ref: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;
    const place = () => {
      const item = box.querySelector<HTMLElement>(ACTIVE);
      const wasEmpty = box.hasAttribute('data-empty');
      if (item) {
        const x = item.offsetLeft;
        const y = item.offsetTop + item.offsetHeight;
        const w = item.offsetWidth;
        box.style.setProperty('--x', `${x}px`);
        box.style.setProperty('--y', `${y}px`);
        box.style.setProperty('--w', `${w}`);
        if (wasEmpty) void box.offsetWidth; // settle first, so a new bar fades in where it belongs
      }
      box.toggleAttribute('data-empty', !item);
    };
    place();
    const size = new ResizeObserver(place);
    [box, ...box.children].forEach((el) => size.observe(el));
    const state = new MutationObserver(place);
    state.observe(box, { subtree: true, attributeFilter: ['aria-selected', 'aria-current', 'aria-pressed'] });
    return () => { size.disconnect(); state.disconnect(); };
  }, [ref]);
}
