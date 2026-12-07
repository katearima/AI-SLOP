"use client";

import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Trash2 } from "lucide-react";
import { useMyForecasts } from "@/lib/store/hooks";
import { formatDate } from "@/components/ui";

/**
 * Lets a reader record their own probability estimate and update it over time.
 * Stored locally; clearly labelled as personal, not an expert or community forecast.
 */
export function MyEstimate({ forecastId }: { forecastId: string }) {
  const [all, setAll, hydrated] = useMyForecasts();
  const history = hydrated ? all[forecastId] ?? [] : [];
  const last = history[history.length - 1];
  const [value, setValue] = useState<number>(50);
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState("");

  const record = () => {
    const entry = { date: new Date().toISOString().slice(0, 10), value: value / 100, note: note.trim() };
    setAll((prev) => ({ ...prev, [forecastId]: [...(prev[forecastId] ?? []), entry] }));
    setNote("");
    setMsg(`Recorded your estimate of ${value}%.`);
  };

  const data = history.map((h, i) => ({ i: i + 1, date: h.date, pct: Math.round(h.value * 100) }));

  return (
    <section aria-labelledby="my-estimate" className="rounded-[24px] border border-line bg-elev p-6 sm:p-8">
      <p className="font-mono text-xs text-coral-ink">Your forecast</p>
      <h2 id="my-estimate" className="mt-2 font-display text-2xl font-semibold tracking-tight">Record your own estimate</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-2">
        Read the evidence, then commit to a number. Update it as indicators change — tracking your own forecast history is how calibration improves. Saved only in this browser.
      </p>
      <div className="mt-6">
        <label htmlFor="est" className="flex items-baseline justify-between text-sm font-semibold">
          Probability this resolves YES
          <span className="font-display text-3xl tabular-nums">{value}%</span>
        </label>
        <input id="est" type="range" min={1} max={99} value={value} onChange={(e) => setValue(Number(e.target.value))} className="mt-3 w-full accent-[var(--accent)]" />
        <div className="mt-1 flex justify-between text-xs text-ink-3">
          <span>Very unlikely</span>
          <span>Even odds</span>
          <span>Very likely</span>
        </div>
      </div>
      <label htmlFor="est-note" className="mt-5 block text-sm font-semibold">Why? (optional)</label>
      <textarea id="est-note" rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Which evidence or indicator moved you most?" className="mt-2 w-full rounded-xl border border-line bg-paper p-3 text-sm focus:border-ink focus:outline-none" />
      <button type="button" onClick={record} className="mt-4 inline-flex h-11 items-center rounded-full bg-ink px-5 font-display font-semibold text-paper hover:bg-accent-ink">
        {last ? "Update my estimate" : "Record my estimate"}
      </button>
      <p className="mt-2 text-sm text-green-ink" aria-live="polite">{msg}</p>

      {history.length > 0 && (
        <div className="mt-8 border-t border-line pt-6">
          <p className="font-display font-semibold">Your forecast history</p>
          {history.length > 1 && (
            <div className="mt-4 h-44" role="img" aria-label={`Line chart of your ${history.length} estimates, latest ${Math.round(last!.value * 100)}%`}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: -18 }}>
                  <CartesianGrid stroke="var(--line)" vertical={false} />
                  <XAxis dataKey="date" tick={{ fill: "var(--ink-3)", fontSize: 11 }} stroke="var(--line)" />
                  <YAxis domain={[0, 100]} tick={{ fill: "var(--ink-3)", fontSize: 11 }} stroke="var(--line)" unit="%" />
                  <Tooltip contentStyle={{ background: "var(--elev)", border: "1px solid var(--line)", borderRadius: 12 }} formatter={(v) => [`${v}%`, "Your estimate"]} />
                  <Line type="monotone" dataKey="pct" stroke="var(--accent)" strokeWidth={2.5} dot={{ r: 4, fill: "var(--accent)" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
          <ol className="mt-4 space-y-2 text-sm">
            {[...history].reverse().map((h, i) => (
              <li key={i} className="flex items-start justify-between gap-3 rounded-xl bg-paper-2 px-3 py-2">
                <span>
                  <strong className="tabular-nums">{Math.round(h.value * 100)}%</strong> <span className="text-ink-3">· {formatDate(h.date)}</span>
                  {h.note && <span className="mt-0.5 block text-ink-2">{h.note}</span>}
                </span>
              </li>
            ))}
          </ol>
          <button
            type="button"
            onClick={() => setAll((prev) => { const n = { ...prev }; delete n[forecastId]; return n; })}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-3 hover:text-coral-ink"
          >
            <Trash2 className="size-4" aria-hidden /> Clear my history
          </button>
        </div>
      )}
    </section>
  );
}
