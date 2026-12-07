"use client";

import { useState } from "react";
import { Copy, Plus, Trash2, Users } from "lucide-react";
import { Button, EmptyState, cx, formatDate } from "@/components/ui";
import { useClassrooms, uid, classroomCode, type Classroom } from "@/lib/store/hooks";

const levels: Classroom["level"][] = ["middle-school", "high-school", "university", "adult"];
const levelName = (l: string) => l.replace("-", " ").replace(/^\w/, (c) => c.toUpperCase());

export function ClassroomManager({ scenarios }: { scenarios: { id: string; title: string }[] }) {
  const [classes, setClasses, hydrated] = useClassrooms();
  const [name, setName] = useState("");
  const [level, setLevel] = useState<Classroom["level"]>("high-school");
  const [copied, setCopied] = useState<string | null>(null);

  const create = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setClasses((c) => [{ id: uid("c-"), name: name.trim().slice(0, 80), code: classroomCode(), level, createdAt: new Date().toISOString(), students: [], assignments: [] }, ...c]);
    setName("");
  };
  const update = (id: string, fn: (c: Classroom) => Classroom) => setClasses((all) => all.map((c) => (c.id === id ? fn(c) : c)));

  if (!hydrated) return <p className="text-ink-3">Loading classrooms…</p>;
  return (
    <div className="space-y-6">
      <form onSubmit={create} className="flex flex-col gap-3 rounded-[22px] border border-line bg-elev p-5 sm:flex-row sm:items-end">
        <label className="flex-1 text-sm font-semibold">Classroom name
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={80} required placeholder="e.g. Year 11 Ethics" className="mt-1.5 h-11 w-full rounded-xl border border-line-strong bg-paper px-3 font-normal focus:border-ink focus:outline-none" />
        </label>
        <label className="text-sm font-semibold">Level
          <select value={level} onChange={(e) => setLevel(e.target.value as Classroom["level"])} className="mt-1.5 h-11 w-full rounded-xl border border-line-strong bg-paper px-3 font-normal sm:w-44">
            {levels.map((l) => <option key={l} value={l}>{levelName(l)}</option>)}
          </select>
        </label>
        <Button type="submit"><Plus className="size-4" aria-hidden /> Create</Button>
      </form>
      {!classes.length && <EmptyState title="No classrooms yet">Create one to get a join code. Students join with an alias — no names or emails needed.</EmptyState>}
      {classes.map((c) => (
        <article key={c.id} className="rounded-[22px] border border-line bg-elev p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-xl font-semibold">{c.name}</h3>
              <p className="text-sm text-ink-3">{levelName(c.level)} · created {formatDate(c.createdAt)} · <Users className="inline size-3.5" aria-hidden /> {c.students.length} students</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-xl bg-paper-2 px-3 py-2 font-mono text-lg font-semibold tracking-[0.2em]" aria-label={`Join code ${c.code.split("").join(" ")}`}>{c.code}</span>
              <Button size="sm" variant="secondary" onClick={() => { navigator.clipboard?.writeText(c.code); setCopied(c.id); setTimeout(() => setCopied(null), 1500); }}><Copy className="size-4" aria-hidden />{copied === c.id ? "Copied" : "Copy"}</Button>
              <Button size="sm" variant="ghost" aria-label={`Delete ${c.name}`} onClick={() => confirm(`Delete classroom “${c.name}”? This cannot be undone.`) && setClasses((all) => all.filter((x) => x.id !== c.id))}><Trash2 className="size-4" aria-hidden /></Button>
            </div>
          </div>
          <div className="mt-5">
            <h4 className="text-sm font-semibold">Assignments</h4>
            <ul className="mt-2 space-y-1.5">
              {c.assignments.map((a) => (
                <li key={a.id} className="flex items-center justify-between gap-3 rounded-xl bg-paper-2 px-3 py-2 text-sm">
                  <span><strong>{a.title}</strong> <span className={cx("ml-2 rounded-full px-2 py-0.5 text-xs", a.mode === "group" ? "bg-amber-soft text-amber-ink" : "bg-accent-soft text-accent-ink")}>{a.mode}</span></span>
                  <button type="button" className="text-ink-3 hover:text-coral-ink" aria-label={`Remove ${a.title}`} onClick={() => update(c.id, (x) => ({ ...x, assignments: x.assignments.filter((y) => y.id !== a.id) }))}><Trash2 className="size-4" aria-hidden /></button>
                </li>
              ))}
              {!c.assignments.length && <li className="text-sm text-ink-3">None yet.</li>}
            </ul>
            <form className="mt-3 flex flex-wrap gap-2" onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const s = scenarios.find((x) => x.id === f.get("scenario"));
              if (!s) return;
              const mode = f.get("mode") === "group" ? "group" : "individual";
              update(c.id, (x) => ({ ...x, assignments: [...x.assignments, { id: uid("a-"), scenarioId: s.id, title: s.title, mode, createdAt: new Date().toISOString() }] }));
            }}>
              <label className="sr-only" htmlFor={`s-${c.id}`}>Scenario</label>
              <select id={`s-${c.id}`} name="scenario" className="h-10 min-w-0 flex-1 rounded-xl border border-line-strong bg-paper px-3 text-sm">
                {scenarios.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
              </select>
              <label className="sr-only" htmlFor={`m-${c.id}`}>Mode</label>
              <select id={`m-${c.id}`} name="mode" className="h-10 rounded-xl border border-line-strong bg-paper px-3 text-sm">
                <option value="individual">Individual</option>
                <option value="group">Group simulation</option>
              </select>
              <Button type="submit" size="sm" variant="secondary">Assign</Button>
            </form>
          </div>
          <p className="mt-5 text-xs text-ink-3">Privacy: you see aggregate completion only. Individual journals and reflections are never shared with educators.</p>
        </article>
      ))}
    </div>
  );
}
