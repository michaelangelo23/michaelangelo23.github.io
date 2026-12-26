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
      if (item) {
        box.style.setProperty('--x', `${item.offsetLeft}px`);
        box.style.setProperty('--y', `${item.offsetTop + item.offsetHeight}px`);
        box.style.setProperty('--w', `${item.offsetWidth}`);
        void box.offsetWidth; // settle first, so a new bar fades in where it belongs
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
