import { useCallback, useSyncExternalStore } from 'react';

/* Keeps a tab in the address, as in #/projects?bench=storage, so a reload, a shared link and the back button all land on it.
   If Notes.tsx already has a helper for ?topic=, use that one here and skip this file. */

const listeners = new Set<() => void>();
const listen = (changed: () => void) => {
  listeners.add(changed);
  addEventListener('hashchange', changed);
  addEventListener('popstate', changed);
  return () => {
    listeners.delete(changed);
    removeEventListener('hashchange', changed);
    removeEventListener('popstate', changed);
  };
};
const read = (key: string) => new URLSearchParams(location.hash.split('?')[1]).get(key);

/** tabs must be a constant outside the component. The first one is the default and stays out of the address. */
export function useUrlTab<T extends string>(key: string, tabs: readonly T[]) {
  const value = useSyncExternalStore(listen, () => read(key));
  const tab = tabs.find((name) => name === value) ?? tabs[0];

  const setTab = useCallback((next: T) => {
    const [path, query] = location.hash.split('?');
    const params = new URLSearchParams(query);
    if (next === tabs[0]) params.delete(key); else params.set(key, next);
    const rest = params.toString();
    // Replace, not push: back should leave the page, not walk through the tabs. history.state is kept for your open rows and focus.
    history.replaceState(history.state, '', `${path || '#/'}${rest && `?${rest}`}`);
    listeners.forEach((changed) => changed());
  }, [key, tabs]);

  return [tab, setTab] as const;
}
