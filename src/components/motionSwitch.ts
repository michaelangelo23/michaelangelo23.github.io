import { useSyncExternalStore } from 'react';
import { cancelSlides } from './slide';

/* single motion switch on <html data-motion>; index.html sets it before paint */
const root = document.documentElement;

export const isAsleep = () =>
  root.dataset.motion === 'off' ||
  (root.dataset.motion !== 'on' && matchMedia('(prefers-reduced-motion: reduce)').matches);

if (typeof matchMedia === 'function') {
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => {
    if (isAsleep()) cancelSlides();
  });
}

export const setAsleep = (sleep: boolean) => {
  try {
    if (sleep) {
      root.dataset.motion = 'off';
      cancelSlides();
      localStorage.setItem('mascot', 'asleep');
    } else if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.dataset.motion = 'on';
      localStorage.setItem('mascot', 'override');
    } else {
      delete root.dataset.motion;
      localStorage.removeItem('mascot');
    }
  } catch { /* private window */ }
};

export const useAsleep = () => useSyncExternalStore((changed) => {
  const watch = new MutationObserver(changed);
  watch.observe(root, { attributeFilter: ['data-motion'] });
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  media.addEventListener('change', changed);
  return () => {
    watch.disconnect();
    media.removeEventListener('change', changed);
  };
}, isAsleep);
