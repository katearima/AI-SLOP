import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { decisionGroups } from "@/content/categories";
import { scenarios, getScenario } from "@/content";
import { Container, StatusBadge } from "@/components/ui";
import { Cover } from "@/components/art/Cover";
import { ScenarioCard } from "@/components/ScenarioCard";
import { PageHero } from "@/components/PageHero";
import { Tabs } from "@/components/Tabs";
import { decisionCount, endingCount } from "@/lib/engine";

export const metadata: Metadata = {
  title: "AI Decision Lab",
  description: "Experience the decisions made by AI companies, governments, schools, businesses and researchers — and their trade-offs.",
};

export default function DecisionLabPage() {
  const flagship = getScenario("open-model-dilemma");
  const decisionScenarios = scenarios.filter((s) => s.track === "decision" || s.track === "investigation");
  const groups = decisionGroups
    .map((g) => ({ g, list: decisionScenarios.filter((s) => s.category === g.id || (g.id === "research" && s.category === "cybersecurity")) }))
    .filter((x) => x.list.length > 0);

  return (
    <>
      <PageHero
        eyebrow="decision lab"
        title="Sit in the chair of the people deciding"
        lede="Run an AI company, a government, a school or a research team. Every option is reasonable, none is marked correct. You see what each one sets in motion."
        steps={[
          { title: "Choose who you are", text: "Use the tabs below: company, government, school…" },
          { title: "Open a decision", text: "Read the briefing and weigh the options." },
          { title: "Follow the fallout", text: "Consequences unfold over months and years." },
          { title: "Compare futures", text: "Save a path, rewind, and try another." },
        ]}
        aside={
          flagship && (
            <Link href="/investigations/open-model-dilemma" className="brackets group flex gap-4 rounded-2xl border border-line bg-elev p-4">
              <div className="relative w-24 shrink-0 overflow-hidden rounded-xl"><Cover motif="network" seed="lab-flagship" className="absolute inset-0 size-full" /></div>
              <div className="min-w-0">
                <p className="font-mono text-xs text-ink-3">featured · {decisionCount(flagship)} choices · {endingCount(flagship)} futures</p>
                <p className="mt-1 font-display text-lg font-medium leading-snug">{flagship.title}</p>
                <span className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-accent-ink">Open investigation <ArrowRight className="size-3.5" aria-hidden /></span>
              </div>
            </Link>
          )
        }
      />
      <section className="py-8 md:py-10">
        <Container wide>
          <Tabs
            label="Who decides"
            variant="bar"
            tabs={groups.map(({ g, list }) => ({
              id: g.id,
              label: `${g.title} (${list.length})`,
              content: (
                <div>
                  <p className="max-w-2xl text-ink-2">{g.description}</p>
                  <ul className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {list.map((s) => (
                      <li key={s.id}><ScenarioCard s={s} /></li>
                    ))}
                  </ul>
                </div>
              ),
            }))}
          />
          <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl bg-paper-2 p-4 text-sm text-ink-2">
            <StatusBadge status="hypothetical" />
            Decision scenarios are illustrative. Real organisations are named only where the question concerns them.
          </div>
        </Container>
      </section>
    </>
  );
}
