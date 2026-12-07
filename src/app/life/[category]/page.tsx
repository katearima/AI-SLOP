import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { lifeCategories, categoryById } from "@/content/categories";
import { scenariosByCategory, incidents } from "@/content";
import { Container, Eyebrow, LinkButton, StatusBadge, formatDate } from "@/components/ui";
import { Cover } from "@/components/art/Cover";
import { ScenarioCard } from "@/components/ScenarioCard";
import { HudHeader } from "@/components/learn/HudHeader";
import { fileNumber } from "@/components/learn/tone";

export function generateStaticParams() {
  return lifeCategories.map((c) => ({ category: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/life/[category]">): Promise<Metadata> {
  const { category } = await params;
  const c = categoryById(category);
  return c ? { title: c.title, description: c.description } : {};
}

const incidentMap: Record<string, string[]> = {
  privacy: ["privacy"],
  deepfakes: ["deepfakes"],
  misinformation: ["misinformation"],
  bias: ["discrimination"],
  healthcare: ["healthcare"],
  education: ["education"],
  employment: ["employment"],
  "financial-scams": ["deepfakes"],
  "autonomous-agents": ["autonomous-agents"],
  democracy: ["government", "misinformation"],
  cybersecurity: ["cybersecurity"],
  "emotional-manipulation": [],
};

export default async function CategoryPage({ params }: PageProps<"/life/[category]">) {
  const { category } = await params;
  const c = categoryById(category);
  if (!c) notFound();
  const list = scenariosByCategory(c.id);
  const related = incidents.filter((i) => (incidentMap[c.id] ?? []).includes(i.category)).slice(0, 6);

  return (
    <>
      <HudHeader
        tone="cyan"
        fileNo={fileNumber(`life-${c.id}`)}
        back={{ href: "/life", label: "AI in your life" }}
        meta={["everyday AI", `${list.length} scenario${list.length === 1 ? "" : "s"}`, `${related.length} real incident${related.length === 1 ? "" : "s"}`]}
        title={c.title}
        lede={c.description}
        size="md"
        aside={
          <div className="relative hidden aspect-[16/10] overflow-hidden rounded-xl border border-white/15 lg:block">
            <Cover motif={c.motif} seed={`hero-${c.id}`} className="size-full opacity-90" />
            <span className="absolute left-2.5 top-2.5 rounded-md bg-[#0b0e13]/85 px-2 py-1 font-mono text-[0.7rem] text-[var(--tone)]">{c.title.toLowerCase()}</span>
          </div>
        }
      />

      <section className="py-8 md:py-10">
        <Container wide>
          <Eyebrow>try a scenario</Eyebrow>
          {list.length ? (
            <ul className="mt-4 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {list.map((s) => (
                <li key={s.id}>
                  <ScenarioCard s={s} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-8 max-w-2xl rounded-[22px] border border-dashed border-line-strong p-8">
              <p className="font-display text-xl font-semibold">Scenarios for this area are in development.</p>
              <p className="mt-2 text-ink-2">We only publish scenarios once they are fully written and sourced. Meanwhile, explore the full library.</p>
              <LinkButton href="/scenarios" className="mt-5" size="sm">Browse all scenarios</LinkButton>
            </div>
          )}

          {c.planned.length > 0 && (
            <div className="mt-8 border-t border-line pt-8">
              <p className="font-mono text-xs text-ink-3">{"// coming later"}</p>
              <p className="mt-2 max-w-2xl text-sm text-ink-2">Topics we plan to cover next. They are not yet available.</p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-ink-2">
                {c.planned.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </section>

      {related.length > 0 && (
        <section className="border-t border-line bg-paper-2 py-8 md:py-10">
          <Container wide>
            <Eyebrow>what actually happened</Eyebrow>
            <ul className="mt-4 grid gap-4 md:grid-cols-2">
              {related.map((inc) => (
                <li key={inc.id}>
                  <Link href={`/incidents/${inc.id}`} className="block h-full rounded-[22px] border border-line bg-elev p-6 hover:border-ink">
                    <div className="flex items-center gap-3">
                      <StatusBadge status="documented" />
                      <time className="text-sm text-ink-3" dateTime={inc.date}>{inc.dateLabel ?? formatDate(inc.date)}</time>
                    </div>
                    <p className="mt-3 font-display text-xl font-semibold tracking-tight">{inc.title}</p>
                    <p className="mt-2 line-clamp-2 text-ink-2">{inc.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}
