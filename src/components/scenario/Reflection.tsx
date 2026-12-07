"use client";

import { useState } from "react";
import { Check, NotebookPen } from "lucide-react";
import { useJournal, uid } from "@/lib/store/hooks";

/** Reflection prompts. Answers are saved privately in this browser's journal. */
export function Reflection({ scenarioId, prompts }: { scenarioId: string; prompts: string[] }) {
  const [journal, setJournal] = useJournal();
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const [saved, setSaved] = useState<Record<number, boolean>>({});
  const existing = (prompt: string) => journal.filter((j) => j.scenarioId === scenarioId && j.prompt === prompt);

  return (
    <ol className="space-y-5">
      {prompts.map((p, i) => {
        const prior = existing(p);
        return (
          <li key={i} className="rounded-[22px] border border-line bg-elev p-6">
            <label htmlFor={`refl-${i}`} className="flex gap-3 font-display text-lg font-semibold leading-snug tracking-tight">
              <span className="font-serif text-2xl font-normal italic text-coral-ink">{i + 1}</span>
              {p}
            </label>
            <textarea
              id={`refl-${i}`}
              rows={3}
              value={drafts[i] ?? ""}
              onChange={(e) => {
                setDrafts((d) => ({ ...d, [i]: e.target.value }));
                setSaved((s) => ({ ...s, [i]: false }));
              }}
              placeholder="Write a few sentences about your reasoning…"
              className="mt-4 w-full resize-y rounded-xl border border-line bg-paper p-3 leading-relaxed placeholder:text-ink-3 focus:border-ink focus:outline-none"
            />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-ink-3">Saved only in this browser. Never shared unless you choose to export it.</p>
              <button
                type="button"
                disabled={!drafts[i]?.trim()}
                onClick={() => {
                  setJournal((j) => [{ id: uid("j"), date: new Date().toISOString(), scenarioId, prompt: p, text: drafts[i].trim() }, ...j]);
                  setDrafts((d) => ({ ...d, [i]: "" }));
                  setSaved((s) => ({ ...s, [i]: true }));
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-4 text-sm font-semibold text-paper hover:bg-accent-ink disabled:opacity-40"
              >
                {saved[i] ? <Check className="size-4" aria-hidden /> : <NotebookPen className="size-4" aria-hidden />}
                {saved[i] ? "Saved to journal" : "Save to journal"}
              </button>
            </div>
            {prior.length > 0 && (
              <details className="mt-4 text-sm">
                <summary className="cursor-pointer font-semibold text-ink-2">Your earlier answers ({prior.length})</summary>
                <ul className="mt-2 space-y-2">
                  {prior.map((e) => (
                    <li key={e.id} className="rounded-xl bg-paper-2 p-3 text-ink-2">
                      {e.text}
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </li>
        );
      })}
    </ol>
  );
}
