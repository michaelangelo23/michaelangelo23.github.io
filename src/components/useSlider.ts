import { useLayoutEffect, useRef } from 'react';

export function useSlider<T extends HTMLElement>(active: string) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;
    const place = () => {
      const item = box.querySelector<HTMLElement>('[aria-current="page"], [aria-selected="true"], [aria-pressed="true"]');
      if (!item) { box.toggleAttribute('data-empty', true); return; }
      const style = getComputedStyle(item);
      const padL = parseFloat(style.paddingLeft) || 0;
      const padR = parseFloat(style.paddingRight) || 0;
      box.style.setProperty('--x', `${item.offsetLeft + padL}px`);
      box.style.setProperty('--y', `${item.offsetTop + item.offsetHeight - box.clientHeight}px`);
      box.style.setProperty('--w', String(Math.max(0, item.offsetWidth - padL - padR)));
      void box.offsetWidth;
      box.toggleAttribute('data-empty', false);
    };

    place();
    const watch = new ResizeObserver(place);
    [box, ...box.children].forEach((el) => watch.observe(el));
    return () => watch.disconnect();
  }, [active]);

  return ref;
}
