import type { Metadata } from "next";
import { Container, StatusBadge, statusMeta } from "@/components/ui";
import { PageHero } from "@/components/PageHero";
import type { EvidenceStatus } from "@/lib/types";

export const metadata: Metadata = { title: "About & methodology", description: "How AI Reality Lab separates documented facts from hypotheticals, forecasts and policy analysis." };

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="about" title="Rehearse the future before it arrives" lede="AI Reality Lab is an interactive learning environment about how AI affects everyday life, institutions and geopolitics. It is built for students, educators and researchers, and it never tells you there is one correct moral answer." />
      <Container className="prose-lab space-y-6 py-14">
        <h2 className="font-display text-3xl font-semibold tracking-tight">What we do</h2>
        <p>Branching scenarios let you make decisions as a company, a government, a school or an individual, then see consequences unfold over time — including second-order and unintended effects. Every path can be rewound, compared and examined for the assumptions it rests on.</p>
        <p>Alongside scenarios, the lab keeps a library of real, sourced incidents; forecasting questions that never invent probabilities; and policy analysis that sets options side by side without recommending one.</p>
      </Container>
      <section id="methodology" className="scroll-mt-24 border-t border-line bg-paper-2 py-14">
        <Container>
          <h2 className="font-display text-3xl font-semibold tracking-tight">Methodology</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-2">Every claim carries one of these labels. Labels use a shape and text, never colour alone.</p>
          <dl className="mt-8 grid gap-4 md:grid-cols-2">
            {(Object.keys(statusMeta) as EvidenceStatus[]).map((s) => (
              <div key={s} className="rounded-2xl border border-line bg-elev p-5">
                <dt><StatusBadge status={s} long /></dt>
                <dd className="mt-3 leading-relaxed text-ink-2">{statusMeta[s].description}</dd>
              </div>
            ))}
          </dl>
          <div className="prose-lab mt-12 space-y-4">
            <h3 className="font-display text-xl font-semibold">Ground rules</h3>
            <ul>
              <li><strong>No fabricated facts.</strong> Real events cite primary sources where possible; each incident shows when it was last reviewed and what remains disputed.</li>
              <li><strong>No fabricated probabilities.</strong> A forecast shows a number only when it comes from a cited source with a date. Otherwise it says no estimate is published, and you can record your own.</li>
              <li><strong>Illustrative indicators.</strong> Scenario metrics run from −2 to +2 and show the direction of an effect within a story; they are not predictions.</li>
              <li><strong>Plural perspectives.</strong> Stakeholder reactions and arguments for and against are presented for every choice. Endings describe trade-offs, not grades.</li>
              <li><strong>Privacy by default.</strong> Progress, journals and notes are stored on your device. Classrooms use aliases, never real names, and educators see only aggregate results.</li>
            </ul>
            <p>Spotted an error? Sources and review dates are listed on every page so claims can be checked and challenged.</p>
          </div>
        </Container>
      </section>
    </>
  );
}
