import type { Metadata } from "next";
import { incidents } from "@/content";
import { Container } from "@/components/ui";
import { PageHero } from "@/components/PageHero";
import { IncidentLibrary } from "@/components/IncidentLibrary";

export const metadata: Metadata = {
  title: "AI Incidents: What Actually Happened?",
  description: "Documented AI incidents with dates, organisations, consequences and primary sources — separated from allegations and hypotheticals.",
};

export default function IncidentsPage() {
  return (
    <>
      <PageHero
        eyebrow="incident log"
        title="What actually happened"
        lede="Real cases where AI systems caused harm or controversy, each backed by court records, regulators or official reports."
        aside={
          <ul className="space-y-2 rounded-2xl border border-line bg-elev p-4 text-sm text-ink-2">
            <li><strong className="font-medium text-green-ink">● Documented</strong> — established by primary sources</li>
            <li><strong className="font-medium text-amber-ink">◐ Partly documented</strong> — some details disputed</li>
            <li><strong className="font-medium text-coral-ink">○ Allegation</strong> — not yet decided by a court or regulator</li>
          </ul>
        }
        steps={[
          { title: "Search or pick a topic", text: "Filter by deepfakes, privacy, hiring and more." },
          { title: "Open a case", text: "What happened, who was affected, what changed." },
          { title: "Check the sources", text: "Every case links to its primary records." },
        ]}
      />
      <section className="py-6 md:py-8">
        <Container wide>
          <IncidentLibrary items={incidents} />
        </Container>
      </section>
    </>
  );
}
