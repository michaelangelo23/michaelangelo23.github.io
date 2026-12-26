import { useEffect, useRef, useState, type MouseEvent } from 'react';

/**
 * For a <dialog> that must play its exit. Render the dialog always, and pass null to close it.
 * `kept` is the last value, so the panel still shows its note while it slides out.
 * The browser itself moves focus in, closes on Escape and puts focus back where it was.
 */
export function useDrawer<T>(value: T | null, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  const [kept, setKept] = useState(value);
  if (value !== null && value !== kept) setKept(value);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (value !== null && !dialog.open) dialog.showModal();
    if (value === null && dialog.open) dialog.close();
  }, [value]);

  // The dialog has no padding of its own, so a click whose target is the dialog landed on the backdrop.
  const onClick = (e: MouseEvent<HTMLDialogElement>) => { if (e.target === e.currentTarget) e.currentTarget.close(); };
  return { kept, dialog: { ref, onClose, onClick } };
}
