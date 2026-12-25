import { useEffect, useState } from 'react';
import { Check, Copy, Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import {
  AUTHOR_PROFILE,
  CLI_COMMAND_TABS,
  REPLAY_TRACE_LINES,
  type CliCommandTab,
} from '../data/portfolioData';
import { LatencyStageChart, RetrievalQualityChart } from './BenchmarkCharts';
import { ColorPanel } from './ColorPanel';
import { VelaUmaMermaidDiagram } from './MermaidFlowDiagrams';

type FlagshipViewTab = 'overview' | 'trace' | 'cli';

interface StatTile {
  id: string;
  label: string;
  value: string;
  subline: string;
}

const FLAGSHIP_STAT_TILES: readonly StatTile[] = [
  { id: 'recall-eval300', label: 'Recall@5 eval_300', value: '95.95%', subline: 'n=331' },
  { id: 'recall-golden', label: 'Recall@5 golden', value: '92.19%', subline: 'n=69' },
  { id: 'mrr10', label: 'MRR@10', value: '0.8269', subline: 'n=331' },
  { id: 'ood-rejection', label: 'OOD rejection', value: '100%', subline: 'n=69' },
  { id: 'p50-latency', label: 'p50 Latency', value: '85.1 ms', subline: '0 B HDD wake' },
];

export function VelaUmaFlagshipSection() {
  const [activeView, setActiveView] = useState<FlagshipViewTab>('overview');
  const [visibleLines, setVisibleLines] = useState(REPLAY_TRACE_LINES.length);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeCliId, setActiveCliId] = useState<CliCommandTab['id']>('query');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeCli =
    CLI_COMMAND_TABS.find((t) => t.id === activeCliId) ?? CLI_COMMAND_TABS[0];

  useEffect(() => {
    if (!isPlaying) return;
    if (visibleLines >= REPLAY_TRACE_LINES.length) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisibleLines((prev) => Math.min(REPLAY_TRACE_LINES.length, prev + 1));
    }, 340);
    return () => window.clearTimeout(timer);
  }, [isPlaying, visibleLines]);

  const handleReplay = () => {
    setVisibleLines(1);
    setIsPlaying(true);
  };

  const handleTogglePlay = () => {
    if (visibleLines >= REPLAY_TRACE_LINES.length) {
      handleReplay();
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleStep = () => {
    setIsPlaying(false);
    setVisibleLines((prev) =>
      prev >= REPLAY_TRACE_LINES.length ? 1 : prev + 1
    );
  };

  const handleCopyCli = async (cmd: string, id: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="velauma"
      className="relative z-10 border-t border-[#1c1c20] bg-[#0a0a0a]/95"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-10">
        {/* Flagship Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-[740px]">
            <p className="font-mono text-[12px] text-[#858594]">
              FLAGSHIP PROJECT · C11 · VULKAN RADV · LINUX 6.14
            </p>
            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className="text-[28px] leading-[34px] font-semibold tracking-[-0.02em] text-[#f4f4f6]">
                velaUma
              </h2>
              <span className="font-mono text-[13px] text-[#858594]">
                v2.4.1
              </span>
              <span className="font-mono text-[12px] text-[#4ade80]">
                ctest 3/3 · stress_v24 42/42 PASS
              </span>
            </div>
            <p className="text-[15px] leading-[24px] text-[#c8c8d0]">
              Offline-first zero-copy hybrid BM25F + dense + vision search
              engine. Measured at 85.1 ms p50 on an AMD Athlon 200GE (Zen 1,
              Vega 3 UMA, 8 GB DDR4) with 0 B host↔GPU staging copies and 0 B
              cold-spindle HDD wake.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={AUTHOR_PROFILE.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-[6px] border border-[#6b6b75] bg-[#111113] font-mono text-[12px] text-[#e6e6ea] hover:text-white hover:bg-[#16161a] transition-colors whitespace-nowrap"
            >
              github.com/michaelangelo23/velaUma ↗
            </a>
          </div>
        </div>

        {/* Dedicated Flagship Tab Switcher */}
        <div
          role="tablist"
          aria-label="velaUma flagship project views"
          className="flex flex-wrap items-center gap-2 border-b border-[#1c1c20] pb-4"
        >
          {[
            { id: 'overview' as const, label: 'Diagram & Benchmarks' },
            { id: 'trace' as const, label: 'Verification Trace' },
            { id: 'cli' as const, label: 'CLI & Build Commands' },
          ].map((tab) => {
            const active = activeView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveView(tab.id)}
                className={`px-3.5 py-2 rounded-[6px] font-mono text-[12px] border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-[#ff6321] bg-[#141417] text-[#f4f4f6] font-medium'
                    : 'border-[#6b6b75] bg-transparent text-[#858594] hover:text-[#e6e6ea]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* View 1: Diagram 1 (Mermaid.js-style UMA Flowchart) + Interactive Benchmark Charts */}
        {activeView === 'overview' && (
          <div className="space-y-8">
            {/* Diagram 1: Mermaid.js-style Zero-Copy UMA Flowchart */}
            <VelaUmaMermaidDiagram />

            {/* Emerald Benchmark Panel: 5 Stat Tiles + Retrieval Quality SVG Chart */}
            <ColorPanel tone="emerald">
              <div className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-b border-[var(--on-emerald)]/25 divide-y sm:divide-y-0 sm:divide-x divide-[var(--on-emerald)]/25">
                  {FLAGSHIP_STAT_TILES.map((tile) => (
                    <div
                      key={tile.id}
                      className="py-4 sm:px-4 first:sm:pl-0 last:sm:pr-0 space-y-1.5"
                    >
                      <div className="font-mono text-[12px] leading-4 text-[var(--on-emerald)]/85">
                        {tile.label}
                      </div>
                      <div className="font-sans text-[36px] xl:text-[40px] leading-[44px] font-semibold tracking-[-0.03em] text-[var(--on-emerald)] tabular-nums">
                        {tile.value}
                      </div>
                      <div className="font-mono text-[12px] leading-4 text-[var(--on-emerald)]/80 tabular-nums">
                        {tile.subline}
                      </div>
                    </div>
                  ))}
                </div>

                <RetrievalQualityChart />
              </div>
            </ColorPanel>

            {/* Full-width Query latency, per stage (p50) Waterfall Chart */}
            <LatencyStageChart />
          </div>
        )}

        {/* View 2: Replayable Verification Trace */}
        {activeView === 'trace' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-[16px] font-semibold text-[#f4f4f6]">
                Verification trace (eval_300 + golden + blktrace + stress_v24)
              </h3>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleReplay}
                  className="px-2.5 py-1.5 rounded-[6px] border border-[#6b6b75] bg-[#111113] font-mono text-[12px] inline-flex items-center gap-1.5 text-[#e6e6ea] hover:bg-[#16161a] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Replay Trace</span>
                </button>
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="px-2.5 py-1.5 rounded-[6px] border border-[#6b6b75] bg-transparent font-mono text-[12px] inline-flex items-center gap-1 text-[#e6e6ea] hover:bg-[#111113] transition-colors cursor-pointer whitespace-nowrap"
                  aria-label={isPlaying ? 'Pause trace replay' : 'Play trace replay'}
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3 h-3" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3" aria-hidden="true" />
                      <span>Play</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleStep}
                  className="px-2.5 py-1.5 rounded-[6px] border border-[#6b6b75] bg-transparent font-mono text-[12px] inline-flex items-center gap-1 text-[#e6e6ea] hover:bg-[#111113] transition-colors cursor-pointer whitespace-nowrap"
                  aria-label="Step to next trace line"
                >
                  <SkipForward className="w-3 h-3" aria-hidden="true" />
                  <span>Step</span>
                </button>
              </div>
            </div>

            <div
              className="rounded-[6px] border border-[#242428] bg-[#111113] p-4 sm:p-5 font-mono text-[12px] leading-relaxed space-y-2 overflow-x-auto"
              aria-live="polite"
            >
              {REPLAY_TRACE_LINES.slice(0, visibleLines).map((line, i) => {
                const hasPass = line.message.endsWith('PASS');
                const bodyText = hasPass
                  ? line.message.slice(0, -4)
                  : line.message;
                return (
                  <div key={`${line.ts}-${i}`} className="flex items-start gap-2.5">
                    <span className="text-[#858594] tabular-nums shrink-0 w-[64px]">
                      {line.ts}
                    </span>
                    <span className="text-[#858594] shrink-0 w-[76px] whitespace-nowrap">
                      [{line.stage}]
                    </span>
                    <span
                      className={`min-w-0 break-words ${
                        line.kind === 'cmd'
                          ? 'text-[#f4f4f6] font-medium'
                          : 'text-[#e6e6ea]'
                      }`}
                    >
                      {bodyText}
                      {hasPass && <span className="text-[#4ade80]">PASS</span>}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between font-mono text-[12px] text-[#858594] tabular-nums">
              <span>
                Step {visibleLines} / {REPLAY_TRACE_LINES.length}
              </span>
              {visibleLines < REPLAY_TRACE_LINES.length ? (
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setVisibleLines(REPLAY_TRACE_LINES.length);
                  }}
                  className="text-[#e6e6ea] hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Show full trace
                </button>
              ) : (
                <span className="text-[#4ade80]">PASS</span>
              )}
            </div>
          </div>
        )}

        {/* View 3: Copyable CLI & Build Commands */}
        {activeView === 'cli' && (
          <div className="rounded-[6px] border border-[#242428] bg-[#111113] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[#1c1c20] bg-[#0d0d0f] flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="velaUma CLI commands"
                className="flex flex-wrap items-center gap-1.5"
              >
                {CLI_COMMAND_TABS.map((tab) => {
                  const active = tab.id === activeCli.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCliId(tab.id)}
                      className={`px-2.5 py-1 rounded-[4px] font-mono text-[12px] transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#19191d] text-[#f4f4f6] border border-[#6b6b75]'
                          : 'text-[#858594] hover:text-[#e6e6ea] border border-transparent'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => handleCopyCli(activeCli.command, activeCli.id)}
                className="px-2.5 py-1 rounded-[4px] border border-[#6b6b75] bg-transparent font-mono text-[12px] text-[#e6e6ea] hover:bg-[#19191d] inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copiedId === activeCli.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#4ade80]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-4 sm:p-5 bg-[#0c0c0e] font-mono text-[12px] space-y-3 overflow-x-auto">
              <div className="text-[#f4f4f6] break-all">
                <span className="text-[#ff6321] select-none">$ </span>
                {activeCli.command}
              </div>
              <div className="text-[#858594]">{activeCli.caption}</div>
              <div className="pt-2 border-t border-[#1c1c20] text-[#4ade80] break-all">
                {activeCli.outputPreview}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
