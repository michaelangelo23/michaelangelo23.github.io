import { syncHash } from '../utils/navigation';

export function Filters({ label, items, current, path }: {
  label: string; items: { key: string; text: string; count: number }[]; current: string; path: string;
}) {
  return <div className="chips small" role="group" aria-label={label}>
    {items.map(item => <button key={item.key} type="button" className="press" data-focus-id={`filter-${item.key}`} aria-pressed={current === item.key}
      onClick={() => { if (item.key !== current) syncHash(path + item.key); }}>
      {item.text} <span>{item.count}</span>
    </button>)}
  </div>;
}
