"use client";

import { Bar, BarChart, CartesianGrid, ErrorBar, LabelList, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { ChapterChart as Chart } from "@/lib/types";

/**
 * Small percentage charts for reading chapters.
 *
 * Colour: a chart with one highlighted series uses the accent (plus grey for a
 * "before" series); a chart comparing entities uses the fixed series slots in
 * order, unless a series names its colour. Values are always available (labels,
 * tooltip and the table) because some series colours are under 3:1 on the light
 * surface.
 */

const AXIS = { fill: "var(--ink-3)", fontSize: 12 };
const pct = (v: number) => `${v}%`;
const round = (v: number) => Math.round(v);
const NAMED_COLOR = { blue: "var(--series-1)", yellow: "var(--series-yellow)", red: "var(--series-red)" } as const;

/** 95% Wilson score interval for k successes out of n, in percent. */
export function wilson(k: number, n: number, z = 1.959964): [number, number] {
  const p = k / n;
  const d = 1 + (z * z) / n;
  const centre = (p + (z * z) / (2 * n)) / d;
  const half = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / d;
  return [Math.max(0, centre - half) * 100, Math.min(1, centre + half) * 100];
}

/** Number of runs behind a percentage, when the chart says how many runs each value is from. */
const runsOf = (v: number, n: number) => Math.round((v / 100) * n);

function seriesColors(chart: Chart) {
  const highlighted = chart.series.filter((s) => !s.muted).length;
  let slot = 0;
  return chart.series.map((s) => {
    if (s.color) return NAMED_COLOR[s.color];
    if (s.muted) return "var(--series-muted)";
    if (highlighted === 1) return "var(--accent)";
    slot += 1;
    return `var(--series-${slot})`;
  });
}

function Legend({ chart, colors }: { chart: Chart; colors: string[] }) {
  if (chart.series.length < 2) return null;
  return (
    <div className="mt-2 text-sm text-ink-2">
      {chart.legendTitle && <p className="text-ink-3">{chart.legendTitle}</p>}
      <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
        {chart.series.map((s, i) => (
          <li key={s.name} className="flex items-center gap-1.5">
            {chart.kind === "line" ? (
              <span aria-hidden className="relative h-0.5 w-4 rounded-full" style={{ background: colors[i] }}>
                <span className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: colors[i] }} />
              </span>
            ) : (
              <span aria-hidden className="size-2.5 rounded-[3px]" style={{ background: colors[i] }} />
            )}
            {s.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

type TipEntry = { name?: string | number; value?: unknown; color?: string };

function TooltipBox({ active, label, payload, approximate, runs }: { active?: boolean; label?: string | number; payload?: readonly TipEntry[]; approximate?: boolean; runs?: number }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-line bg-elev px-3 py-2 text-sm shadow-[var(--shadow-soft)]">
      <p className="font-medium text-ink">{label}</p>
      <ul className="mt-1 space-y-0.5">
        {payload.map((p) => {
          const v = Number(p.value);
          return (
            <li key={String(p.name)} className="flex items-center gap-2 text-ink-2">
              <span aria-hidden className="size-2 rounded-full" style={{ background: p.color }} />
              <span className="flex-1">{p.name}</span>
              <span className="font-medium tabular-nums text-ink">
                {approximate ? "≈ " : ""}{round(v)}%
                {runs ? <span className="font-normal text-ink-3"> ({runsOf(v, runs)} of {runs})</span> : null}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function summary(chart: Chart) {
  return chart.series
    .map((s) => `${chart.series.length > 1 ? `${s.name}: ` : ""}${chart.categories.map((c, i) => `${c} ${chart.approximate ? "about " : ""}${round(s.values[i])}%`).join(", ")}`)
    .join("; ");
}

const errKey = (name: string) => `${name}__ci`;

export function ChapterChart({ chart }: { chart: Chart }) {
  const colors = seriesColors(chart);
  const { runs } = chart;
  const data = chart.categories.map((c, i) => {
    const row: Record<string, string | number | [number, number]> = { category: c };
    for (const s of chart.series) {
      const v = s.values[i];
      row[s.name] = v;
      if (runs) {
        const [lo, hi] = wilson(runsOf(v, runs), runs);
        row[errKey(s.name)] = [v - lo, hi - v];
      }
    }
    return row;
  });
  const barSize = chart.series.length > 1 ? 16 : 22;
  // Room for the longest category label (~8px a character at 12px, plus tick padding), capped so bars keep most of the width.
  const labelWidth = Math.min(160, Math.max(72, ...chart.categories.map((c) => c.length * 8 + 24)));
  const barHeight = Math.max(160, chart.categories.length * (chart.series.length * (barSize + 2) + 22) + 36);
  const height = chart.kind === "line" ? 220 : chart.kind === "column" ? 320 : barHeight;
  const tip = (p: { active?: boolean; label?: string | number; payload?: readonly TipEntry[] }) => <TooltipBox {...p} approximate={chart.approximate} runs={runs} />;
  const yTitle = chart.valueLabel ? { value: chart.valueLabel, angle: -90, position: "insideLeft" as const, offset: 18, dy: 0, style: { textAnchor: "middle" as const }, fill: "var(--ink-3)", fontSize: 12 } : undefined;

  return (
    <figure className="rounded-2xl border border-line bg-elev p-4">
      <figcaption>
        <p className="font-medium leading-snug text-ink">{chart.title}</p>
      </figcaption>
      <Legend chart={chart} colors={colors} />
      <div className="mt-3" role="img" aria-label={`${chart.title}. ${summary(chart)}.`} style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          {chart.kind === "line" ? (
            <LineChart data={data} margin={{ top: 8, right: 16, bottom: chart.categoryLabel ? 18 : 0, left: -14 }}>
              <CartesianGrid stroke="var(--line)" vertical={false} />
              <XAxis
                dataKey="category"
                tick={AXIS}
                stroke="var(--line-strong)"
                tickLine={false}
                interval={0}
                padding={{ left: 16, right: 16 }}
                label={chart.categoryLabel ? { value: chart.categoryLabel, position: "insideBottom", offset: -12, fill: "var(--ink-3)", fontSize: 12 } : undefined}
              />
              <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tickFormatter={pct} tick={AXIS} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ stroke: "var(--line-strong)" }} content={tip} />
              {chart.series.map((s, i) => (
                <Line
                  key={s.name}
                  dataKey={s.name}
                  stroke={colors[i]}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  dot={{ r: 4, fill: colors[i], stroke: "var(--elev)", strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: colors[i], stroke: "var(--elev)", strokeWidth: 2 }}
                  isAnimationActive={false}
                />
              ))}
            </LineChart>
          ) : chart.kind === "column" ? (
            <BarChart data={data} barGap={2} barCategoryGap="18%" margin={{ top: 12, right: 8, bottom: chart.categoryLabel ? 22 : 4, left: chart.valueLabel ? 10 : -14 }}>
              <CartesianGrid stroke="var(--line)" vertical={false} />
              <XAxis
                dataKey="category"
                tick={{ ...AXIS, fill: "var(--ink-2)" }}
                stroke="var(--line-strong)"
                tickLine={false}
                interval={0}
                label={chart.categoryLabel ? { value: chart.categoryLabel, position: "insideBottom", offset: -16, fill: "var(--ink-3)", fontSize: 12 } : undefined}
              />
              <YAxis domain={[0, 100]} ticks={[0, 20, 40, 60, 80, 100]} tickFormatter={pct} tick={AXIS} axisLine={false} tickLine={false} label={yTitle} />
              <Tooltip cursor={{ fill: "var(--paper-2)" }} content={tip} />
              {chart.series.map((s, i) => (
                <Bar key={s.name} dataKey={s.name} fill={colors[i]} maxBarSize={24} radius={[4, 4, 0, 0]} isAnimationActive={false}>
                  {runs && <ErrorBar dataKey={errKey(s.name)} direction="y" width={6} stroke="var(--ink-2)" strokeWidth={1.25} />}
                  {/* A zero bar has no height, so say "0%" rather than leave a gap that looks like missing data. */}
                  <LabelList dataKey={s.name} position="top" offset={6} formatter={(v) => (Number(v) === 0 ? "0%" : "")} fill="var(--ink-3)" fontSize={11} />
                </Bar>
              ))}
            </BarChart>
          ) : (
            <BarChart data={data} layout="vertical" barGap={2} barCategoryGap={14} margin={{ top: 0, right: 44, bottom: 0, left: 0 }}>
              <CartesianGrid stroke="var(--line)" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tickFormatter={pct} tick={AXIS} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="category" tick={{ ...AXIS, fill: "var(--ink-2)" }} width={labelWidth} stroke="var(--line-strong)" tickLine={false} />
              <Tooltip cursor={{ fill: "var(--paper-2)" }} content={tip} />
              {chart.series.map((s, i) => (
                <Bar key={s.name} dataKey={s.name} fill={colors[i]} barSize={barSize} radius={[0, 4, 4, 0]} isAnimationActive={false}>
                  <LabelList dataKey={s.name} position="right" formatter={(v) => `${chart.approximate ? "≈" : ""}${round(Number(v))}%`} fill="var(--ink-2)" fontSize={12} />
                </Bar>
              ))}
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink-3">
        {chart.caption}
        {chart.approximate && " Values are read off the slide's chart, so they are approximate."}
      </p>
      <details className="mt-2 text-sm">
        <summary className="cursor-pointer text-accent-ink hover:underline">Show the numbers</summary>
        <div className="overflow-x-auto">
          <table className="mt-2 w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-line text-ink-3">
                <th scope="col" className="py-1.5 pr-3 font-medium">{chart.categoryLabel ?? ""}</th>
                {chart.series.map((s) => <th key={s.name} scope="col" className="py-1.5 pr-3 text-right font-medium">{chart.series.length > 1 ? s.name : "Value"}</th>)}
              </tr>
            </thead>
            <tbody>
              {chart.categories.map((c, i) => (
                <tr key={c} className="border-b border-line">
                  <th scope="row" className="py-1.5 pr-3 font-normal text-ink-2">{c}</th>
                  {chart.series.map((s) => (
                    <td key={s.name} className="py-1.5 pr-3 text-right tabular-nums">
                      {chart.approximate ? "≈ " : ""}{round(s.values[i])}%
                      {runs ? <span className="block text-xs text-ink-3">{runsOf(s.values[i], runs)} of {runs}</span> : null}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}

/** Lays out a chapter's charts: wide charts across the full width, the rest two side by side (an odd first one full width). */
export function ChapterCharts({ charts }: { charts: Chart[] }) {
  const narrow = charts.filter((c) => !c.wide);
  const full = (c: Chart) => c.wide || (narrow.length % 2 === 1 && narrow[0] === c);
  return (
    <div className="mt-6 grid gap-4 md:grid-cols-2">
      {charts.map((c) => (
        <div key={c.id} className={full(c) ? "md:col-span-2" : undefined}>
          <ChapterChart chart={c} />
        </div>
      ))}
    </div>
  );
}
