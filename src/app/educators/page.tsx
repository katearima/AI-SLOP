import type { Metadata } from "next";
import Link from "next/link";
import { Clock } from "lucide-react";
import { scenarios, getScenario } from "@/content";
import { lessonPlans } from "@/content/learn-registry";
import { Container, SectionHeading, Tag } from "@/components/ui";
import { PageHero } from "@/components/PageHero";
import { ClassroomManager } from "@/components/ClassroomManager";

export const metadata: Metadata = { title: "For educators", description: "Lesson plans, classrooms and group simulations for teaching AI safety and policy." };

const levelName = (l: string) => l.replace("-", " ").replace(/^\w/, (c) => c.toUpperCase());

export default function EducatorsPage() {
  return (
    <>
      <PageHero
        eyebrow="for educators"
        title="Teach the trade-offs, not the answers"
        lede="Ready-to-run lesson plans from middle school to adult learners, classroom codes, and group simulations."
        steps={[
          { title: "Pick a lesson plan", text: "Open one to see timing, worksheet and questions." },
          { title: "Create a classroom", text: "Share the join code. Students use aliases only." },
          { title: "Assign a scenario", text: "Individually or as a group simulation." },
        ]}
      />
      <section className="py-8 md:py-12">
        <Container wide>
          <SectionHeading eyebrow="Lesson plans" title="Ready to teach" />
          <div className="mt-10 space-y-4">
            {lessonPlans.map((l) => {
              const s = getScenario(l.scenarioId);
              return (
                <details key={l.id} className="group rounded-[22px] border border-line bg-elev p-6 open:border-ink">
                  <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-4">
                    <span>
                      <span className="flex flex-wrap gap-2"><Tag>{levelName(l.level)}</Tag><Tag><Clock className="mr-1 inline size-3.5" aria-hidden />{l.minutes} min</Tag></span>
                      <span className="mt-3 block font-display text-xl font-semibold">{l.title}</span>
                      <span className="mt-1 block text-ink-2">{l.summary}</span>
                    </span>
                    <span className="text-sm font-semibold text-accent-ink group-open:hidden">Show plan</span>
                    <span className="hidden text-sm font-semibold text-accent-ink group-open:inline">Hide plan</span>
                  </summary>
                  <div className="mt-6 grid gap-8 border-t border-line pt-6 lg:grid-cols-2">
                    <div>
                      <h3 className="font-display font-semibold">Objectives</h3>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-2">{l.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
                      <h3 className="mt-6 font-display font-semibold">Sequence</h3>
                      <ol className="mt-2 space-y-2">{l.sequence.map((st) => <li key={st.title} className="text-ink-2"><strong className="text-ink">{st.minutes}′ {st.title}.</strong> {st.activity}</li>)}</ol>
                      {s && <p className="mt-6"><Link href={`/scenarios/${s.id}`} className="font-semibold text-accent-ink hover:underline">Open scenario: {s.title}</Link></p>}
                    </div>
                    <div>
                      <h3 className="font-display font-semibold">Discussion questions</h3>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-2">{l.discussion.map((d) => <li key={d}>{d}</li>)}</ul>
                      <h3 className="mt-6 font-display font-semibold">Worksheet: {l.worksheet.title}</h3>
                      <p className="mt-1 text-ink-2">{l.worksheet.instructions}</p>
                      <ol className="mt-2 list-decimal space-y-1 pl-5 text-ink-2">{l.worksheet.prompts.map((p) => <li key={p}>{p}</li>)}</ol>
                      <h3 className="mt-6 font-display font-semibold">Assessment</h3>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-2">{l.assessment.map((a) => <li key={a}>{a}</li>)}</ul>
                    </div>
                  </div>
                </details>
              );
            })}
          </div>
        </Container>
      </section>
      <section className="border-t border-line bg-paper-2 py-8 md:py-12">
        <Container wide>
          <SectionHeading eyebrow="Classrooms" title="Your classrooms" lede="Stored in this browser. Connect Supabase to share classrooms across devices." />
          <div className="mt-10"><ClassroomManager scenarios={scenarios.map(({ id, title }) => ({ id, title }))} /></div>
        </Container>
      </section>
    </>
  );
}
