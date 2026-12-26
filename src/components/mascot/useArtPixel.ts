import { useEffect, type RefObject } from 'react';

/** Rounds one art pixel to whole physical screen pixels, including 125% and 150% Windows scaling. */
export function useArtPixel(ref: RefObject<HTMLElement | SVGElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      const base = Number(getComputedStyle(el).getPropertyValue('--base'));
      if (!(base > 0)) return;
      el.style.setProperty('--u', `${Math.max(1, Math.round(base * devicePixelRatio)) / devicePixelRatio}px`);
    };
    fit();
    addEventListener('resize', fit);
    return () => {
      removeEventListener('resize', fit);
    };
  }, [ref]);
}
