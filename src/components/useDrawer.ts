import { useEffect, useRef, useState, type MouseEvent } from 'react';

// keeps <dialog> mounted during exit; `kept` holds content while sliding out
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

  // dialog has no padding, so clicks targeting it directly hit the backdrop
  const onClick = (e: MouseEvent<HTMLDialogElement>) => { if (e.target === e.currentTarget) e.currentTarget.close(); };
  return { kept, dialog: { ref, onClose, onClick } };
}
