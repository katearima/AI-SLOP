import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, CircleCheck, FileWarning, Gauge, Scale, Play } from "lucide-react";
import { pathways, quizzes, getPathway, getQuiz } from "@/content/learn-registry";
import { getScenario } from "@/content";
import { resolveStep } from "@/lib/reading";
import type { PathwayStep } from "@/lib/types";

import { Container, cx } from "@/components/ui";
import { QuizRunner } from "@/components/QuizRunner";
import { HudHeader } from "@/components/learn/HudHeader";
import { Reveal } from "@/components/learn/Reveal";
import { toneForTrack, toneVars, fileNumber, type Tone } from "@/components/learn/tone";

const stepIcon: Record<PathwayStep["kind"], typeof BookOpen> = { reading: BookOpen, scenario: Play, quiz: CircleCheck, incident: FileWarning, forecast: Gauge, policy: Scale };
const stepChip: Record<PathwayStep["kind"], string> = {
  reading: "bg-[var(--tone-soft)] text-[var(--tone-ink)]",
  scenario: "bg-accent-soft text-accent-ink",
  quiz: "bg-green-soft text-green-ink",
  incident: "bg-coral-soft text-coral-ink",
  forecast: "bg-cyan-soft text-cyan-ink",
  policy: "bg-amber-soft text-amber-ink",
};

function pathwayTone(steps: PathwayStep[]): Tone {
  const firstReading = steps.find((st) => st.kind === "reading");
  const s = firstReading && getScenario(firstReading.id);
  return s ? toneForTrack(s.track) : "violet";
}

export function generateStaticParams() {
  return [...pathways.map((p) => ({ id: p.id })), ...quizzes.map((q) => ({ id: q.id }))];
}

export async function generateMetadata({ params }: PageProps<"/learn/[id]">): Promise<Metadata> {
  const { id } = await params;
  const item = getPathway(id) ?? getQuiz(id);
  return item ? { title: item.title, description: item.description } : {};
}

export default async function LearnItemPage({ params }: PageProps<"/learn/[id]">) {
  const { id } = await params;
  const quiz = getQuiz(id);
  const pathway = getPathway(id);
  if (!quiz && !pathway) notFound();

  if (quiz) {
    const s = quiz.scenarioId ? getScenario(quiz.scenarioId) : undefined;
    const tone: Tone = s ? toneForTrack(s.track) : "lime";
    return (
      <div style={toneVars(tone)}>
        <HudHeader
          tone={tone}
          fileNo={fileNumber(quiz.id)}
          back={{ href: "/learn#quizzes", label: "All quizzes" }}
          meta={["self-check", `${quiz.questions.length} questions`, "scores stay on this device"]}
          title={quiz.title}
          lede={quiz.description}
        />
        <div className="relative isolate">
          <Container className="py-8 md:py-10">
            <QuizRunner quiz={quiz} />
            {s && (
              <Link href={`/learn/read/${s.id}`} className="brackets mt-8 flex items-center gap-3 rounded-2xl border border-line bg-elev p-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[var(--tone-soft)] text-[var(--tone-ink)]"><BookOpen className="size-4" aria-hidden /></span>
                <span className="flex-1"><span className="block font-mono text-xs text-ink-3">read up first</span><span className="font-medium">{s.title}</span></span>
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            )}
          </Container>
        </div>
      </div>
    );
  }

  const p = pathway!;
  const tone = pathwayTone(p.steps);
  const resolved = p.steps.map((st) => ({ st, r: resolveStep(st) }));
  const total = resolved.reduce((n, { r }) => n + (r?.minutes ?? 3), 0);
  const first = resolved.find(({ r }) => r)?.r;
  return (
    <div style={toneVars(tone)}>
      <HudHeader
        tone={tone}
        fileNo={fileNumber(p.id)}
        back={{ href: "/learn", label: "Learn" }}
        meta={["pathway", p.difficulty, `${p.steps.length} steps`, `~${total} min`]}
        title={p.title}
        lede={p.description}
      >
        {first && (
          <Link href={first.href} className="inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--tone)] px-5 font-medium text-[#0b0e13] shadow-[0_0_0_0_var(--tone)] transition-shadow hover:shadow-[0_0_24px_-4px_var(--tone)]">
            Start with step 1 <ArrowRight className="size-4" aria-hidden />
          </Link>
        )}
      </HudHeader>
      <div className="relative isolate">
        <Container wide className="grid gap-10 py-10 md:py-12 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div>
            <p className="font-mono text-xs text-[var(--tone-ink)]">sequence · {p.steps.length} steps</p>
            <ol className="relative mt-4 space-y-3">
              {/* signal line flowing down the timeline */}
              <svg aria-hidden className="absolute left-5 top-5 h-[calc(100%-2.5rem)] w-px overflow-visible" preserveAspectRatio="none">
                <line x1="0" y1="0" x2="0" y2="100%" stroke="var(--line-strong)" strokeWidth="1" />
                <line x1="0" y1="0" x2="0" y2="100%" stroke="var(--tone-ink)" strokeWidth="1.5" strokeDasharray="4 16" className="animate-dash" />
              </svg>
              {resolved.map(({ st, r }, i) => {
                const Icon = stepIcon[st.kind];
                return (
                  <li key={`${st.kind}-${st.id}`} className="relative flex gap-4">
                    <span className={cx("relative grid size-10 shrink-0 place-items-center rounded-xl border font-mono text-sm", i === 0 ? "border-[var(--tone-ink)] bg-[var(--tone-soft)] text-[var(--tone-ink)]" : "border-line bg-elev")}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {r ? (
                      <Link href={r.href} className="brackets group flex flex-1 items-start gap-3 rounded-2xl border border-line bg-elev/90 p-4 backdrop-blur transition-colors hover:border-[var(--tone-ink)]">
                        <span className={cx("grid size-9 shrink-0 place-items-center rounded-lg", stepChip[st.kind])}><Icon className="size-4" aria-hidden /></span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-mono text-xs text-ink-3">{r.label.toLowerCase()}{r.minutes ? ` · ${r.minutes} min` : ""}</span>
                          <span className="mt-0.5 flex items-center gap-1.5 font-display text-lg font-medium leading-snug tracking-tight group-hover:text-[var(--tone-ink)]">{r.title} <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden /></span>
                          <span className="mt-0.5 block text-[0.95rem] text-ink-2">{st.note}</span>
                        </span>
                      </Link>
                    ) : (
                      <div className="flex-1 rounded-2xl border border-dashed border-line p-4 text-ink-3">Coming soon · {st.note}</div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Reveal className="overflow-hidden rounded-2xl border border-black/80 bg-[#0b0e13] text-[#e8ebf1] shadow-card">
              <div className="border-b border-white/10 px-4 py-2 font-mono text-[0.7rem] text-[#8b93a3]"><span className="caret">objectives · on completion</span></div>
              <ul className="space-y-3 p-4">
                {p.outcomes.map((o, i) => (
                  <li key={o} className="type-line flex gap-3 leading-relaxed" style={{ ["--i" as string]: i }}>
                    <span aria-hidden className="font-mono text-sm leading-[1.7] text-[var(--tone)]">&gt;</span>{o}
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </Container>
      </div>
    </div>
  );
}
