import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin, Building2, Cpu, Users, CalendarCheck } from "lucide-react";
import { incidents, getIncident, getScenario } from "@/content";
import { Container, LinkButton, formatDate, cx } from "@/components/ui";
import { SourceList } from "@/components/Evidence";
import { Cover } from "@/components/art/Cover";
import { incidentCategoryLabel, verificationLabel } from "@/components/incident-labels";
import { HudHeader } from "@/components/learn/HudHeader";
import { fileNumber } from "@/components/learn/tone";

export function generateStaticParams() {
  return incidents.map((i) => ({ id: i.id }));
}

export async function generateMetadata({ params }: PageProps<"/incidents/[id]">): Promise<Metadata> {
  const { id } = await params;
  const i = getIncident(id);
  return i ? { title: i.title, description: i.summary } : {};
}

function List({ title, items, accent }: { title: string; items?: string[]; accent: string }) {
  if (!items?.length) return null;
  return (
    <section className={cx("border-t-2 pt-5", accent)}>
      <h2 className="font-display text-lg font-semibold">{title}</h2>
      <ul className="mt-3 space-y-2.5 leading-relaxed text-ink-2">
        {items.map((t) => <li key={t}>{t}</li>)}
      </ul>
    </section>
  );
}

export default async function IncidentPage({ params }: PageProps<"/incidents/[id]">) {
  const { id } = await params;
  const i = getIncident(id);
  if (!i) notFound();
  const v = verificationLabel[i.verification];
  const related = i.relatedScenario ? getScenario(i.relatedScenario) : undefined;
  return (
    <article>
      <HudHeader
        tone="coral"
        fileNo={fileNumber(i.id)}
        back={{ href: "/incidents", label: "All incidents" }}
        meta={["incident record", incidentCategoryLabel[i.category].toLowerCase(), i.dateLabel ?? formatDate(i.date)]}
        title={i.title}
        lede={i.summary}
        size="md"
        aside={
          <div className="relative hidden aspect-[16/10] overflow-hidden rounded-xl border border-white/15 lg:block">
            <Cover motif="incident" seed={i.id} className="size-full opacity-90" />
            <span className="absolute left-2.5 top-2.5 rounded-md bg-[#0b0e13]/85 px-2 py-1 font-mono text-[0.7rem] text-[var(--tone)]">{"evidence on file"}</span>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className={cx("inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-xs font-medium", v.cls)}><span aria-hidden>{v.glyph}</span>{v.label}</span>
          <span className="rounded-md border border-white/20 px-2 py-1 font-mono text-xs text-[#c3c9d4]">{incidentCategoryLabel[i.category]}</span>
          <span className="font-mono text-xs text-[var(--tone)]">{i.dateLabel ?? formatDate(i.date)}</span>
        </div>
      </HudHeader>
      <Container wide className="grid gap-10 py-8 lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <dl className="space-y-4 rounded-[22px] border border-line bg-elev p-6 text-sm">
            {[
              [MapPin, "Location", i.location],
              [Building2, "Organisations", i.organizations.join(", ")],
              [Cpu, "Technology", i.technology],
              [Users, "Who was affected", i.affected],
              [CalendarCheck, "Last reviewed", formatDate(i.lastReviewed)],
            ].map(([Icon, k, val]) => {
              const I = Icon as typeof MapPin;
              return (
                <div key={k as string}>
                  <dt className="flex items-center gap-1.5 text-ink-3"><I className="size-4" aria-hidden /> {k as string}</dt>
                  <dd className="mt-1 font-medium leading-snug">{val as string}</dd>
                </div>
              );
            })}
          </dl>
          {related && <LinkButton href={`/scenarios/${related.id}`} variant="secondary" className="w-full">Explore the scenario</LinkButton>}
        </aside>
        <div className="space-y-8">
          <section>
            <h2 className="font-display text-2xl tracking-tight">What happened</h2>
            <div className="prose-lab mt-3">{i.whatHappened.map((p, k) => <p key={k}>{p}</p>)}</div>
          </section>
          <div className="grid gap-8 md:grid-cols-2">
            <List title="Documented consequences" items={i.consequences} accent="border-accent" />
            <List title="Root causes (where established)" items={i.rootCauses} accent="border-amber" />
          </div>
          {i.disputed?.length ? (
            <section className="rounded-[22px] bg-amber-soft p-6">
              <h2 className="font-display text-lg font-semibold">What is disputed or uncertain</h2>
              <ul className="mt-3 space-y-2 leading-relaxed text-ink-2">{i.disputed.map((d) => <li key={d}>{d}</li>)}</ul>
            </section>
          ) : null}
          <List title="Lessons" items={i.lessons} accent="border-green" />
          <section>
            <h2 className="font-display text-2xl font-semibold tracking-tight">Sources</h2>
            <div className="mt-4"><SourceList sources={i.sources} /></div>
          </section>
        </div>
      </Container>
    </article>
  );
}
