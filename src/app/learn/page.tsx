import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CircleCheck, FileText, Play, Sparkles } from "lucide-react";
import { pathways, quizzes } from "@/content/learn-registry";
import { scenarios, getScenario } from "@/content";
import { AGENTS_REPORT_FAILURES_DECK } from "@/content/scenarios/agents-report-failures";
import { Container, StatusBadge } from "@/components/ui";
import { HowTo } from "@/components/HowTo";
import { HudHeader } from "@/components/learn/HudHeader";
import { toneForTrack, toneVars } from "@/components/learn/tone";
import { readingMinutes, resolveStep } from "@/lib/reading";

export const metadata: Metadata = { title: "Learn", description: "Short readings, guided pathways and quizzes on AI safety, policy and everyday AI." };

const trackLabel: Record<string, string> = {
  life: "AI in your life",
  decision: "Decisions about AI",
  investigation: "Investigations",
  futures: "AI futures",
};

/** The newest learning material, pinned to the top of the page so it is easy to find. */
const NEW_READING_ID = "agents-report-failures";

export default function LearnPage() {
  const newReading = getScenario(NEW_READING_ID);
  const newQuiz = quizzes.find((q) => q.scenarioId === NEW_READING_ID);
  const groups = Object.entries(trackLabel)
    .map(([track, label]) => ({ track, label, list: scenarios.filter((s) => s.track === track) }))
    .filter((g) => g.list.length > 0);

  return (
    <>
      <HudHeader
        tone="violet"
        fileNo="LR-0001"
        meta={["learning archive", `${scenarios.length} readings`, `${pathways.length} pathways`, `${quizzes.length} quizzes`]}
        title="Learn by reading"
        lede="Short, sourced readings you can finish in a few minutes. Follow a pathway to read them in a sensible order, then check yourself with a quiz."
      >
        <div className="flex flex-wrap gap-3">
          <a href="#pathways" className="inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--tone)] px-5 font-medium text-[#0b0e13] transition-shadow hover:shadow-[0_0_24px_-4px_var(--tone)]">Choose a pathway <ArrowRight className="size-4" aria-hidden /></a>
          <a href="#readings" className="inline-flex h-11 items-center rounded-xl border border-white/25 px-5 font-medium text-white hover:border-white">Browse all readings</a>
        </div>
      </HudHeader>
      <div className="relative isolate" style={toneVars("violet")}>
      <Container wide className="pt-6">
        <HowTo
          steps={[
            { title: "Pick a pathway", text: "Or open any single reading below." },
            { title: "Read, at your pace", text: "Every fact links to its source." },
            { title: "Check yourself", text: "Short quizzes explain every answer." },
          ]}
        />
      </Container>

      <section id="pathways" className="scroll-mt-20 py-8 md:py-10">
        <Container wide>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-2xl tracking-tight">Guided pathways</h2>
            <p className="text-sm text-ink-2">Readings, cases and quizzes in order.</p>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {pathways.map((p) => {
              const mins = p.steps.reduce((n, st) => n + (resolveStep(st)?.minutes ?? 3), 0);
              const reads = p.steps.filter((st) => st.kind === "reading").length;
              return (
                <Link key={p.id} href={`/learn/${p.id}`} className="brackets group flex flex-col rounded-2xl border border-line bg-elev p-5 transition-colors hover:border-line-strong">
                  <span className="font-mono text-xs text-ink-3">{p.difficulty} · {p.steps.length} steps · ~{mins} min</span>
                  <h3 className="mt-2 font-display text-xl font-medium tracking-tight">{p.title}</h3>
                  <p className="mt-1.5 flex-1 leading-relaxed text-ink-2">{p.description}</p>
                  <span className="mt-4 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 font-medium text-accent-ink">Start pathway <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
                    <span className="font-mono text-xs text-ink-3">{reads} readings</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <section id="readings" className="scroll-mt-20 border-t border-line py-8 md:py-10">
        <Container wide>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-2xl tracking-tight">All readings</h2>
            <p className="text-sm text-ink-2">{scenarios.length} readings · each one also has an interactive version</p>
          </div>
          <div className="mt-5 grid gap-x-8 gap-y-6 md:grid-cols-2">
            {groups.map((g) => (
              <section key={g.track} aria-labelledby={`rg-${g.track}`} style={toneVars(toneForTrack(g.track))}>
                <h3 id={`rg-${g.track}`} className="flex items-center gap-2 font-mono text-xs text-[var(--tone-ink)]"><span aria-hidden className="size-2 rounded-sm bg-[var(--tone)] shadow-[0_0_8px_var(--tone)]" />{g.label.toLowerCase()} · {g.list.length}</h3>
                <ul className="mt-2 divide-y divide-line rounded-xl border border-line bg-elev/85 px-3 backdrop-blur">
                  {g.list.map((s) => (
                    <li key={s.id}>
                      <Link href={`/learn/read/${s.id}`} className="group flex items-start gap-3 py-3">
                        <BookOpen className="mt-1 size-4 shrink-0 text-ink-3 group-hover:text-[var(--tone-ink)]" aria-hidden />
                        <span className="min-w-0 flex-1">
                          <span className="block font-medium leading-snug group-hover:text-[var(--tone-ink)]">{s.title}</span>
                          <span className="line-clamp-1 text-sm text-ink-2">{s.subtitle}</span>
                        </span>
                        <span className="flex shrink-0 flex-col items-end gap-1">
                          <span className="font-mono text-xs text-ink-3">{readingMinutes(s)} min</span>
                          <StatusBadge status={s.status} className="hidden sm:inline-flex" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </section>

      <section id="quizzes" className="scroll-mt-20 border-t border-line py-8 md:py-10">
        <Container wide>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-2xl tracking-tight">Check your understanding</h2>
            <p className="text-sm text-ink-2">Scores stay on this device.</p>
          </div>
          <ul className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {quizzes.map((q) => (
              <li key={q.id}>
                <Link href={`/learn/${q.id}`} className="group flex h-full items-center gap-3 rounded-2xl border border-line bg-elev p-4 hover:border-ink">
                  <CircleCheck className="size-5 shrink-0 text-ink-3 group-hover:text-accent-ink" aria-hidden />
                  <span className="flex-1"><span className="block font-medium leading-snug">{q.title}</span><span className="font-mono text-xs text-ink-3">{q.questions.length} questions</span></span>
                  <ArrowRight className="size-4 shrink-0" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      </div>
    </>
  );
}
