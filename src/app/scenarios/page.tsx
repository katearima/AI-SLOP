import type { Metadata } from "next";
import { scenarios } from "@/content";
import { Container } from "@/components/ui";
import { PageHero } from "@/components/PageHero";
import { ScenarioCard } from "@/components/ScenarioCard";
import { ScenarioLibrary } from "@/components/ScenarioLibrary";

export const metadata: Metadata = {
  title: "Scenario library",
  description: "Every interactive scenario in AI Reality Lab — searchable by topic, track, difficulty and evidence type.",
};

export default function LibraryPage() {
  const cards = Object.fromEntries(scenarios.map((s) => [s.id, <ScenarioCard key={s.id} s={s} />]));
  return (
    <>
      <PageHero
        eyebrow="scenario library"
        title="Every scenario in one place"
        lede="Search by topic or filter by track, difficulty and evidence type. Every scenario is fully written, branching and labelled."
      />
      <Container wide className="pb-12 pt-6">
        <ScenarioLibrary items={scenarios} cards={cards} />
      </Container>
    </>
  );
}
