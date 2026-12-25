import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { navigate } from '../utils/navigation';
import { search } from '../utils/portfolio';

export function Modal({ label, kind, close, children }: {
  label: string; kind: string; close: () => void; children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    dialog.querySelector<HTMLInputElement>('input')?.focus();
    return () => { if (dialog.open) dialog.close(); };
  }, []);
  return createPortal(<dialog ref={ref} className={kind} aria-label={label}
    onCancel={e => { e.preventDefault(); close(); }}
    onClose={close}
    onClick={e => { if (e.target === e.currentTarget) close(); }}>
    <div>{children}</div>
  </dialog>, document.body);
}

export function Search({ close }: { close: () => void }) {
  const [query, setQuery] = useState('');
  const list = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const results = search(query);
  const select = (href: string) => { close(); navigate(href); };
  useLayoutEffect(() => {
    if (!active && list.current) list.current.scrollTop = 0;
    else document.getElementById('result-' + active)?.scrollIntoView({ block: 'nearest' });
  }, [active, query]);
  return <Modal label="Search portfolio" kind="palette" close={close}>
    <div className="dialog-bar">
      <input role="combobox" aria-label="Search" placeholder="Search pages, projects, notes and docs"
        aria-controls="results" aria-expanded="true" aria-autocomplete="list"
        aria-activedescendant={results.length ? 'result-' + active : undefined}
        value={query} onChange={e => { setQuery(e.target.value); setActive(0); }}
        onKeyDown={e => {
          if (e.nativeEvent.isComposing || !results.length) return;
          if (e.key === 'Enter') select(results[active].href);
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            setActive((active + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length);
          }
        }} />
      <button onClick={close}>Close</button>
    </div>
    <p className="sr-only" role="status" aria-live="polite">{results.length} {results.length === 1 ? 'result' : 'results'}</p>
    <div ref={list} id="results" role="listbox" aria-label="Results">
      {results.map((item, i) => <div role="presentation" key={item.group + item.href}>
        {item.group !== results[i - 1]?.group && <p className="small" role="presentation">{item.group}</p>}
        <div role="option" aria-selected={i === active} id={'result-' + i}
          onPointerMove={() => setActive(i)} onMouseDown={e => e.preventDefault()}
          onClick={() => select(item.href)}>{item.title}</div>
      </div>)}
    </div>
    {!results.length && <p className="no-results" role="status">No matches.</p>}
  </Modal>;
}
