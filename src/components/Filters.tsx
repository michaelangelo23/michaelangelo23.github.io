import { navigate } from '../utils/navigation';

export function Filters({ label, items, current, path }: {
  label: string; items: { key: string; text: string; count: number }[]; current: string; path: string;
}) {
  return <div className="chips small" role="group" aria-label={label}>
    {items.map(item => <button key={item.key} className="press" aria-pressed={current === item.key}
      onClick={() => { if (item.key !== current) navigate(path + item.key); }}>
      {item.text} <span>{item.count}</span>
    </button>)}
  </div>;
}
