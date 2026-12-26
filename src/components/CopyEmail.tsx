import { useEffect, useState } from 'react';

type State = 'ready' | 'copied' | 'blocked';

/** The address stays on the page as text and as a link, so it still works when a browser blocks copying. */
export function CopyEmail({ address, showAddress = true }: { address: string; showAddress?: boolean }) {
  const [state, setState] = useState<State>('ready');

  useEffect(() => {
    if (state !== 'copied') return;
    const id = setTimeout(() => setState('ready'), 2000);
    return () => clearTimeout(id);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setState('copied');
    } catch {
      setState('blocked');
    }
  };

  return (
    <div className="copy-email">
      {showAddress && <a href={`mailto:${address}`}>{address}</a>}
      {/* Both words share one cell, so the button is as wide as the longer one and never changes size. */}
      <button type="button" className="btn press copy-swap" aria-label="Copy email address" onClick={copy}>
        <span className="pane" data-on={state !== 'copied' || undefined}>Copy</span>
        <span className="pane" data-on={state === 'copied' || undefined}>Copied</span>
      </button>
      <span role="status" className={state === 'ready' ? 'sr-only' : undefined}>
        {state === 'copied' && <span className="sr-only">Email address copied</span>}
        {state === 'blocked' && 'Your browser blocked copying. Select the address instead.'}
      </span>
    </div>
  );
}
