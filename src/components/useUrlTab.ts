import { useCallback, useSyncExternalStore } from 'react';

/* keeps active tab in the url hash so reloads, links, and back stay on it */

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

// keep tabs outside the component; first tab is default and omitted from the url
export function useUrlTab<T extends string>(key: string, tabs: readonly T[]) {
  const value = useSyncExternalStore(listen, () => read(key));
  const tab = tabs.find((name) => name === value) ?? tabs[0];

  const setTab = useCallback((next: T) => {
    const [path, query] = location.hash.split('?');
    const params = new URLSearchParams(query);
    if (next === tabs[0]) params.delete(key); else params.set(key, next);
    const rest = params.toString();
    // replace instead of push so back leaves the page; keep history.state for focus and open rows
    history.replaceState(history.state, '', `${path || '#/'}${rest && `?${rest}`}`);
    listeners.forEach((changed) => changed());
  }, [key, tabs]);

  return [tab, setTab] as const;
}
