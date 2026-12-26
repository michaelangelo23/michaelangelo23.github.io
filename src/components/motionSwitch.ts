import { useSyncExternalStore } from 'react';

/* One switch for the whole site, kept on <html data-motion>. motion.css reads it, so nothing else has to.
   Put this in the head of index.html, so a sleeping mascot never flashes awake:
   <script>try { if (localStorage.getItem('mascot') === 'asleep') document.documentElement.dataset.motion = 'off'; } catch {}</script> */
const root = document.documentElement;

export const isAsleep = () =>
  root.dataset.motion === 'off' ||
  (root.dataset.motion !== 'on' && matchMedia('(prefers-reduced-motion: reduce)').matches);

export const setAsleep = (sleep: boolean) => {
  root.dataset.motion = sleep ? 'off' : 'on';
  try { localStorage.setItem('mascot', sleep ? 'asleep' : 'awake'); } catch { /* private window */ }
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
