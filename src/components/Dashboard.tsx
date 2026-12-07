"use client";

import Link from "next/link";
import { ArrowRight, Bookmark, BookOpen, CheckCircle2, Download, Trash2 } from "lucide-react";
import type { Scenario } from "@/lib/types";
import { Button, Container, EmptyState, LinkButton, cx, formatDate } from "@/components/ui";
import { useJournal, useProfile, useProgress, useQuizResults, useSaved } from "@/lib/store/hooks";
import { clearAll, exportAll } from "@/lib/store/local";
import { RoleCards } from "@/components/RoleCards";
import { HudHeader } from "@/components/learn/HudHeader";

type Lite = Pick<Scenario, "id" | "title" | "track">;

function Panel({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={cx("rounded-[22px] border border-line bg-elev p-6", className)}>
      <h2 className="font-display text-xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function Dashboard({ scenarios, quizTitles }: { scenarios: Lite[]; quizTitles: Record<string, string> }) {
  const [profile, , hydrated] = useProfile();
  const [progress] = useProgress();
  const { saved } = useSaved();
  const [journal] = useJournal();
  const [quiz] = useQuizResults();
  const byId = Object.fromEntries(scenarios.map((s) => [s.id, s]));

  if (!hydrated) return <Container wide className="py-20 text-ink-3">Loading your dashboard…</Container>;
  if (!profile.role) {
    return (
      <Container wide className="py-14">
        <h1 className="font-display text-display font-semibold tracking-tight">Choose a role to set up your dashboard</h1>
        <div className="mt-8"><RoleCards onDone={() => {}} /></div>
      </Container>
    );
  }

  const started = Object.entries(progress).filter(([id]) => byId[id]);
  const completed = started.filter(([, p]) => p.completed);
  const exportData = () => {
    const blob = new Blob([JSON.stringify(exportAll(), null, 2)], { type: "application/json" });
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: "ai-reality-lab-data.json" });
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const roleName = { student: "Student", educator: "Educator", researcher: "Researcher", guest: "Guest" }[profile.role];

  return (
    <>
      <HudHeader
        tone="violet"
        fileNo="YOU-0000"
        eyebrow={`${roleName.toLowerCase()} dashboard`}
        meta={["stored only in this browser"]}
        title={`Welcome back${profile.displayName ? `, ${profile.displayName}` : ""}.`}
        lede="Pick up where you left off, revisit your saved items and reflections, or export your data."
        size="md"
        animate={false}
        aside={
          <dl className="grid grid-cols-3 gap-3">
            {[["started", started.length], ["completed", completed.length], ["endings found", started.reduce((n, [, p]) => n + p.endings.length, 0)]].map(([k, v]) => (
              <div key={k as string} className="rounded-xl border border-white/15 bg-white/[0.04] p-3">
                <dt className="font-mono text-[0.7rem] text-[var(--hud-dim)]">{k}</dt>
                <dd className="mt-1 font-display text-3xl tabular-nums text-white">{v}</dd>
              </div>
            ))}
          </dl>
        }
      />
      <Container wide className="grid gap-5 py-12 lg:grid-cols-3">
        {profile.role === "educator" && (
          <Panel title="Your classrooms" className="lg:col-span-3 bg-accent-soft border-transparent">
            <p className="text-ink-2">Create classrooms, share join codes, assign scenarios and run group simulations.</p>
            <LinkButton href="/educators" className="mt-4">Open educator tools <ArrowRight className="size-4" aria-hidden /></LinkButton>
          </Panel>
        )}
        {profile.role === "researcher" && (
          <Panel title="Research workspace" className="lg:col-span-3 bg-accent-soft border-transparent">
            <p className="text-ink-2">Compare scenarios side by side, export structured data and keep private notes and hypotheses.</p>
            <LinkButton href="/research" className="mt-4">Open research tools <ArrowRight className="size-4" aria-hidden /></LinkButton>
          </Panel>
        )}
        <Panel title="Continue where you left off" className="lg:col-span-2">
          {started.length ? (
            <ul className="divide-y divide-line">
              {started.sort((a, b) => b[1].updatedAt.localeCompare(a[1].updatedAt)).map(([id, p]) => (
                <li key={id} className="flex items-center justify-between gap-4 py-3">
                  <span>
                    <Link href={`/scenarios/${id}`} className="font-semibold hover:text-accent-ink">{byId[id].title}</Link>
                    <span className="block text-sm text-ink-3">{p.completed ? <><CheckCircle2 className="inline size-3.5 text-green-ink" aria-hidden /> Completed</> : `${p.path.length} steps in`} · {p.endings.length} ending{p.endings.length === 1 ? "" : "s"} found · {formatDate(p.updatedAt)}</span>
                  </span>
                  <LinkButton href={`/scenarios/${id}`} size="sm" variant="secondary">{p.completed ? "Explore another path" : "Resume"}</LinkButton>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="No scenarios started yet" action={<LinkButton href="/scenarios" size="sm">Browse scenarios</LinkButton>}>Pick any scenario; your path saves automatically.</EmptyState>
          )}
        </Panel>
        <Panel title="Saved">
          {saved.filter((k) => byId[k.replace("scenario:", "")]).length ? (
            <ul className="space-y-2">
              {saved.map((k) => k.replace("scenario:", "")).filter((id) => byId[id]).map((id) => (
                <li key={id}><Link href={`/scenarios/${id}`} className="flex items-center gap-2 hover:text-accent-ink"><Bookmark className="size-4 shrink-0" aria-hidden />{byId[id].title}</Link></li>
              ))}
            </ul>
          ) : <p className="text-ink-2">Bookmark scenarios to find them here.</p>}
        </Panel>
        <Panel title="Reflection journal" className="lg:col-span-2">
          {journal.length ? (
            <ul className="space-y-4">
              {journal.slice(0, 6).map((j) => (
                <li key={j.id} className="border-l-2 border-accent pl-4">
                  <p className="text-sm text-ink-3">{formatDate(j.date)}{j.scenarioId && byId[j.scenarioId] ? ` · ${byId[j.scenarioId].title}` : ""}</p>
                  <p className="font-medium">{j.prompt}</p>
                  <p className="mt-1 whitespace-pre-line text-ink-2">{j.text}</p>
                </li>
              ))}
            </ul>
          ) : <p className="text-ink-2">Reflections you write at the end of a scenario appear here. They never leave this device.</p>}
        </Panel>
        <Panel title="Quizzes">
          {Object.keys(quiz).length ? (
            <ul className="space-y-2">
              {Object.entries(quiz).map(([id, r]) => (
                <li key={id} className="flex justify-between gap-3"><Link href={`/learn/${id}`} className="hover:text-accent-ink">{quizTitles[id] ?? id}</Link><span className="font-semibold tabular-nums">{r.score}/{r.total}</span></li>
              ))}
            </ul>
          ) : <p className="text-ink-2"><Link href="/learn" className="inline-flex items-center gap-1 font-semibold text-accent-ink hover:underline"><BookOpen className="size-4" aria-hidden />Try a quiz</Link></p>}
        </Panel>
        <Panel title="Your data" className="lg:col-span-3">
          <p className="max-w-2xl text-ink-2">Everything above is stored in this browser only. Export it as JSON or delete it.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button variant="secondary" size="sm" onClick={exportData}><Download className="size-4" aria-hidden /> Export my data</Button>
            <Button variant="secondary" size="sm" onClick={() => { if (confirm("Delete all progress, journal entries and notes stored in this browser? This cannot be undone.")) { clearAll(); location.reload(); } }}><Trash2 className="size-4" aria-hidden /> Delete my data</Button>
            <LinkButton href="/onboarding" variant="ghost" size="sm">Change role</LinkButton>
          </div>
        </Panel>
      </Container>
    </>
  );
}
