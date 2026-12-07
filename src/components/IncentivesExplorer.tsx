"use client";

import { useMemo, useState } from "react";
import { cx } from "@/components/ui";

/**
 * Interactive module: "Why do AI companies release models?"
 * Users select the incentives they think matter most; the chart shows how
 * well each release strategy serves those incentives. Scores are an
 * editorial, qualitative judgement (0–3) — labelled as such in the UI.
 */

const strategies = [
  { id: "open", label: "Open weights", color: "var(--accent)" },
  { id: "staged", label: "Staged release", color: "var(--green)" },
  { id: "api", label: "API only", color: "var(--amber)" },
  { id: "delay", label: "Delay", color: "var(--coral)" },
] as const;
type S = (typeof strategies)[number]["id"];

const incentives: { id: string; label: string; explain: string; scores: Record<S, number> }[] = [
  { id: "transparency", label: "Research transparency", explain: "Others can inspect, reproduce and study the model.", scores: { open: 3, staged: 2, api: 0, delay: 1 } },
  { id: "evaluation", label: "Independent safety evaluation", explain: "Outside experts can test for failures internal teams miss.", scores: { open: 3, staged: 3, api: 1, delay: 2 } },
  { id: "innovation", label: "Downstream innovation", explain: "More people can build products and research on top of it.", scores: { open: 3, staged: 1, api: 2, delay: 0 } },
  { id: "customisation", label: "Customisation", explain: "Users can fine-tune the model for their own needs.", scores: { open: 3, staged: 2, api: 1, delay: 0 } },
  { id: "access", label: "Accessibility & self-hosting", explain: "Lower cost; usable offline or with sensitive data.", scores: { open: 3, staged: 1, api: 1, delay: 0 } },
  { id: "feedback", label: "Real-world feedback", explain: "Deployment reveals behaviour that lab tests don't.", scores: { open: 2, staged: 2, api: 3, delay: 0 } },
  { id: "ecosystem", label: "Developer ecosystem growth", explain: "A community forms around the model and its tools.", scores: { open: 3, staged: 1, api: 2, delay: 0 } },
  { id: "competition", label: "Competitive position", explain: "Shipping first, or undercutting rivals' paid models.", scores: { open: 2, staged: 1, api: 3, delay: 0 } },
  { id: "business", label: "Hosting & inference revenue", explain: "Charging for access to the model as a service.", scores: { open: 1, staged: 1, api: 3, delay: 0 } },
  { id: "influence", label: "Strategic influence", explain: "Setting standards others build on — commercially or geopolitically.", scores: { open: 3, staged: 1, api: 2, delay: 1 } },
  { id: "control", label: "Ability to monitor and revoke", explain: "Detecting misuse and withdrawing access if needed.", scores: { open: 0, staged: 1, api: 3, delay: 3 } },
  { id: "caution", label: "Time to understand risks", explain: "Characterising dangerous capabilities before wide release.", scores: { open: 0, staged: 2, api: 1, delay: 3 } },
];

export function IncentivesExplorer() {
  const [selected, setSelected] = useState<string[]>(["evaluation", "innovation", "control"]);
  const totals = useMemo(() => {
    const t: Record<S, number> = { open: 0, staged: 0, api: 0, delay: 0 };
    for (const inc of incentives) if (selected.includes(inc.id)) for (const s of strategies) t[s.id] += inc.scores[s.id];
    return t;
  }, [selected]);
  const max = Math.max(1, selected.length * 3);
  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr]">
      <fieldset>
        <legend className="font-display text-lg font-semibold">Which incentives matter most to you?</legend>
        <p className="mt-1 text-sm text-ink-2">Select any number. Each one pulls toward different release strategies.</p>
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {incentives.map((inc) => {
            const on = selected.includes(inc.id);
            return (
              <li key={inc.id}>
                <label className={cx("flex h-full cursor-pointer gap-3 rounded-2xl border p-3.5 transition-colors", on ? "border-ink bg-elev" : "border-line hover:border-line-strong")}>
                  <input type="checkbox" checked={on} onChange={() => toggle(inc.id)} className="mt-1 size-4 shrink-0 accent-[var(--accent)]" />
                  <span>
                    <span className="block font-medium leading-snug">{inc.label}</span>
                    <span className="mt-0.5 block text-sm leading-snug text-ink-2">{inc.explain}</span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>
      <div className="lg:sticky lg:top-24 lg:self-start">
        <figure className="rounded-[22px] border border-line bg-elev p-6">
          <figcaption className="font-display text-lg font-semibold">How well each strategy serves your selection</figcaption>
          <ul className="mt-6 space-y-5" aria-live="polite">
            {strategies.map((s) => {
              const v = totals[s.id];
              const pct = selected.length ? Math.round((v / max) * 100) : 0;
              return (
                <li key={s.id}>
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="font-semibold">{s.label}</span>
                    <span className="tabular-nums text-ink-2">{selected.length ? `${pct}%` : "—"}</span>
                  </div>
                  <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-ink/[0.07]" aria-hidden>
                    <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${pct}%`, background: s.color }} />
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-ink-3">
            Scores are an editorial, qualitative judgement (0–3 per incentive) to illustrate trade-offs — not measured data. Reasonable people would score some of these differently. Notice that no strategy wins on every incentive.
          </p>
        </figure>
      </div>
    </div>
  );
}
