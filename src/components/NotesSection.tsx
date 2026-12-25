import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import {
  ENGINEERING_NOTES,
  type EngineeringNote,
  type NoteFilter,
} from '../data/portfolioData';
import {
  filterNotesByCategory,
  getNoteCategoryCounts,
  getRowAccentTone,
} from '../utils/portfolio';

interface NotesSectionProps {
  activeNoteId: string | null;
  onOpenNote: (noteId: string) => void;
  onCloseNote: () => void;
}

const FILTER_OPTIONS: NoteFilter[] = [
  'ALL',
  'SYSTEMS',
  'GPU',
  'HARDWARE',
  'RF / 6G',
];

export function NotesSection({
  activeNoteId,
  onOpenNote,
  onCloseNote,
}: NotesSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<NoteFilter>('ALL');

  const counts = getNoteCategoryCounts(ENGINEERING_NOTES);
  const filteredNotes = filterNotesByCategory(ENGINEERING_NOTES, selectedFilter);

  const activeNote: EngineeringNote | null = activeNoteId
    ? ENGINEERING_NOTES.find((n) => n.id === activeNoteId) ?? null
    : null;

  const activeNoteIdx = activeNote
    ? ENGINEERING_NOTES.findIndex((n) => n.id === activeNote.id)
    : -1;

  useEffect(() => {
    if (!activeNote) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseNote();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeNote, onCloseNote]);

  return (
    <section
      id="research"
      className="relative z-10 border-t border-[#1c1c20] bg-[#0a0a0a]/95"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Topic-Filter Rail */}
          <div className="lg:col-span-3 min-w-0 lg:sticky lg:top-20 space-y-6">
            <div className="space-y-2">
              <h2 className="text-[28px] leading-[34px] font-semibold tracking-[-0.02em] text-[#f4f4f6]">
                Research
              </h2>
              <p className="text-[14px] leading-[22px] text-[#858594]">
                Engineering notes, ISA analyses, KiCad hardware logs, and 6G RF
                quantization studies.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter engineering notes by topic"
              className="border-t border-[#1c1c20]"
            >
              {FILTER_OPTIONS.map((topic) => {
                const active = selectedFilter === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedFilter(topic)}
                    className={`w-full py-3 px-3 border-b border-[#1c1c20] flex items-center justify-between font-mono text-[12px] transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#111113] text-[#f4f4f6] font-semibold'
                        : 'text-[#858594] hover:text-[#e6e6ea] hover:bg-[#111113]/60'
                    }`}
                  >
                    <span>{topic}</span>
                    <span className="tabular-nums text-[#858594]">
                      {counts[topic]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Ruled Rows with GitHub Universe-style hover caption strips */}
          <div className="lg:col-span-9 min-w-0">
            <div className="border-t border-[#1c1c20]">
              {filteredNotes.map((note, idx) => {
                const accent = getRowAccentTone(idx);
                return (
                  <button
                    key={note.id}
                    type="button"
                    data-accent={accent}
                    onClick={() => onOpenNote(note.id)}
                    className="editorial-row group w-full text-left cursor-pointer block"
                  >
                    <span aria-hidden="true" className="editorial-row-tick" />

                    <div className="py-6 pl-5 pr-3 sm:pr-4">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[12px] text-[#858594]">
                          <span>{note.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{note.date}</span>
                          <span aria-hidden="true">·</span>
                          <span>{note.readTime}</span>
                        </div>

                        <span className="text-[13px] text-[#858594] group-hover:text-[#ffffff] transition-colors shrink-0 inline-flex items-center gap-1">
                          <span>Read</span>
                          <span aria-hidden="true" className="editorial-row-arrow">
                            ↗
                          </span>
                        </span>
                      </div>

                      <h3 className="mt-2 text-[17px] leading-[24px] font-semibold tracking-tight text-[#e6e6ea]">
                        <span className="editorial-row-title">{note.title}</span>
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[22px] text-[#858594] max-w-[74ch]">
                        {note.abstract}
                      </p>
                    </div>

                    {/* 28px hover/focus caption strip + 3-segment 2px bottom bar */}
                    <div className="editorial-row-caption" aria-hidden="true">
                      <div className="editorial-row-caption-bar px-5 flex items-center justify-between gap-4 font-mono text-[12px] leading-none">
                        <span className="truncate">
                          {note.category} · {note.slug}
                        </span>
                        <span className="shrink-0 tabular-nums">
                          {note.date} · {note.readTime}
                        </span>
                      </div>
                      <div className="editorial-row-triseg">
                        <span style={{ backgroundColor: 'var(--panel-emerald)' }} />
                        <span style={{ backgroundColor: 'var(--panel-amber)' }} />
                        <span style={{ backgroundColor: 'var(--panel-violet)' }} />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Full Readable Article Drawer / Modal */}
      {activeNote && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/80"
          onClick={onCloseNote}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="note-drawer-title"
            className="w-full max-w-3xl h-full bg-[#0a0a0a] border-l border-[#6b6b75] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="px-5 sm:px-7 py-4 border-b border-[#1c1c20] bg-[#111113] flex items-center justify-between gap-4 shrink-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[12px] text-[#858594]">
                <span>{activeNote.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeNote.date}</span>
                <span aria-hidden="true">·</span>
                <span>{activeNote.readTime}</span>
              </div>

              <button
                type="button"
                onClick={onCloseNote}
                className="h-9 px-3 rounded-[6px] border border-[#6b6b75] bg-[#0a0a0a] inline-flex items-center gap-1.5 font-mono text-[12px] text-[#e6e6ea] hover:text-white hover:bg-[#16161a] transition-colors cursor-pointer"
                aria-label="Close engineering note reader"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>ESC</span>
              </button>
            </div>

            {/* Scrollable Article Prose */}
            <article className="flex-1 overflow-y-auto px-5 sm:px-8 py-8 space-y-8">
              <header className="space-y-4 border-b border-[#1c1c20] pb-6">
                <h2
                  id="note-drawer-title"
                  className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#f4f4f6] leading-tight [text-wrap:balance]"
                >
                  {activeNote.title}
                </h2>
                <p className="text-[15px] text-[#c8c8d0] leading-relaxed">
                  {activeNote.abstract}
                </p>
                <div className="font-mono text-[12px] text-[#858594]">
                  Mickel Angelo Castroverde · BS CpE, University of San Carlos,
                  Cebu
                </div>
              </header>

              {activeNote.sections.map((sec) => (
                <div key={sec.heading} className="space-y-3.5">
                  <h3 className="text-[18px] font-semibold text-[#f4f4f6]">
                    {sec.heading}
                  </h3>
                  {sec.body.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-[15px] leading-[1.7] text-[#c8c8d0]"
                    >
                      {para}
                    </p>
                  ))}
                  {sec.code && (
                    <div className="border border-[#1c1c20] bg-[#111113] my-4">
                      <div className="px-3.5 py-2 border-b border-[#1c1c20] font-mono text-[12px] text-[#858594]">
                        {sec.code.filename}
                      </div>
                      <pre className="p-4 bg-[#0a0a0a] font-mono text-[12px] leading-relaxed text-[#e6e6ea] overflow-x-auto">
                        <code>{sec.code.content}</code>
                      </pre>
                    </div>
                  )}
                </div>
              ))}

              {/* Key Takeaways (borderless with single top hairline, unnumbered dashes) */}
              <div className="border-t border-[#1c1c20] pt-6 space-y-3">
                <h3 className="text-[14px] font-semibold text-[#f4f4f6]">
                  Key takeaways
                </h3>
                <ul className="space-y-2.5">
                  {activeNote.takeaways.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-[14px] text-[#c8c8d0] leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="text-[#858594] select-none"
                      >
                        –
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Drawer Footer */}
            <div className="px-5 sm:px-7 py-3.5 border-t border-[#1c1c20] bg-[#111113] flex items-center justify-between gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  const prevIdx =
                    (activeNoteIdx - 1 + ENGINEERING_NOTES.length) %
                    ENGINEERING_NOTES.length;
                  onOpenNote(ENGINEERING_NOTES[prevIdx].id);
                }}
                className="px-3 py-2 rounded-[6px] border border-[#6b6b75] bg-[#0a0a0a] inline-flex items-center gap-1.5 font-mono text-[12px] text-[#e6e6ea] hover:text-white hover:bg-[#16161a] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Previous Note</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const nextIdx = (activeNoteIdx + 1) % ENGINEERING_NOTES.length;
                  onOpenNote(ENGINEERING_NOTES[nextIdx].id);
                }}
                className="px-3 py-2 rounded-[6px] border border-[#6b6b75] bg-[#0a0a0a] inline-flex items-center gap-1.5 font-mono text-[12px] text-[#e6e6ea] hover:text-white hover:bg-[#16161a] transition-colors cursor-pointer"
              >
                <span>Next Note</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
