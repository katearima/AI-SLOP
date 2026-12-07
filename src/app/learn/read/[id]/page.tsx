import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Play } from "lucide-react";
import { scenarios, getScenario } from "@/content";
import { quizzes } from "@/content/learn-registry";
import { Container, StatusBadge, formatDate, cx } from "@/components/ui";
import { SourceList } from "@/components/Evidence";
import { ChapterCharts } from "@/components/ChapterChart";
import { Speak } from "@/components/Speak";
import { HudHeader } from "@/components/learn/HudHeader";
import { Reveal } from "@/components/learn/Reveal";
import { toneForTrack, toneLabel, toneVars, fileNumber } from "@/components/learn/tone";
import { readingMinutes, pathwayContext } from "@/lib/reading";

export function generateStaticParams() {
  return scenarios.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: PageProps<"/learn/read/[id]">): Promise<Metadata> {
  const { id } = await params;
  const s = getScenario(id);
  return s ? { title: `${s.title} (reading)`, description: s.subtitle } : {};
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function ReadingPage({ params }: PageProps<"/learn/read/[id]">) {
  const { id } = await params;
  const s = getScenario(id);
  if (!s) notFound();

  const tone = toneForTrack(s.track);
  const fileNo = fileNumber(s.id);
  const minutes = readingMinutes(s);
  const ctx = pathwayContext("reading", s.id);
  const quiz = quizzes.find((q) => q.scenarioId === s.id);
  const sourceNumber = (sid: string) => s.sources.findIndex((x) => x.id === sid) + 1;
  const listenText = s.chapters.flatMap((c) => [c.title, ...c.body, ...(c.points ?? [])]).join(". ");

  const toc = [
    ...s.chapters.map((c, i) => ({ id: c.id, n: pad(i + 1), title: c.title })),
    ...(s.stakeholders.length ? [{ id: "who", n: "··", title: "Who is affected" }] : []),
    ...(s.reflection.length ? [{ id: "think", n: "??", title: "Questions to think about" }] : []),
    { id: "sources", n: "[ ]", title: "Sources" },
  ];

  return (
    <article style={toneVars(tone)}>
      {/* reading progress, fixed to the very top of the window */}
      <div aria-hidden className="read-progress fixed inset-x-0 top-0 z-[70] h-[3px] bg-[var(--tone)] shadow-[0_0_10px_var(--tone)]" />

      <HudHeader
        tone={tone}
        fileNo={fileNo}
        back={ctx ? { href: `/learn/${ctx.pathway.id}`, label: ctx.pathway.title } : { href: "/learn#readings", label: "All readings" }}
        meta={[`reading · ${toneLabel(tone)}`, ...(ctx ? [`step ${ctx.index + 1}/${ctx.pathway.steps.length}`] : []), `${minutes} min`, `reviewed ${formatDate(s.lastReviewed)}`]}
        title={s.title}
        lede={s.subtitle}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-md bg-white px-2 py-0.5"><StatusBadge status={s.status} long /></span>
          <span className="[&_button]:border-white/25 [&_button]:text-white [&_button:hover]:border-white">
            <Speak text={listenText} label="Listen to this reading" />
          </span>
          <span className="font-mono text-xs text-[var(--hud-dim)]">{s.chapters.length} sections · {s.sources.length} sources</span>
        </div>
      </HudHeader>

      <div className="relative isolate">
        <Container wide className="grid gap-10 py-10 md:py-12 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_250px]">
          {/* Contents */}
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl border border-line bg-paper/80 p-4 backdrop-blur">
              <p className="font-mono text-xs text-ink-3">index</p>
              <ol className="mt-3 space-y-0.5">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="group flex gap-2.5 rounded-lg px-2 py-1.5 text-sm leading-snug text-ink-2 hover:bg-[var(--tone-soft)] hover:text-ink">
                      <span className="w-6 shrink-0 font-mono text-xs leading-5 text-[var(--tone-ink)]">{t.n}</span>
                      <span>{t.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="min-w-0 max-w-[70ch]">
            {s.objectives.length > 0 && (
              <section aria-labelledby="learn-title" className="relative overflow-hidden rounded-2xl border border-line bg-elev p-5 shadow-soft">
                <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-[var(--tone)]" />
                <p className="font-mono text-xs text-[var(--tone-ink)]">mission brief</p>
                <h2 id="learn-title" className="mt-1 font-display text-xl tracking-tight">After reading, you should be able to</h2>
                <ul className="mt-3 space-y-2 text-[0.97rem] leading-relaxed text-ink-2">
                  {s.objectives.map((o, i) => (
                    <li key={o} className="flex gap-3"><span className="mt-0.5 font-mono text-xs leading-6 text-[var(--tone-ink)]">{pad(i + 1)}</span>{o}</li>
                  ))}
                </ul>
              </section>
            )}

            {s.chapters.map((ch, ci) => (
              <section key={ch.id} id={ch.id} aria-labelledby={`${ch.id}-title`} className="relative mt-14 scroll-mt-24">
                {/* big outline index sitting in the gutter on wide screens */}
                <span aria-hidden className="numeral-outline pointer-events-none absolute -left-24 -top-3 hidden font-display text-[5.5rem] leading-none tracking-tighter opacity-60 2xl:block">{pad(ci + 1)}</span>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line pb-3">
                  <span className="font-mono text-xs text-[var(--tone-ink)]">§{pad(ci + 1)} / {pad(s.chapters.length)}</span>
                  {ch.status && <StatusBadge status={ch.status} />}
                </div>
                <h2 id={`${ch.id}-title`} className="mt-4 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] leading-tight tracking-[-0.03em] text-balance">{ch.title}</h2>
                <div className="prose-lab mt-4">
                  {ch.body.map((para, j) => (
                    <p key={j} className={cx(ci === 0 && j === 0 && "text-[1.25rem] leading-[1.6] text-ink")}>{para}</p>
                  ))}
                </div>
                {ch.points && ch.points.length > 0 && (
                  <Reveal className="mt-6 overflow-hidden rounded-xl border border-black/80 bg-[#0b0e13] text-[#e8ebf1] shadow-card">
                    <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 font-mono text-[0.7rem] text-[#8b93a3]">
                      <span className="caret">readout · key points</span>
                      <span>{ch.points.length} lines</span>
                    </div>
                    <ul className="space-y-2.5 p-4">
                      {ch.points.map((pt, i) => (
                        <li key={pt} className="type-line flex gap-3 leading-relaxed" style={{ ["--i" as string]: i }}>
                          <span aria-hidden className="font-mono text-sm leading-[1.7] text-[var(--tone)]">&gt;</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                )}
                {ch.charts && ch.charts.length > 0 && <ChapterCharts charts={ch.charts} />}
              {ch.sourceIds && ch.sourceIds.length > 0 && (
                  <p className="mt-3 font-mono text-xs text-ink-3">
                    evidence{" "}
                    {ch.sourceIds.filter((sid) => sourceNumber(sid) > 0).map((sid) => (
                      <a key={sid} href={`#src-${sid}`} className="mr-1 rounded bg-[var(--tone-soft)] px-1 text-[var(--tone-ink)] hover:underline">[{sourceNumber(sid)}]</a>
                    ))}
                  </p>
                )}
              </section>
            ))}

            {s.stakeholders.length > 0 && (
              <section id="who" aria-labelledby="who-title" className="mt-14 scroll-mt-24">
                <p className="border-b border-line pb-3 font-mono text-xs text-[var(--tone-ink)]">people in the frame</p>
                <h2 id="who-title" className="mt-4 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] tracking-[-0.03em]">Who is affected</h2>
                <Reveal as="ul" className="mt-5 grid gap-3 sm:grid-cols-2">
                  {s.stakeholders.map((p, i) => (
                    <li key={p.id} className="type-line rounded-xl border border-line bg-elev p-4" style={{ ["--i" as string]: i }}>
                      <p className="flex items-center justify-between gap-2 font-mono text-[0.7rem] text-ink-3">
                        <span>id-{pad(i + 1)}</span>
                        <span className="truncate">{p.role}</span>
                      </p>
                      <p className="mt-1.5 font-display text-lg font-medium">{p.name}</p>
                      <p className="mt-1 text-[0.95rem] leading-relaxed text-ink-2">{p.perspective}</p>
                    </li>
                  ))}
                </Reveal>
              </section>
            )}

            {s.reflection.length > 0 && (
              <section id="think" aria-labelledby="think-title" className="mt-14 scroll-mt-24 rounded-2xl border-2 border-dashed border-[var(--tone-ink)]/40 bg-[var(--tone-soft)]/50 p-5 sm:p-6">
                <p className="font-mono text-xs text-[var(--tone-ink)]">unresolved</p>
                <h2 id="think-title" className="caret mt-1 font-display text-2xl tracking-tight">Questions to think about</h2>
                <p className="mt-1 text-sm text-ink-2">There is no single right answer. Think them through, or discuss them with others.</p>
                <ol className="mt-4 space-y-3">
                  {s.reflection.map((q, i) => (
                    <li key={q} className="flex gap-3 text-[1.05rem] leading-relaxed"><span className="font-mono text-sm leading-7 text-[var(--tone-ink)]">Q{i + 1}</span>{q}</li>
                  ))}
                </ol>
              </section>
            )}

            {/* What next */}
            <section aria-labelledby="next-title" className="mt-12">
              <h2 id="next-title" className="font-mono text-xs text-ink-3">what next?</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {ctx?.next ? (
                  <Link href={ctx.next.href} className="hud-dark group relative flex flex-col overflow-hidden rounded-2xl border border-black p-5 sm:col-span-2">
                    <span className="font-mono text-xs text-[var(--hud-dim)]">next in {ctx.pathway.title} · {ctx.next.label.toLowerCase()}{ctx.next.minutes ? ` · ${ctx.next.minutes} min` : ""}</span>
                    <span className="mt-1 font-display text-2xl tracking-tight text-white">{ctx.next.title}</span>
                    <span className="mt-1 text-sm text-[#c3c9d4]">{ctx.next.note}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--tone)]">Continue <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
                  </Link>
                ) : quiz ? (
                  <Link href={`/learn/${quiz.id}`} className="hud-dark group relative flex flex-col overflow-hidden rounded-2xl border border-black p-5 sm:col-span-2">
                    <span className="font-mono text-xs text-[var(--hud-dim)]">check yourself · {quiz.questions.length} questions</span>
                    <span className="mt-1 font-display text-2xl tracking-tight text-white">{quiz.title}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--tone)]">Take the quiz <ArrowRight className="size-4" aria-hidden /></span>
                  </Link>
                ) : null}
                <Link href={`/scenarios/${s.id}`} className="brackets group flex items-start gap-3 rounded-2xl border border-line bg-elev p-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[var(--tone-soft)] text-[var(--tone-ink)]"><Play className="size-4" aria-hidden /></span>
                  <span>
                    <span className="block font-medium">Prefer to learn by doing?</span>
                    <span className="text-sm text-ink-2">Play the interactive version and make the decisions yourself.</span>
                  </span>
                </Link>
                <Link href={ctx ? `/learn/${ctx.pathway.id}` : "/learn"} className="brackets group flex items-start gap-3 rounded-2xl border border-line bg-elev p-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-paper-2 text-ink-2"><BookOpen className="size-4" aria-hidden /></span>
                  <span>
                    <span className="block font-medium">{ctx ? "Back to the pathway" : "More readings"}</span>
                    <span className="text-sm text-ink-2">{ctx ? "See every step and what you will be able to do." : "Browse guided pathways and quizzes."}</span>
                  </span>
                </Link>
              </div>
            </section>

            <section id="sources" aria-labelledby="sources-title" className="mt-14 scroll-mt-24">
              <p className="border-b border-line pb-3 font-mono text-xs text-[var(--tone-ink)]">evidence locker</p>
              <h2 id="sources-title" className="mt-4 font-display text-2xl tracking-tight">Sources</h2>
              <p className="mt-1 text-sm text-ink-2">
                {s.status === "documented" ? "Based on documented events." : "The story is illustrative; the facts in labelled sections come from these sources."}
              </p>
              <div className="mt-4"><SourceList sources={s.sources} /></div>
            </section>
          </div>

          {/* Right rail on wide screens: pathway progress */}
          {ctx && (
            <aside className="hidden xl:block" aria-label="Pathway progress">
              <div className="sticky top-24 rounded-2xl border border-line bg-paper/80 p-4 backdrop-blur">
                <p className="font-mono text-xs text-ink-3">pathway</p>
                <p className="mt-1 font-display font-medium leading-snug">{ctx.pathway.title}</p>
                <ol className="mt-3 flex gap-1" aria-label={`Step ${ctx.index + 1} of ${ctx.pathway.steps.length}`}>
                  {ctx.pathway.steps.map((st, i) => (
                    <li key={`${st.kind}-${st.id}`} className={cx("h-1.5 flex-1 rounded-full", i < ctx.index ? "bg-ink-3" : i === ctx.index ? "bg-[var(--tone)] shadow-[0_0_8px_var(--tone)]" : "bg-line")} />
                  ))}
                </ol>
                <p className="mt-2 font-mono text-xs text-ink-3">step {ctx.index + 1} of {ctx.pathway.steps.length}</p>
              </div>
            </aside>
          )}
        </Container>
      </div>
    </article>
  );
}
