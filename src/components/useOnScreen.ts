import { useEffect, useRef, useState } from 'react';

export function useOnScreen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [away, setAway] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;
    const obs = new IntersectionObserver(([entry]) => setAway(!entry.isIntersecting), { threshold: 0 }); // tell-ok: pauses off-screen traces when scrolled away
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, away };
}