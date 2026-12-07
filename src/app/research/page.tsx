import type { Metadata } from "next";
import { scenarios } from "@/content";
import { decisionCount, endingCount, enumeratePaths } from "@/lib/engine";
import { Container } from "@/components/ui";
import { PageHero } from "@/components/PageHero";
import { ResearchWorkspace, type ScenarioRow } from "@/components/ResearchWorkspace";

export const metadata: Metadata = { title: "Research workspace", description: "Compare scenario structures, export data and keep private research notes." };

export default function ResearchPage() {
  const rows: ScenarioRow[] = scenarios.map((s) => ({
    id: s.id, title: s.title, track: s.track, status: s.status,
    decisions: decisionCount(s), endings: endingCount(s), paths: enumeratePaths(s).length,
    sources: s.sources.length, stakeholders: s.stakeholders.length, lastReviewed: s.lastReviewed,
  }));
  return (
    <>
      <PageHero
        eyebrow="for researchers"
        title="Study the whole decision space"
        lede="Every scenario is structured data. Compare structures, export them and keep private notes. Researchers have no access to student data."
        steps={[
          { title: "Compare scenarios", text: "Sort the table by choices, endings or sources." },
          { title: "Export the data", text: "Download CSV or the full JSON." },
          { title: "Keep notes", text: "Private, stored only in this browser." },
        ]}
      />
      <Container wide className="py-14">
        <ResearchWorkspace rows={rows} dataset={scenarios} />
        <section className="mt-14 rounded-[22px] bg-paper-2 p-6">
          <h2 className="font-display text-xl font-semibold">PRISM-Bench</h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-ink-2">A planned benchmark for how AI systems reason about policy trade-offs. Its methodology is in development and <strong className="text-ink">no results have been published</strong>; none are shown here.</p>
        </section>
      </Container>
    </>
  );
}
