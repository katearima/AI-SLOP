"use client";

import { useState } from "react";
import { Download, Plus, Trash2 } from "lucide-react";
import { Button, EmptyState, formatDate } from "@/components/ui";
import { useResearchNotes, uid } from "@/lib/store/hooks";

export interface ScenarioRow { id: string; title: string; track: string; status: string; decisions: number; endings: number; paths: number; sources: number; stakeholders: number; lastReviewed: string }

export function ResearchWorkspace({ rows, dataset }: { rows: ScenarioRow[]; dataset: unknown }) {
  const [notes, setNotes] = useResearchNotes();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [sort, setSort] = useState<keyof ScenarioRow>("paths");
  const sorted = [...rows].sort((a, b) => (typeof a[sort] === "number" ? (b[sort] as number) - (a[sort] as number) : String(a[sort]).localeCompare(String(b[sort]))));

  const download = (name: string, text: string, type: string) => {
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([text], { type })), download: name });
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const csv = () => {
    const cols = Object.keys(rows[0]) as (keyof ScenarioRow)[];
    return [cols.join(","), ...rows.map((r) => cols.map((c) => `"${String(r[c]).replace(/"/g, '""')}"`).join(","))].join("\n");
  };
  const cols: [keyof ScenarioRow, string][] = [["title", "Scenario"], ["track", "Track"], ["status", "Evidence"], ["decisions", "Decisions"], ["endings", "Endings"], ["paths", "Paths"], ["stakeholders", "Stakeholders"], ["sources", "Sources"]];

  return (
    <div className="space-y-14">
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold tracking-tight">Scenario structure comparison</h2>
          <div className="flex gap-2">
            <Button size="sm" variant="secondary" onClick={() => download("scenarios.csv", csv(), "text/csv")}><Download className="size-4" aria-hidden /> CSV</Button>
            <Button size="sm" variant="secondary" onClick={() => download("scenarios.json", JSON.stringify(dataset, null, 2), "application/json")}><Download className="size-4" aria-hidden /> Full JSON</Button>
          </div>
        </div>
        <div className="mt-5 overflow-x-auto rounded-[22px] border border-line bg-elev">
          <table className="w-full min-w-[820px] text-left text-sm">
            <caption className="sr-only">Structural comparison of all scenarios; select a column header to sort</caption>
            <thead><tr className="border-b border-line">
              {cols.map(([k, l]) => (
                <th key={k} scope="col" aria-sort={sort === k ? (typeof rows[0]?.[k] === "number" ? "descending" : "ascending") : "none"} className="p-3">
                  <button type="button" onClick={() => setSort(k)} className="font-semibold hover:text-accent-ink">{l}{sort === k ? " ↓" : ""}</button>
                </th>
              ))}
            </tr></thead>
            <tbody>
              {sorted.map((r) => (
                <tr key={r.id} className="border-b border-line last:border-0">
                  <th scope="row" className="p-3 font-semibold"><a href={`/scenarios/${r.id}`} className="hover:text-accent-ink">{r.title}</a></th>
                  <td className="p-3 text-ink-2">{r.track}</td><td className="p-3 text-ink-2">{r.status}</td>
                  {(["decisions", "endings", "paths", "stakeholders", "sources"] as const).map((k) => <td key={k} className="p-3 tabular-nums">{r[k]}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section>
        <h2 className="font-display text-2xl font-semibold tracking-tight">Private notes</h2>
        <p className="mt-1 text-sm text-ink-3">Stored only in this browser. Never visible to other users.</p>
        <form className="mt-5 grid gap-3 rounded-[22px] border border-line bg-elev p-5" onSubmit={(e) => {
          e.preventDefault();
          if (!title.trim()) return;
          const now = new Date().toISOString();
          setNotes((n) => [{ id: uid("n-"), title: title.trim().slice(0, 120), body: body.slice(0, 5000), tags: [], createdAt: now, updatedAt: now }, ...n]);
          setTitle(""); setBody("");
        }}>
          <label className="text-sm font-semibold">Title<input value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={120} className="mt-1.5 h-11 w-full rounded-xl border border-line-strong bg-paper px-3 font-normal focus:border-ink focus:outline-none" /></label>
          <label className="text-sm font-semibold">Note<textarea value={body} onChange={(e) => setBody(e.target.value)} rows={4} maxLength={5000} className="mt-1.5 w-full rounded-xl border border-line-strong bg-paper p-3 font-normal focus:border-ink focus:outline-none" /></label>
          <div><Button type="submit" size="sm"><Plus className="size-4" aria-hidden /> Add note</Button></div>
        </form>
        <ul className="mt-5 space-y-3">
          {notes.map((n) => (
            <li key={n.id} className="rounded-2xl border border-line bg-elev p-5">
              <div className="flex items-start justify-between gap-3">
                <div><p className="font-semibold">{n.title}</p><p className="text-xs text-ink-3">{formatDate(n.createdAt)}</p></div>
                <button type="button" aria-label={`Delete note ${n.title}`} className="text-ink-3 hover:text-coral-ink" onClick={() => setNotes((all) => all.filter((x) => x.id !== n.id))}><Trash2 className="size-4" aria-hidden /></button>
              </div>
              {n.body && <p className="mt-2 whitespace-pre-line text-ink-2">{n.body}</p>}
            </li>
          ))}
          {!notes.length && <EmptyState title="No notes yet" />}
        </ul>
      </section>
    </div>
  );
}
