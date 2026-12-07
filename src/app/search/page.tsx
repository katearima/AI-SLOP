import type { Metadata } from "next";
import { scenarios, incidents, forecasts, policies } from "@/content";
import { pathways, quizzes } from "@/content/learn-registry";
import { Container } from "@/components/ui";
import { PageHero } from "@/components/PageHero";
import { GlobalSearch, type SearchItem } from "@/components/GlobalSearch";

export const metadata: Metadata = { title: "Search" };

export default function SearchPage() {
  const items: SearchItem[] = [
    ...scenarios.map((s) => ({ kind: "Scenario", title: s.title, text: `${s.subtitle} ${s.description} ${s.tags.join(" ")}`, href: `/scenarios/${s.id}` })),
    ...incidents.map((i) => ({ kind: "Incident", title: i.title, text: `${i.summary} ${i.organizations.join(" ")} ${i.location}`, href: `/incidents/${i.id}` })),
    ...forecasts.map((f) => ({ kind: "Forecast", title: f.question, text: f.context ?? "", href: `/futures/forecasts/${f.id}` })),
    ...policies.map((p) => ({ kind: "Policy analysis", title: p.title, text: `${p.question} ${p.context}`, href: `/futures/policy/${p.id}` })),
    ...pathways.map((p) => ({ kind: "Pathway", title: p.title, text: p.description, href: `/learn/${p.id}` })),
    ...quizzes.map((q) => ({ kind: "Quiz", title: q.title, text: q.description, href: `/learn/${q.id}` })),
  ];
  return (
    <>
      <PageHero eyebrow="search" title="Find anything in the lab" lede="Scenarios, real incidents, forecasts, policy comparisons and learning pathways." />
      <Container className="py-12"><GlobalSearch items={items} /></Container>
    </>
  );
}
