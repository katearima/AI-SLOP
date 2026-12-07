import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GitBranch, Target, UserRound } from "lucide-react";
import { scenarios, getScenario, getIncident, getForecast, trackMeta } from "@/content";
import { Cover } from "@/components/art/Cover";
import { Container, Eyebrow, StatusBadge, Tag, formatDate, statusMeta } from "@/components/ui";
import { ModeChooser } from "@/components/scenario/ModeChooser";
import { START_SIMULATION_HASH } from "@/components/scenario/mode";
import { Reflection } from "@/components/scenario/Reflection";
import { SourceList } from "@/components/Evidence";
import { BookmarkButton } from "@/components/BookmarkButton";
import { Speak } from "@/components/Speak";
import { decisionCount, endingCount } from "@/lib/engine";
import { ScenarioCard } from "@/components/ScenarioCard";
import { Tabs } from "@/components/Tabs";
import { HowTo } from "@/components/HowTo";
import { HudHeader } from "@/components/learn/HudHeader";
import { toneForTrack, fileNumber } from "@/components/learn/tone";
import { readingMinutes } from "@/lib/reading";

export function generateStaticParams() {
  return scenarios.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: PageProps<"/scenarios/[id]">): Promise<Metadata> {
  const { id } = await params;
  const s = getScenario(id);
  return s ? { title: s.title, description: s.description } : {};
}

