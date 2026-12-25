import { useState } from 'react';
import {
  LATENCY_STAGES,
  RETRIEVAL_QUALITY_BARS,
  computeLatencyTimeline,
} from '../utils/portfolio';
import { TerminalCard } from './ColorPanel';

const QUALITY_GRID_TICKS = [0, 25, 50, 75, 100] as const;
const LATENCY_GRID_TICKS = [0, 20, 40, 60, 80, 100] as const;

export function RetrievalQualityChart() {
  const [showTable, setShowTable] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  const activeDatum =
    RETRIEVAL_QUALITY_BARS.find((d) => d.id === activeId) ?? null;

  // SVG plot geometry
  const svgW = 760;
  const svgH = 176;
  const leftPad = 212;
  const rightPad = 76;
  const topPad = 20;
  const plotW = svgW - leftPad - rightPad;
  const rowStep = 40;
  const barH = 14;
  const axisY = topPad + RETRIEVAL_QUALITY_BARS.length * rowStep + 4;

  const toX = (pct: number) => leftPad + (pct / 100) * plotW;

  const toggleButton = (
    <button
      type="button"
      aria-pressed={showTable}
      onClick={() => setShowTable((prev) => !prev)}
      className="px-2.5 py-1 rounded-[4px] border border-[var(--border-control)] bg-transparent font-mono text-[12px] text-[var(--viz-ink)] hover:bg-white/[0.06] transition-colors cursor-pointer"
    >
      {showTable ? 'Chart' : 'Table'}
    </button>
  );

  return (
    <TerminalCard
      filename="retrieval_quality.svg"
      headerRight={toggleButton}
      offset
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-[16px] leading-[22px] font-semibold text-[var(--viz-ink)]">
            Retrieval quality
          </h3>
          <span className="font-mono text-[12px] text-[var(--viz-ink-2)]">
            0–100% scale · hover or focus bar for details
          </span>
        </div>

        {showTable ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse font-mono text-[12px]">
              <thead>
                <tr className="border-b border-[var(--viz-axis)] text-[var(--viz-ink-2)]">
                  <th scope="col" className="py-2 pr-4 font-normal">
                    Metric
                  </th>
                  <th scope="col" className="py-2 pr-4 font-normal">
                    Suite
                  </th>
                  <th scope="col" className="py-2 pr-4 font-normal">
                    Queries
                  </th>
                  <th scope="col" className="py-2 text-right font-normal">
                    Score
                  </th>
                </tr>
              </thead>
              <tbody>
                {RETRIEVAL_QUALITY_BARS.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-[var(--viz-grid)] text-[var(--viz-ink)]"
                  >
                    <td className="py-2.5 pr-4">{row.label}</td>
                    <td className="py-2.5 pr-4 text-[var(--viz-ink-2)]">
                      {row.dataset}
                    </td>
                    <td className="py-2.5 pr-4 tabular-nums text-[var(--viz-ink-2)]">
                      n={row.sampleCount}
                    </td>
                    <td className="py-2.5 text-right font-medium tabular-nums">
                      {row.display}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="overflow-x-auto">
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="w-full min-w-[540px] sm:min-w-0 h-auto block"
                role="img"
                aria-label="Retrieval quality horizontal bar chart: Recall@5 eval_300 95.95%, Recall@5 golden 92.19%, OOD rejection golden 100%."
              >
                {/* Vertical gridlines at 0, 25, 50, 75, 100 */}
                {QUALITY_GRID_TICKS.map((tick) => {
                  const x = toX(tick);
                  return (
                    <g key={tick}>
                      <line
                        x1={x}
                        y1={topPad - 6}
                        x2={x}
                        y2={axisY}
                        stroke={tick === 0 ? 'var(--viz-axis)' : 'var(--viz-grid)'}
                        strokeWidth="1"
                      />
                      <text
                        x={x}
                        y={axisY + 18}
                        textAnchor="middle"
                        fill="var(--viz-ink-2)"
                        fontSize="12"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {tick}%
                      </text>
                    </g>
                  );
                })}

                {/* Horizontal axis baseline */}
                <line
                  x1={leftPad}
                  y1={axisY}
                  x2={svgW - rightPad}
                  y2={axisY}
                  stroke="var(--viz-axis)"
                  strokeWidth="1"
                />

                {/* 3 horizontal bars */}
                {RETRIEVAL_QUALITY_BARS.map((row, idx) => {
                  const yCenter = topPad + idx * rowStep + 14;
                  const barY = yCenter - barH / 2;
                  const barW = (row.percent / 100) * plotW;
                  const isActive = activeId === row.id;

                  return (
                    <g
                      key={row.id}
                      tabIndex={0}
                      role="button"
                      aria-label={`${row.label} on ${row.dataset} (n=${row.sampleCount}): ${row.display}. ${row.note}`}
                      onMouseEnter={() => setActiveId(row.id)}
                      onMouseLeave={() => setActiveId(null)}
                      onFocus={() => setActiveId(row.id)}
                      onBlur={() => setActiveId(null)}
                      className="cursor-pointer outline-none"
                    >
                      {/* Full-row hover/focus hit area */}
                      <rect
                        x={0}
                        y={yCenter - 18}
                        width={svgW}
                        height={36}
                        fill={isActive ? 'rgba(255,255,255,0.04)' : 'transparent'}
                        rx="3"
                      />

                      {/* Row label */}
                      <text
                        x={leftPad - 14}
                        y={yCenter + 4}
                        textAnchor="end"
                        fill={isActive ? '#ffffff' : 'var(--viz-ink)'}
                        fontSize="12"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {row.shortLabel}
                      </text>

                      {/* Background track */}
                      <rect
                        x={leftPad}
                        y={barY}
                        width={plotW}
                        height={barH}
                        fill="rgba(255,255,255,0.05)"
                        rx="2"
                      />

                      {/* Value bar in --s-single, 14px height */}
                      <rect
                        x={leftPad}
                        y={barY}
                        width={barW}
                        height={barH}
                        fill="var(--s-single)"
                        opacity={activeId && !isActive ? 0.55 : 1}
                        rx="2"
                      />

                      {/* Value readout */}
                      <text
                        x={svgW - rightPad + 12}
                        y={yCenter + 4}
                        fill="var(--viz-ink)"
                        fontSize="12"
                        fontWeight="600"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {row.display}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Accessible live tooltip strip */}
            <div
              role="status"
              aria-live="polite"
              className="min-h-[28px] px-3 py-1.5 rounded-[4px] border border-white/10 bg-[#111113] font-mono text-[12px] flex flex-wrap items-center justify-between gap-2"
            >
              {activeDatum ? (
                <>
                  <span className="text-[var(--viz-ink)]">
                    {activeDatum.label} · {activeDatum.dataset} (n=
                    {activeDatum.sampleCount})
                  </span>
                  <span className="text-[var(--viz-ink-2)] tabular-nums">
                    {activeDatum.display} — {activeDatum.note}
                  </span>
                </>
              ) : (
                <span className="text-[var(--viz-ink-2)]">
                  Focus or hover a metric bar to inspect suite details and sample size.
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </TerminalCard>
  );
}

export function LatencyStageChart() {
  const [showTable, setShowTable] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  const timeline = computeLatencyTimeline(LATENCY_STAGES);
  const totalP50 = timeline.totalMs;
  const activeStage =
    timeline.stages.find((s) => s.id === activeId) ?? null;

  const svgW = 1040;
  const svgH = 252;
  const leftPad = 148;
  const rightPad = 92;
  const topPad = 28;
  const plotW = svgW - leftPad - rightPad;
  const rowStep = 38;
  const barH = 14;
  const maxAxisMs = 100;
  const axisY = topPad + timeline.stages.length * rowStep + 4;

  const toX = (ms: number) => leftPad + (ms / maxAxisMs) * plotW;
  const p50MarkerX = toX(totalP50);

  return (
    <div className="rounded-[6px] border border-white/10 bg-[var(--viz-surface)] text-[var(--viz-ink)] p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h3 className="text-[16px] leading-[22px] font-semibold text-[var(--viz-ink)]">
            Query latency, per stage (p50)
          </h3>
          <p className="font-mono text-[12px] text-[var(--viz-ink-2)]">
            End-to-end p50 {totalP50.toFixed(1)} ms · Athlon 200GE (Vega 3 UMA, 8 GB DDR4)
          </p>
        </div>

        <button
          type="button"
          aria-pressed={showTable}
          onClick={() => setShowTable((prev) => !prev)}
          className="px-2.5 py-1 rounded-[4px] border border-[var(--border-control)] bg-transparent font-mono text-[12px] text-[var(--viz-ink)] hover:bg-white/[0.06] transition-colors cursor-pointer"
        >
          {showTable ? 'Chart' : 'Table'}
        </button>
      </div>

      {showTable ? (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-mono text-[12px]">
            <thead>
              <tr className="border-b border-[var(--viz-axis)] text-[var(--viz-ink-2)]">
                <th scope="col" className="py-2 pr-4 font-normal">
                  Stage
                </th>
                <th scope="col" className="py-2 pr-4 font-normal">
                  Window (ms)
                </th>
                <th scope="col" className="py-2 pr-4 font-normal text-right">
                  Duration
                </th>
                <th scope="col" className="py-2 pr-4 font-normal text-right">
                  Share
                </th>
                <th scope="col" className="py-2 font-normal">
                  Execution Path
                </th>
              </tr>
            </thead>
            <tbody>
              {timeline.stages.map((stage) => (
                <tr
                  key={stage.id}
                  className="border-b border-[var(--viz-grid)] text-[var(--viz-ink)]"
                >
                  <td className="py-2.5 pr-4">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 inline-block rounded-[2px]"
                        style={{ backgroundColor: `var(${stage.colorVar})` }}
                        aria-hidden="true"
                      />
                      <span>{stage.label}</span>
                    </span>
                  </td>
                  <td className="py-2.5 pr-4 tabular-nums text-[var(--viz-ink-2)]">
                    {stage.startMs.toFixed(1)}–{stage.endMs.toFixed(1)} ms
                  </td>
                  <td className="py-2.5 pr-4 text-right font-medium tabular-nums">
                    {stage.ms.toFixed(1)} ms
                  </td>
                  <td className="py-2.5 pr-4 text-right tabular-nums text-[var(--viz-ink-2)]">
                    {stage.sharePct.toFixed(1)}%
                  </td>
                  <td className="py-2.5 text-[var(--viz-ink-2)]">{stage.note}</td>
                </tr>
              ))}
              <tr className="text-[var(--viz-ink)] font-semibold">
                <td className="py-2.5 pr-4">Total p50</td>
                <td className="py-2.5 pr-4 tabular-nums">0.0–{totalP50.toFixed(1)} ms</td>
                <td className="py-2.5 pr-4 text-right tabular-nums">
                  {totalP50.toFixed(1)} ms
                </td>
                <td className="py-2.5 pr-4 text-right tabular-nums">100.0%</td>
                <td className="py-2.5 font-normal text-[var(--viz-ink-2)]">
                  eval_300.jsonl (n=331)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="overflow-x-auto">
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="w-full min-w-[600px] sm:min-w-0 h-auto block"
              role="img"
              aria-label={`Query latency per stage p50 chart totaling ${totalP50.toFixed(
                1
              )} ms across embed, lex, ivf, rerank, and fuse.`}
            >
              {/* Vertical gridlines */}
              {LATENCY_GRID_TICKS.map((tick) => {
                const x = toX(tick);
                return (
                  <g key={tick}>
                    <line
                      x1={x}
                      y1={topPad - 4}
                      x2={x}
                      y2={axisY}
                      stroke={tick === 0 ? 'var(--viz-axis)' : 'var(--viz-grid)'}
                      strokeWidth="1"
                    />
                    <text
                      x={x}
                      y={axisY + 18}
                      textAnchor="middle"
                      fill="var(--viz-ink-2)"
                      fontSize="12"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {tick} ms
                    </text>
                  </g>
                );
              })}

              {/* Horizontal axis baseline */}
              <line
                x1={leftPad}
                y1={axisY}
                x2={svgW - rightPad}
                y2={axisY}
                stroke="var(--viz-axis)"
                strokeWidth="1"
              />

              {/* End-to-end p50 85.1 ms vertical marker */}
              <line
                x1={p50MarkerX}
                y1={topPad - 10}
                x2={p50MarkerX}
                y2={axisY}
                stroke="#ff6321"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <text
                x={p50MarkerX}
                y={topPad - 14}
                textAnchor="middle"
                fill="var(--viz-ink)"
                fontSize="12"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                p50 {totalP50.toFixed(1)} ms
              </text>

              {/* 5 Stage rows */}
              {timeline.stages.map((stage, idx) => {
                const yCenter = topPad + idx * rowStep + 14;
                const barY = yCenter - barH / 2;
                const barX = toX(stage.startMs);
                const barW = Math.max(4, toX(stage.endMs) - barX);
                const isActive = activeId === stage.id;

                return (
                  <g
                    key={stage.id}
                    tabIndex={0}
                    role="button"
                    aria-label={`Stage ${stage.label}: ${stage.ms.toFixed(
                      1
                    )} ms (${stage.sharePct.toFixed(1)}% of p50, ${stage.startMs.toFixed(
                      1
                    )} to ${stage.endMs.toFixed(1)} ms). ${stage.note}`}
                    onMouseEnter={() => setActiveId(stage.id)}
                    onMouseLeave={() => setActiveId(null)}
                    onFocus={() => setActiveId(stage.id)}
                    onBlur={() => setActiveId(null)}
                    className="cursor-pointer outline-none"
                  >
                    <rect
                      x={0}
                      y={yCenter - 17}
                      width={svgW}
                      height={34}
                      fill={isActive ? 'rgba(255,255,255,0.04)' : 'transparent'}
                      rx="3"
                    />

                    {/* Stage swatch + label */}
                    <rect
                      x={12}
                      y={yCenter - 5}
                      width={10}
                      height={10}
                      rx="2"
                      fill={`var(${stage.colorVar})`}
                    />
                    <text
                      x={30}
                      y={yCenter + 4}
                      fill={isActive ? '#ffffff' : 'var(--viz-ink)'}
                      fontSize="12"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {stage.label}
                    </text>

                    {/* Background guide track */}
                    <rect
                      x={leftPad}
                      y={barY}
                      width={plotW}
                      height={barH}
                      fill="rgba(255,255,255,0.04)"
                      rx="2"
                    />

                    {/* Stage span bar */}
                    <rect
                      x={barX}
                      y={barY}
                      width={barW}
                      height={barH}
                      fill={`var(${stage.colorVar})`}
                      opacity={activeId && !isActive ? 0.45 : 1}
                      rx="2"
                    />

                    {/* Right-aligned stage duration */}
                    <text
                      x={svgW - rightPad + 12}
                      y={yCenter + 4}
                      fill="var(--viz-ink)"
                      fontSize="12"
                      fontWeight="600"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {stage.ms.toFixed(1)} ms
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Accessible live tooltip readout */}
          <div
            role="status"
            aria-live="polite"
            className="min-h-[28px] px-3 py-1.5 rounded-[4px] border border-white/10 bg-[#111113] font-mono text-[12px] flex flex-wrap items-center justify-between gap-2"
          >
            {activeStage ? (
              <>
                <span className="inline-flex items-center gap-2 text-[var(--viz-ink)]">
                  <span
                    className="w-2.5 h-2.5 rounded-[2px] inline-block"
                    style={{ backgroundColor: `var(${activeStage.colorVar})` }}
                    aria-hidden="true"
                  />
                  <span>
                    {activeStage.label} · {activeStage.ms.toFixed(1)} ms (
                    {activeStage.sharePct.toFixed(1)}%) · window{' '}
                    {activeStage.startMs.toFixed(1)}–{activeStage.endMs.toFixed(1)} ms
                  </span>
                </span>
                <span className="text-[var(--viz-ink-2)]">{activeStage.note}</span>
              </>
            ) : (
              <span className="text-[var(--viz-ink-2)]">
                Focus or hover any stage row (embed, lex, ivf, rerank, fuse) to inspect timing breakdown.
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
