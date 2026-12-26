import { useLayoutEffect, useState } from 'react';

// A tab may still contain entries from an earlier load.
let serial = 0;
const entryKey = () => performance.timeOrigin + '-' + ++serial;
const change = 'portfolionavigate';
const sync = 'portfoliosynchash';
const MAX_POSITIONS = 64;
type Position = { y: number; open: string[]; openProjects: string[]; pillar?: string; focusId?: string; focusHash?: string };
const positions = new Map<string, Position>();

function storePosition(key: string, value: Position) {
  if (positions.has(key)) positions.delete(key);
  positions.set(key, value);
  while (positions.size > MAX_POSITIONS) {
    const oldest = positions.keys().next().value;
    if (oldest === undefined) break;
    positions.delete(oldest);
  }
}

export function navigate(hash: string, replace = false) {
  window.dispatchEvent(new CustomEvent(change, { detail: { hash, replace } }));
}

export function syncHash(hash: string) {
  window.dispatchEvent(new CustomEvent(sync, { detail: { hash } }));
}

export function useNavigation() {
  const [view, setView] = useState<{ hash: string; key: string; restore: boolean; openProjects: string[]; savedPillar?: string; silent?: boolean }>({
    hash: location.hash,
    key: '',
    restore: false,
    openProjects: [],
  });
  useLayoutEffect(() => {
    const original = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    let key: string = entryKey();
    history.replaceState({ key }, '');
    function save() {
      const current = document.activeElement as HTMLElement | null;
      const focusId = current?.dataset.returnFocusId || current?.dataset.focusId;
      const focusHash = !focusId && current instanceof HTMLAnchorElement ? current.hash : undefined;
      const pillar = document.querySelector<HTMLElement>('main [data-selected-pillar]')?.dataset.selectedPillar;
      const openProjects = Array.from(
        document.querySelectorAll<HTMLElement>('main [data-project-slug][aria-expanded="true"]'),
        el => el.dataset.projectSlug ?? '',
      ).filter(Boolean);
      storePosition(key, {
        y: scrollY,
        open: Array.from(document.querySelectorAll('main details[open]'), d => d.id),
        openProjects,
        pillar,
        focusId,
        focusHash,
      });
    }
    function syncRoute(event: Event) {
      const { hash } = (event as CustomEvent).detail;
      if (location.hash !== hash) history.replaceState(history.state ?? { key }, '', hash);
      setView(prev => (prev.hash === hash ? prev : { ...prev, hash, restore: false, silent: true }));
    }
    function visit(event: Event) {
      const { hash, replace } = (event as CustomEvent).detail;
      const fromSheet = replace ? history.state?.fromSheet
        : /^#\/hobbies(?:\?|$)/.test(location.hash) && hash.startsWith('#/hobbies/');
      if (!replace) save();
      else positions.delete(key);
      key = entryKey();
      history[replace ? 'replaceState' : 'pushState']({ key, fromSheet }, '', hash);
      setView({ hash, key, restore: false, openProjects: [], silent: false });
    }
    function back() {
      // A single traversal can dispatch both popstate and hashchange.
      if (key === history.state?.key) return;
      save();
      key = history.state?.key ?? entryKey();
      if (!history.state?.key) history.replaceState({ key }, '');
      const saved = positions.get(key);
      setView({ hash: location.hash, key, restore: Boolean(saved), openProjects: saved?.openProjects ?? [], savedPillar: saved?.pillar, silent: false });
    }
    function click(e: MouseEvent) {
      const modified = ['Meta', 'Control', 'Shift', 'Alt'].some(m => e.getModifierState(m));
      if (e.defaultPrevented || e.button || modified) return;
      const link = e.target instanceof Element && e.target.closest<HTMLAnchorElement>('a[href^="#/"]');
      if (!link || link.target) return;
      e.preventDefault();
      navigate(link.hash);
    }
    window.addEventListener(change, visit);
    window.addEventListener(sync, syncRoute);
    window.addEventListener('popstate', back);
    window.addEventListener('hashchange', back);
    document.addEventListener('click', click);
    return () => {
      window.removeEventListener(change, visit);
      window.removeEventListener(sync, syncRoute);
      window.removeEventListener('popstate', back);
      window.removeEventListener('hashchange', back);
      document.removeEventListener('click', click);
      history.scrollRestoration = original;
    };
  }, []);
  useLayoutEffect(() => {
    if (view.silent) return;
    const saved = view.restore && positions.get(view.key);
    if (saved) {
      document.querySelectorAll<HTMLDetailsElement>('main details').forEach(d => { d.open = saved.open.includes(d.id); });
      if (saved.focusId) {
        const target = document.querySelector<HTMLElement>(`[data-focus-id="${CSS.escape(saved.focusId)}"]`)
          ?? (saved.focusId.startsWith('pillar-detail-') && saved.pillar
            ? document.querySelector<HTMLElement>(`[data-focus-id="${CSS.escape('pillar-' + saved.pillar)}"]`)
            : null);
        target?.focus({ preventScroll: true });
      } else if (saved.focusHash) {
        Array.from(document.links).find(a => a.hash === saved.focusHash)?.focus({ preventScroll: true });
      }
      scrollTo(0, saved.y);
      return;
    }
    if (view.key && !document.querySelector('dialog[open]'))
      document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true });
    const anchor = document.querySelector<HTMLElement>('main [data-target]');
    if (anchor) anchor.scrollIntoView();
    else scrollTo(0, 0);
  }, [view]);
  return view;
}