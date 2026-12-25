import { useEffect, useMemo, useRef, useState } from 'react';
import { CornerDownLeft, Search, X } from 'lucide-react';
import {
  buildSearchIndex,
  searchPaletteItems,
  type SearchItem,
} from '../utils/portfolio';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAction: (action: SearchItem['action']) => void;
}

export function CommandPaletteModal({
  isOpen,
  onClose,
  onSelectAction,
}: CommandPaletteModalProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allItems = useMemo(() => buildSearchIndex(), []);
  const filteredItems = useMemo(
    () => searchPaletteItems(allItems, query),
    [allItems, query]
  );

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setSelectedIndex(0);
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredItems.length === 0 ? 0 : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredItems.length === 0
            ? 0
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      } else if (e.key === 'Enter' && filteredItems[selectedIndex]) {
        e.preventDefault();
        onSelectAction(filteredItems[selectedIndex].action);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, filteredItems, selectedIndex, onClose, onSelectAction]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search documentation, projects, benchmarks, and engineering notes"
        className="w-full max-w-2xl rounded-[6px] border border-[#6b6b75] bg-[#111113] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Row */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#1c1c20] bg-[#0a0a0a]">
          <Search
            className="w-4 h-4 text-[#858594] shrink-0"
            aria-hidden="true"
          />
          <label htmlFor="palette-search-input" className="sr-only">
            Filter documentation, projects, benchmarks, and notes
          </label>
          <input
            ref={inputRef}
            id="palette-search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search velaUma docs, Merkle proofs, OpenVindex, Silia, 6G RIS..."
            className="flex-1 bg-transparent text-sm text-[#f4f4f6] placeholder:text-[#858594] focus:outline-none"
            autoComplete="off"
          />
          <button
            type="button"
            onClick={onClose}
            className="h-7 px-2 rounded-[4px] border border-[#6b6b75] bg-[#111113] font-mono text-[11px] text-[#e6e6ea] hover:text-white inline-flex items-center gap-1 cursor-pointer"
            aria-label="Close command palette"
          >
            <X className="w-3 h-3" aria-hidden="true" />
            <span>ESC</span>
          </button>
        </div>

        {/* Live Filtered Results */}
        <div className="max-h-[58vh] overflow-y-auto divide-y divide-[#1c1c20]">
          {filteredItems.length === 0 ? (
            <div className="p-8 text-center space-y-2">
              <p className="font-mono text-[12px] text-[#f4f4f6]">
                No matches for &ldquo;{query}&rdquo;
              </p>
              <p className="text-[13px] text-[#858594]">
                Try searching for &ldquo;Merkle&rdquo;, &ldquo;udmabuf&rdquo;,
                &ldquo;dp4a&rdquo;, &ldquo;8086&rdquo;, or &ldquo;6G&rdquo;.
              </p>
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    onSelectAction(item.action);
                    onClose();
                  }}
                  className={`w-full text-left px-4 py-3 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#1a1a1f] text-[#f4f4f6]'
                      : 'bg-[#111113] text-[#c8c8d0] hover:bg-[#16161a]'
                  }`}
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="font-mono text-[12px] text-[#858594]">
                      {item.group}
                    </div>
                    <div className="text-[14px] font-medium text-[#f4f4f6] truncate">
                      {item.title}
                    </div>
                    <div className="text-[12px] text-[#858594] truncate">
                      {item.subtitle}
                    </div>
                  </div>
                  <CornerDownLeft
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isSelected ? 'text-[#e6e6ea]' : 'text-[#323238]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })
          )}
        </div>

        {/* Footer keyboard hints */}
        <div className="px-4 py-2.5 border-t border-[#1c1c20] bg-[#0a0a0a] flex flex-wrap items-center justify-between gap-2 font-mono text-[12px] text-[#858594] tabular-nums">
          <span>
            {filteredItems.length} {filteredItems.length === 1 ? 'entry' : 'entries'}
          </span>
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Open</span>
            <span>ESC Close</span>
          </div>
        </div>
      </div>
    </div>
  );
}
