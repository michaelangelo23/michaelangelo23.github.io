import { useSyncExternalStore } from 'react';
import { hasRead } from '../utils/portfolio';

const never = () => () => {};

// the static page cannot know what this browser has read, so the color arrives right after hydration
export function useReadNotes() {
  const live = useSyncExternalStore(never, () => true, () => false);
  return (slug: string) => live && hasRead(slug);
}
