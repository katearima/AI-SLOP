import type { Metadata } from "next";
import Link from "next/link";
import { lifeCategories } from "@/content/categories";
import { scenariosByCategory, scenariosByTrack } from "@/content";
import { Container } from "@/components/ui";
import { ScenarioCard } from "@/components/ScenarioCard";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "AI in Your Life",
  description: "Realistic scenarios about how AI can affect individuals: privacy, deepfakes, bias, healthcare, education, scams and more.",
};

export default function LifePage() {
  const life = [...scenariosByTrack("life")].sort((a, b) => a.minutes - b.minutes);
  return (
    <>
      <PageHero
        eyebrow="ai in your life"
        title="How AI can affect ordinary people"
        lede="A phone call in a familiar voice. An essay with sources that don't exist. A job application rejected by software. You decide what to do, and see what follows."
        steps={[
          { title: "Pick a situation", text: "Shortest ones are first. Or choose a topic below." },
          { title: "Decide what you'd do", text: "There is no score, only consequences." },
          { title: "Keep the practical tips", text: "Each ending lists real steps that help." },
        ]}
      />
      <section className="py-8 md:py-10">
        <Container wide>
          <nav aria-label="Topics" className="flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-xs text-ink-3">{"// topics"}</span>
            {lifeCategories.map((c) => {
              const n = scenariosByCategory(c.id).length;
              return (
                <Link key={c.id} href={`/life/${c.id}`} className="pill">
                  {c.short}
                  <span className="text-ink-3">{n}</span>
                </Link>
              );
            })}
          </nav>
          <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {life.map((s) => (
              <li key={s.id}>
                <ScenarioCard s={s} />
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
