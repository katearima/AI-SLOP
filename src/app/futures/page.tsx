import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleHelp } from "lucide-react";
import { scenarios, forecasts, policies, getScenario } from "@/content";
import { Container, StatusBadge, formatDate } from "@/components/ui";
import { PageHero } from "@/components/PageHero";
import { Tabs } from "@/components/Tabs";
import { ScenarioCard } from "@/components/ScenarioCard";
import { Cover } from "@/components/art/Cover";

export const metadata: Metadata = {
  title: "AI Futures & Forecasting",
  description: "Explore the decisions shaping the next decade of artificial intelligence: branching scenarios, forecast questions and policy analysis.",
};

export default function FuturesPage() {
  const futures = scenarios.filter((s) => s.track === "futures");
  const compute = getScenario("ai-compute-nvidia");

  const explore = (
    <div className="space-y-8">
      <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto]">
        <div>
          <h2 className="font-display text-2xl tracking-[-0.02em]">What could happen?</h2>
          <p className="mt-2 max-w-xl leading-relaxed text-ink-2">
            Choose a starting decision and follow alternative pathways, year by year. Each branch has its own timeline, stakeholder reactions and next decisions. These are illustrative possibilities, written to make trade-offs visible — not forecasts.
          </p>
          <div className="lg:self-start"><StatusBadge status="possible-future" long /></div>
        </div>
      </div>
      {futures.length > 0 ? (
        <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {futures.map((s) => (
            <li key={s.id}><ScenarioCard s={s} /></li>
          ))}
        </ul>
      ) : (
        <p className="text-ink-2">Geopolitical simulations are being published.</p>
      )}
      {compute && (
        <Link href={`/scenarios/${compute.id}`} className="group grid overflow-hidden brackets rounded-[18px] border border-line bg-elev md:grid-cols-[1fr_1.2fr]">
          <Cover motif="compute" seed="futures-compute" className="aspect-[16/10] size-full md:aspect-auto" />
          <div className="p-8">
            <StatusBadge status="research" long />
            <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight">{compute.title}</h3>
            <p className="mt-3 leading-relaxed text-ink-2">{compute.subtitle}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-display font-semibold">Open the investigation <ArrowRight className="size-4" aria-hidden /></span>
          </div>
        </Link>
      )}
    </div>
  );

  const forecast = (
    <div>
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div>
          <h2 className="font-display text-2xl tracking-[-0.02em]">How likely is a specific event?</h2>
          <p className="mt-2 leading-relaxed text-ink-2">
            Forecasting needs precise questions: an exact resolution date and criteria anyone could check. We only show a probability when a genuine, citable forecast exists. Otherwise the question is an open research question — and you can record and update your own estimate.
          </p>
        </div>
        <aside className="flex gap-4 self-start rounded-[22px] bg-coral-soft p-6">
          <CircleHelp className="mt-0.5 size-6 shrink-0 text-coral-ink" aria-hidden />
          <div>
            <p className="font-display font-semibold">Why no probabilities?</p>
            <p className="mt-1 leading-relaxed text-ink-2">
              Inventing numbers would make uncertainty look like knowledge. Where we show “Open research question”, no published forecast meeting our standards was available at the last review.
            </p>
          </div>
        </aside>
      </div>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {forecasts.map((f) => (
          <li key={f.id}>
            <Link href={`/futures/forecasts/${f.id}`} className="group grid gap-3 py-4 md:grid-cols-[1fr_180px_160px] md:items-center">
              <div>
                <StatusBadge status="forecast" />
                <p className="mt-2 font-display text-lg font-medium leading-snug tracking-tight group-hover:text-accent-ink">{f.shortTitle}</p>
              </div>
              <div className="text-sm">
                <p className="text-ink-3">Resolves</p>
                <p className="font-semibold">{formatDate(f.resolutionDate)}</p>
              </div>
              <div className="text-sm">
                <p className="text-ink-3">Probability</p>
                <p className="font-semibold">{f.probability ? `${Math.round(f.probability.value * 100)}%` : "No estimate yet"}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {forecasts.length === 0 && <p className="mt-6 text-ink-2">Forecast questions are being prepared.</p>}
    </div>
  );

  const policy = (
    <div>
      <h2 className="font-display text-2xl tracking-[-0.02em]">What should decision-makers do?</h2>
      <p className="mt-2 max-w-2xl leading-relaxed text-ink-2">
        Compare policy alternatives side by side: benefits, costs, who is affected, how hard they are to implement, what could go wrong, and what precedents exist.
      </p>
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {policies.map((p) => (
          <li key={p.id}>
            <Link href={`/futures/policy/${p.id}`} className="flex h-full flex-col brackets rounded-[18px] border border-line bg-elev p-6 transition-colors hover:border-ink">
              <StatusBadge status="policy" long />
              <p className="mt-3 font-display text-xl font-medium tracking-tight">{p.title}</p>
              <p className="mt-2 leading-relaxed text-ink-2">{p.question}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {p.options.map((o) => (
                  <li key={o.id} className="rounded-full bg-paper-2 px-3 py-1 text-sm text-ink-2">{o.name}</li>
                ))}
              </ul>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 font-display font-semibold">Compare options <ArrowRight className="size-4" aria-hidden /></span>
            </Link>
          </li>
        ))}
      </ul>
      {policies.length === 0 && <p className="mt-6 text-ink-2">Policy analyses are being prepared.</p>}
    </div>
  );

  return (
    <>
      <PageHero
        eyebrow="futures desk"
        title="What could happen next with AI?"
        lede="Three ways to think about the future. Pick a tab: play out possible futures, weigh precise forecast questions, or compare policy options."
        steps={[
          { title: "Pick a mode", text: "Possible futures, forecasts or policy." },
          { title: "Open a question", text: "Read the evidence for and against." },
          { title: "Record your view", text: "Save your own estimate and update it later." },
        ]}
      />
      <section className="py-6 md:py-8">
        <Container wide>
          <Tabs
            label="Futures modes"
            variant="bar"
            tabs={[
              { id: "explore", label: "Possible futures", sub: "What could happen?", content: explore },
              { id: "forecasts", label: "Forecast questions", sub: "How likely is it?", content: forecast },
              { id: "policy", label: "Policy options", sub: "What should we do?", content: policy },
            ]}
          />
        </Container>
      </section>
      <Container wide className="pb-6">
        <p className="rounded-2xl bg-paper-2 p-4 text-sm text-ink-2">Possible futures are not predictions. Forecasts are not certainties. Policies are proposals. <Link href="/about#methodology" className="font-medium text-accent-ink hover:underline">How we label claims</Link></p>
      </Container>
    </>
  );
}
