import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalendarClock, Plus, Minus, Gauge, Eye, Scale } from "lucide-react";
import { forecasts, getForecast, getScenario } from "@/content";
import { Container, StatusBadge, formatDate, LinkButton } from "@/components/ui";
import { SourceList } from "@/components/Evidence";
import { MyEstimate } from "@/components/MyEstimate";
import { HudHeader } from "@/components/learn/HudHeader";
import { fileNumber } from "@/components/learn/tone";

export function generateStaticParams() {
  return forecasts.map((f) => ({ id: f.id }));
}

export async function generateMetadata({ params }: PageProps<"/futures/forecasts/[id]">): Promise<Metadata> {
  const { id } = await params;
  const f = getForecast(id);
  return f ? { title: f.shortTitle, description: f.question } : {};
}

function Block({ icon: Icon, title, items, tone }: { icon: typeof Plus; title: string; items: string[]; tone: string }) {
  if (!items.length) return null;
  return (
    <section className="rounded-[22px] border border-line bg-elev p-6">
      <h2 className={`flex items-center gap-2 font-display text-lg font-semibold ${tone}`}>
        <Icon className="size-5" aria-hidden /> {title}
      </h2>
      <ul className="mt-4 space-y-3 leading-relaxed text-ink-2">
        {items.map((t) => (
          <li key={t} className="border-t border-line pt-3 first:border-0 first:pt-0">{t}</li>
        ))}
      </ul>
    </section>
  );
}

export default async function ForecastPage({ params }: PageProps<"/futures/forecasts/[id]">) {
  const { id } = await params;
  const f = getForecast(id);
  if (!f) notFound();
  const related = f.relatedScenario ? getScenario(f.relatedScenario) : undefined;

  return (
    <article>
      <HudHeader
        tone="lime"
        fileNo={fileNumber(f.id)}
        back={{ href: "/futures#forecasts", label: "All forecast questions" }}
        meta={["forecast question", `resolves ${formatDate(f.resolutionDate)}`, `reviewed ${formatDate(f.lastReviewed)}`]}
        title={f.shortTitle}
        lede={<><span className="font-mono text-xs text-[var(--hud-dim)]">the exact question{" // "}</span>{f.question}</>}
        size="md"
        aside={
          <dl className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/15 bg-white/[0.04] p-4">
              <dt className="flex items-center gap-1.5 font-mono text-xs text-[var(--hud-dim)]"><CalendarClock className="size-3.5" aria-hidden /> resolves</dt>
              <dd className="mt-1.5 font-display text-xl text-white">{formatDate(f.resolutionDate)}</dd>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/[0.04] p-4">
              <dt className="flex items-center gap-1.5 font-mono text-xs text-[var(--hud-dim)]"><Gauge className="size-3.5" aria-hidden /> probability</dt>
              {f.probability ? (
                <dd className="mt-1.5 text-white">
                  <span className="font-display text-2xl tabular-nums">{Math.round(f.probability.value * 100)}%</span>
                  <span className="block text-xs text-[#c3c9d4]">{f.probability.by}, {formatDate(f.probability.asOf)}</span>
                </dd>
              ) : (
                <dd className="mt-1.5 font-display text-xl text-[var(--tone)]">Not published</dd>
              )}
            </div>
            {!f.probability && (
              <p className="col-span-2 text-sm leading-snug text-[#c3c9d4]">
                No probability meeting our standards existed at the last review, so we don&apos;t invent one. Record your own estimate instead.
              </p>
            )}
          </dl>
        }
      >
        <span className="inline-block rounded-md bg-white px-1.5 py-0.5"><StatusBadge status="forecast" long /></span>
      </HudHeader>

      <Container wide className="grid gap-10 py-8 md:py-10 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="space-y-8">
          <section>
            <h2 className="font-display text-2xl font-semibold tracking-tight">Context</h2>
            <p className="prose-lab mt-4">{f.context}</p>
          </section>
          <section className="rounded-[22px] bg-paper-2 p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold"><Scale className="size-5" aria-hidden /> Resolution criteria</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-ink-2">
              {f.resolutionCriteria.map((c) => <li key={c}>{c}</li>)}
            </ol>
          </section>
          <div className="grid gap-5 md:grid-cols-2">
            <Block icon={Plus} title="Evidence pointing towards YES" items={f.evidenceFor} tone="text-green-ink" />
            <Block icon={Minus} title="Counterarguments" items={f.evidenceAgainst} tone="text-coral-ink" />
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <Block icon={Scale} title="Key assumptions" items={f.assumptions} tone="text-amber-ink" />
            <Block icon={Eye} title="Indicators to watch" items={f.indicators} tone="text-accent-ink" />
          </div>
          <section>
            <h2 className="font-display text-2xl font-semibold tracking-tight">Why this is uncertain</h2>
            <p className="prose-lab mt-4">{f.uncertainty}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold tracking-tight">Forecast history</h2>
            {f.history.length ? (
              <ol className="mt-4 divide-y divide-line border-y border-line">
                {f.history.map((h, i) => (
                  <li key={i} className="py-3">
                    <span className="font-semibold">{formatDate(h.date)}</span> — {h.probability !== null ? `${Math.round(h.probability * 100)}%` : "no probability"} · {h.note}
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-3 text-ink-2">No published forecasts have been recorded for this question yet. Your own estimates appear in the panel alongside.</p>
            )}
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold tracking-tight">Sources</h2>
            <div className="mt-4"><SourceList sources={f.sources} /></div>
          </section>
        </div>
        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <MyEstimate forecastId={f.id} />
          {related && (
            <div className="rounded-[22px] border border-line p-6">
              <p className="text-sm text-ink-3">Explore the scenario</p>
              <p className="mt-1 font-display text-lg font-semibold">{related.title}</p>
              <LinkButton href={`/scenarios/${related.id}`} size="sm" variant="secondary" className="mt-4">Open simulation</LinkButton>
            </div>
          )}
        </aside>
      </Container>
    </article>
  );
}
