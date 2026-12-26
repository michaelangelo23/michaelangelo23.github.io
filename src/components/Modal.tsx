import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

export function Modal({ label, kind, close, children }: {
  label: string;
  kind: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    const initial = dialog.querySelector<HTMLElement>('[data-modal-initial]');
    if (initial) initial.focus({ preventScroll: true });
    return () => { if (dialog.open) dialog.close(); };
  }, []);
  return createPortal(
    <dialog
      ref={ref}
      className={kind}
      aria-label={label}
      onCancel={e => { e.preventDefault(); close(); }}
      onClose={e => { if (!e.currentTarget.open) close(); }}
      onClick={e => { if (e.target === e.currentTarget) close(); }}
    >
      {children}
    </dialog>,
    document.body,
  );
}
