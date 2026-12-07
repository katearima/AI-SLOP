"use client";

import { useState } from "react";
import type { PolicyOption } from "@/lib/types";
import { cx } from "@/components/ui";

const rows: { key: keyof PolicyOption; label: string }[] = [
  { key: "description", label: "What it means" },
  { key: "benefits", label: "Benefits" },
  { key: "costs", label: "Costs" },
  { key: "stakeholders", label: "Who is affected" },
  { key: "challenges", label: "Implementation challenges" },
  { key: "unintended", label: "Possible unintended consequences" },
  { key: "uncertainty", label: "Uncertainty" },
  { key: "precedents", label: "Relevant precedents" },
];

/** Side-by-side comparison of policy options; readers choose which options to compare. */
export function PolicyCompare({ options }: { options: PolicyOption[] }) {
  const [selected, setSelected] = useState<string[]>(options.slice(0, 3).map((o) => o.id));
  const shown = options.filter((o) => selected.includes(o.id));
  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? (s.length > 1 ? s.filter((x) => x !== id) : s) : [...s, id]));

  return (
    <div>
      <fieldset>
        <legend className="font-display text-xl font-medium">Compare the options side by side</legend>
        <p className="mt-1 text-sm text-ink-2">Tap an option to add or remove it. Each row asks the same question of every option.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {options.map((o) => {
            const on = selected.includes(o.id);
            return (
              <button
                key={o.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(o.id)}
                className={cx("h-10 rounded-lg border px-4 text-sm font-medium transition-colors", on ? "border-ink bg-ink text-paper" : "border-line-strong bg-elev hover:border-ink")}
              >
                {o.name}
              </button>
            );
          })}
        </div>
      </fieldset>
      <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-elev">
        <table className="w-full min-w-[720px] table-fixed text-left">
          <caption className="sr-only">Comparison of selected policy options</caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="w-48 p-5 font-mono text-xs font-normal text-ink-3">question</th>
              {shown.map((o) => (
                <th key={o.id} scope="col" className="p-5 font-display text-lg font-medium tracking-tight">{o.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key} className="border-b border-line align-top last:border-0">
                <th scope="row" className="p-5 text-sm font-medium">{r.label}</th>
                {shown.map((o) => {
                  const v = o[r.key];
                  return (
                    <td key={o.id} className="p-5 text-[0.95rem] leading-relaxed text-ink-2">
                      {Array.isArray(v) ? (
                        <ul className="space-y-1.5">
                          {v.map((x) => (
                            <li key={x} className="flex gap-2">
                              <span aria-hidden className="mt-2.5 size-1 shrink-0 rounded-full bg-ink-3" />
                              {x}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        String(v)
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