export default async function ScenarioPage({ params }: PageProps<"/scenarios/[id]">) {
  const { id } = await params;
  const s = getScenario(id);
  if (!s) notFound();

  const relatedScenarios = (s.related?.scenarios ?? []).map(getScenario).filter((x) => !!x);
  const relatedIncidents = (s.related?.incidents ?? []).map(getIncident).filter((x) => !!x);
  const relatedForecasts = (s.related?.forecasts ?? []).map(getForecast).filter((x) => !!x);

  const background = (
    <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="space-y-5 lg:sticky lg:top-40 lg:self-start">
        <div className="rounded-2xl border border-line bg-elev p-5">
          <p className="flex items-center gap-2 font-medium"><Target className="size-4 text-accent" aria-hidden /> What you&apos;ll learn</p>
          <ul className="mt-3 space-y-2 text-[0.95rem] leading-relaxed text-ink-2">
            {s.objectives.map((o) => (
              <li key={o} className="flex gap-2"><span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-sm bg-accent" />{o}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap gap-1.5">{s.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
      </aside>
      <div className="space-y-4">
        <p className="text-ink-2">Optional reading. Open any chapter for the background behind the simulation.</p>
        {s.chapters.map((ch, i) => (
          <details key={ch.id} className="group rounded-2xl border border-line bg-elev open:shadow-card" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-center gap-3 p-5">
              <span className="font-mono text-sm text-ink-3">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1 font-display text-xl font-medium tracking-tight">{ch.title}</span>
              {ch.status && <StatusBadge status={ch.status} />}
              <span aria-hidden className="text-ink-3 transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="px-5 pb-6">
              <div className="mb-3 flex justify-end"><Speak text={[ch.title, ...ch.body, ...(ch.points ?? [])].join(". ")} /></div>
              <div className="prose-lab">{ch.body.map((p, j) => <p key={j}>{p}</p>)}</div>
              {ch.points && (
                <ul className="mt-5 max-w-[68ch] divide-y divide-line border-y border-line">
                  {ch.points.map((p) => <li key={p} className="py-2.5 leading-relaxed">{p}</li>)}
                </ul>
              )}
              {ch.sourceIds && ch.sourceIds.length > 0 && (
                <p className="mt-4 text-sm text-ink-3">
                  Sources:{" "}
                  {ch.sourceIds.map((sid) => {
                    const idx = s.sources.findIndex((x) => x.id === sid);
                    return <a key={sid} href="#sources" className="mr-1.5 text-accent-ink underline underline-offset-2">[{idx + 1}]</a>;
                  })}
                </p>
              )}
            </div>
          </details>
        ))}
      </div>
    </div>
  );

  const people = (
    <div>
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {s.stakeholders.map((st) => (
          <li key={st.id} className="flex flex-col rounded-2xl border border-line bg-elev p-5">
            <p className="font-mono text-xs text-ink-3">{st.role}</p>
            <p className="mt-1.5 font-display text-lg font-medium tracking-tight">{st.name}</p>
            <p className="mt-2 flex-1 leading-relaxed text-ink-2">“{st.perspective}”</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">{st.priorities.map((p) => <li key={p}><Tag>{p}</Tag></li>)}</ul>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-ink-3">Perspectives are composite, illustrative positions — not quotations from real individuals.</p>
    </div>
  );

  const reflect = (
    <div className="grid gap-10 lg:grid-cols-2">
      <div>
        <h2 className="font-display text-2xl tracking-tight">Think it through</h2>
        <p className="mt-2 text-ink-2">Questions about your reasoning. Answers stay in this browser; you never need to share personal experiences.</p>
        <div className="mt-6"><Reflection scenarioId={s.id} prompts={s.reflection} /></div>
      </div>
      <div>
        <h2 className="font-display text-2xl tracking-tight">Discuss with others</h2>
        <p className="mt-2 text-ink-2">For classrooms, reading groups and teams.</p>
        <ol className="mt-6 space-y-3">
          {s.discussion.map((q, i) => (
            <li key={i} className="flex gap-4 rounded-2xl border border-line bg-elev p-4">
              <span className="font-mono text-sm text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
              <p className="leading-relaxed">{q}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );

  const evidence = (
    <div id="sources" className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <p className="leading-relaxed text-ink-2">
          This scenario is {s.status === "documented" ? "based on documented events" : "illustrative"}. Background chapters cite the sources listed here. Last reviewed {formatDate(s.lastReviewed)}.
        </p>
        <div className="mt-5 rounded-2xl bg-paper-2 p-4 text-sm leading-relaxed text-ink-2">
          <p className="font-medium text-ink">{statusMeta[s.status].label}</p>
          <p className="mt-1">{statusMeta[s.status].description}</p>
        </div>
        {(relatedIncidents.length > 0 || relatedForecasts.length > 0) && (
          <div className="mt-6 space-y-3">
            {relatedIncidents.map((inc) => (
              <Link key={inc!.id} href={`/incidents/${inc!.id}`} className="brackets block rounded-2xl border border-line bg-elev p-4">
                <StatusBadge status="documented" />
                <span className="mt-2 block font-medium">{inc!.title}</span>
              </Link>
            ))}
            {relatedForecasts.map((f) => (
              <Link key={f!.id} href={`/futures/forecasts/${f!.id}`} className="brackets block rounded-2xl border border-line bg-elev p-4">
                <StatusBadge status="forecast" />
                <span className="mt-2 block font-medium">{f!.shortTitle}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
      <SourceList sources={s.sources} />
    </div>
  );

  return (
    <article>
      <HudHeader
        tone={toneForTrack(s.track)}
        fileNo={fileNumber(s.id)}
        back={{ href: trackMeta[s.track].href, label: trackMeta[s.track].label }}
        meta={["interactive scenario", s.difficulty, `${s.minutes} min`, `reviewed ${formatDate(s.lastReviewed)}`]}
        title={s.title}
        lede={s.subtitle}
        size="md"
        aside={
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-xl border border-white/15 lg:block">
            <Cover motif={s.cover} seed={s.id} className="size-full opacity-90" />
            <span className="absolute left-2.5 top-2.5 rounded-md bg-[#0b0e13]/85 px-2 py-1 font-mono text-[0.7rem] text-[var(--tone)]">case file · {s.id}</span>
          </div>
        }
      >
        <dl className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#c3c9d4]">
          <div className="flex items-center gap-2"><dt className="sr-only">Evidence</dt><dd className="rounded-md bg-white px-1.5 py-0.5"><StatusBadge status={s.status} long /></dd></div>
          {s.roleLabel && (
            <div className="flex items-center gap-2"><UserRound className="size-4 text-[var(--tone)]" aria-hidden /><dt className="sr-only">Your role</dt><dd>You are: <strong className="font-medium text-white">{s.roleLabel}</strong></dd></div>
          )}
          <div className="flex items-center gap-2"><GitBranch className="size-4 text-[var(--tone)]" aria-hidden /><dt className="sr-only">Structure</dt><dd>{decisionCount(s)} decisions · {endingCount(s)} endings</dd></div>
        </dl>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a href={`#${START_SIMULATION_HASH}`} className="inline-flex h-11 items-center rounded-xl bg-[var(--tone)] px-5 font-medium text-[#0b0e13] transition-shadow hover:shadow-[0_0_24px_-4px_var(--tone)]">Start the simulation</a>
          <Link href={`/learn/read/${s.id}`} className="inline-flex h-11 items-center rounded-xl border border-white/25 px-5 font-medium text-white hover:border-white">Read it instead</Link>
          <BookmarkButton itemKey={`scenario:${s.id}`} label={s.title} withText className="!h-11" />
        </div>
      </HudHeader>

      <Container wide className="py-6">
        <HowTo
          steps={[
            { title: "Read the situation", text: "Each step describes what is happening and who is affected." },
            { title: "Pick an option", text: "Tap “Weigh it” to see arguments for and against first." },
            { title: "See what follows", text: "Consequences, reactions and indicators update as you go." },
            { title: "Rewind & compare", text: "Jump back on the path map and try another future." },
          ]}
        />
        <div id="play" className="mt-6 scroll-mt-24">
          <Tabs
            label="Scenario sections"
            variant="bar"
            sticky
            tabs={[
              { id: "play", label: "▶ Play", content: <ModeChooser scenario={s} decisions={decisionCount(s)} endings={endingCount(s)} readingMinutes={readingMinutes(s)} /> },
              { id: "background", label: "Background", content: background },
              { id: "people", label: "Who's affected", content: people },
              { id: "reflect", label: "Reflect", content: reflect },
              { id: "sources", label: "Sources", content: evidence },
            ]}
          />
        </div>
      </Container>

      {relatedScenarios.length > 0 && (
        <section className="border-t border-line py-10">
          <Container wide>
            <Eyebrow>try next</Eyebrow>
            <ul className="mt-5 grid gap-4 md:grid-cols-3">
              {relatedScenarios.slice(0, 3).map((r) => <li key={r!.id}><ScenarioCard s={r!} /></li>)}
            </ul>
          </Container>
        </section>
      )}
    </article>
  );
}
