import { useSyncExternalStore } from 'react';
import { cancelSlides } from './slide';

/* One switch for the whole site, kept on <html data-motion>. motion.css reads it, so nothing else has to.
   index.html checks saved 'asleep' -> 'off' and explicit 'override' -> 'on' before paint. */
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
