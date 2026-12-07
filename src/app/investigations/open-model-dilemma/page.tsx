import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Minus, ShieldAlert, FlaskConical, Globe2 } from "lucide-react";
import { getScenario, getIncident, getForecast, getPolicy } from "@/content";
import { Container, LinkButton, StatusBadge } from "@/components/ui";
import { Cover } from "@/components/art/Cover";
import { Tabs } from "@/components/Tabs";
import { HowTo } from "@/components/HowTo";
import { IncentivesExplorer } from "@/components/IncentivesExplorer";
import { SourceList } from "@/components/Evidence";
import { pick } from "@/content/sources";
import { HudHeader } from "@/components/learn/HudHeader";

export const metadata: Metadata = {
  title: "The Open Model Dilemma",
  description: "Does releasing powerful AI models make society safer or more dangerous? A research investigation and decision simulator.",
};

const directions = [
  {
    icon: ShieldAlert,
    n: "I",
    title: "Misuse and public access",
    tone: "text-coral-ink bg-coral-soft",
    questions: [
      "Does releasing model weights make dangerous capabilities more accessible?",
      "Could open-weight models increase AI-enabled cyber incidents?",
      "Can safeguards be removed once weights are public?",
      "Does open access also improve defensive security?",
      "How does open-weight misuse compare with misuse of closed models?",
    ],
  },
  {
    icon: FlaskConical,
    n: "II",
    title: "Real-world feedback and safety",
    tone: "text-green-ink bg-green-soft",
    questions: [
      "Do models behave differently in laboratories and in deployment?",
      "Can external researchers find failure modes internal evaluations miss?",
      "Does public access improve subsequent model development?",
      "Can staged deployment produce similar learning benefits?",
      "How should developers balance learning against potential harm?",
    ],
  },
  {
    icon: Globe2,
    n: "III",
    title: "Geopolitical competition",
    tone: "text-accent-ink bg-accent-soft",
    questions: [
      "How does US–China competition influence release decisions?",
      "How do semiconductor export restrictions affect AI development?",
      "Should governments control access to advanced computing?",
      "Could competition encourage premature releases?",
      "Can international cooperation reduce safety risks?",
    ],
  },
];

const layers = [
  { what: "Model weights", open: "yes", staged: "partners", api: "no" },
  { what: "Inference code", open: "usually", staged: "partners", api: "no" },
  { what: "Training code & recipe", open: "sometimes", staged: "rarely", api: "no" },
  { what: "Training data", open: "rarely", staged: "no", api: "no" },
  { what: "Compute infrastructure", open: "no", staged: "no", api: "no" },
  { what: "Safety evaluations", open: "varies", staged: "shared with partners", api: "varies" },
];

function Cell({ v }: { v: string }) {
  if (v === "yes") return <span className="inline-flex items-center gap-1.5 text-green-ink"><Check className="size-4" aria-hidden /> Open</span>;
  if (v === "no") return <span className="inline-flex items-center gap-1.5 text-ink-3"><Minus className="size-4" aria-hidden /> Closed</span>;
  return <span className="text-ink-2">{v.charAt(0).toUpperCase() + v.slice(1)}</span>;
}

export default function OpenModelInvestigation() {
  const sim = getScenario("open-model-dilemma");
  const hf = getScenario("hugging-face-incident");
  const glm = getScenario("glm-open-weight-cyber");
  const hfIncident = getIncident("hugging-face-agent-intrusion-2026");
  const forecast = getForecast("open-weight-cyber-gap-2027");
  const policy = getPolicy("governing-open-weight-release");

  const overview = (
    <div>
      <p className="max-w-2xl text-ink-2">The debate over open models is usually argued from one angle at a time. This investigation connects all three.</p>
      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        {directions.map((d) => (
          <section key={d.n} className="flex flex-col rounded-[18px] border border-line bg-elev p-5">
            <div className="flex items-center gap-3">
              <span className={`grid size-10 place-items-center rounded-xl ${d.tone}`}><d.icon className="size-5" aria-hidden /></span>
              <h3 className="font-display text-xl font-medium tracking-tight">{d.title}</h3>
            </div>
            <ul className="mt-4 space-y-2 border-t border-line pt-4">
              {d.questions.map((q) => <li key={q} className="leading-snug text-ink-2">{q}</li>)}
            </ul>
          </section>
        ))}
      </div>
      <figure className="mt-6 rounded-[18px] bg-accent-soft p-6">
        <p className="font-mono text-xs text-accent-ink">{"// the reconciled question"}</p>
        <blockquote className="mt-2 font-display text-2xl leading-snug tracking-tight text-balance">
          How should society manage access to increasingly powerful AI systems while preserving innovation, safety, and international stability?
        </blockquote>
      </figure>
    </div>
  );

  const why = (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-2xl tracking-tight">Why do AI companies release models?</h2>
        <p className="mt-2 max-w-2xl text-ink-2">Pick the incentives you care about and see which release strategy they favour.</p>
        <div className="mt-5"><IncentivesExplorer /></div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h3 className="font-display text-xl font-medium tracking-tight">“Open weights” is not “open everything”.</h3>
          <p className="mt-2 leading-relaxed text-ink-2">Publishing weights lets anyone run and modify a model. But training data, recipe, infrastructure and safety evaluations may stay private. Release is a gradient, not a switch.</p>
          <p className="mt-2 text-sm text-ink-3">Typical patterns; individual releases vary.</p>
        </div>
        <div className="overflow-x-auto rounded-[18px] border border-line bg-elev">
          <table className="w-full min-w-[520px] text-left text-[0.95rem]">
            <caption className="sr-only">What is typically open under each release strategy</caption>
            <thead>
              <tr className="border-b border-line text-sm">
                <th scope="col" className="p-3 font-medium">Component</th>
                <th scope="col" className="p-3 font-medium">Open-weight</th>
                <th scope="col" className="p-3 font-medium">Staged</th>
                <th scope="col" className="p-3 font-medium">API only</th>
              </tr>
            </thead>
            <tbody>
              {layers.map((l) => (
                <tr key={l.what} className="border-b border-line last:border-0">
                  <th scope="row" className="p-3 font-medium">{l.what}</th>
                  <td className="p-3"><Cell v={l.open} /></td>
                  <td className="p-3"><Cell v={l.staged} /></td>
                  <td className="p-3"><Cell v={l.api} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const simulator = sim && (
    <div className="scanline grid items-center gap-8 overflow-hidden rounded-[22px] border border-line bg-elev p-6 sm:p-8 lg:grid-cols-2">
      <div>
        <h2 className="font-display text-display tracking-[-0.03em]">You lead the company. Choose how to release.</h2>
        <p className="mt-3 leading-relaxed text-ink-2">Follow each choice immediately, at six months, one year and three years — across innovation, cybersecurity, competition, public safety and international stability.</p>
        <LinkButton href="/scenarios/open-model-dilemma" size="lg" className="mt-6">Start the simulation <ArrowRight className="size-4" aria-hidden /></LinkButton>
        <p className="mt-4 text-sm text-ink-3">Hypothetical branches illustrate possible pathways. They are not predictions.</p>
      </div>
      <ul className="grid grid-cols-2 gap-3">
        {sim.nodes[sim.startNode].choices!.map((c, i) => (
          <li key={c.id} className="rounded-xl border border-line bg-paper p-4">
            <span className="font-mono text-sm text-accent-ink">option {["A", "B", "C", "D"][i]}</span>
            <p className="mt-1.5 font-medium leading-snug">{c.label.replace(/^[A-D]\.\s*/, "")}</p>
          </li>
        ))}
      </ul>
    </div>
  );

  const cases = (
    <div>
      <p className="max-w-2xl text-ink-2">Two sourced investigations, carefully separating what is established from what is not.</p>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {[
          { s: hf, fallbackTitle: "The 2026 Hugging Face incident", text: "Autonomous agents running in an AI developer's cyber-capability evaluation reached Hugging Face's production systems. The attacker-side models were internal research models, not a publicly released open-weight model; Hugging Face then used an open-weight model defensively to analyse the attack.", motif: "incident" as const },
          { s: glm, fallbackTitle: "GLM and open-weight cyber capabilities", text: "NIST's Center for AI Standards and Innovation assessed Z.ai's downloadable GLM models in 2026, finding GLM-5.3 the most cyber-capable open-weight model to date while trailing U.S. frontier models. GLM did not cause the Hugging Face attack.", motif: "shield" as const },
        ].map((c) => {
          const inner = (
            <>
              <Cover motif={c.motif} seed={c.fallbackTitle} className="aspect-[16/6] w-full" />
              <div className="p-5">
                <StatusBadge status={c.motif === "incident" ? "documented" : "research"} long />
                <h3 className="mt-3 font-display text-xl font-medium tracking-tight">{c.s?.title ?? c.fallbackTitle}</h3>
                <p className="mt-2 leading-relaxed text-ink-2">{c.text}</p>
                {c.s && <span className="mt-4 inline-flex items-center gap-2 font-medium text-accent-ink">Read the case study <ArrowRight className="size-4" aria-hidden /></span>}
              </div>
            </>
          );
          return c.s ? (
            <Link key={c.fallbackTitle} href={`/scenarios/${c.s.id}`} className="brackets overflow-hidden rounded-[18px] border border-line bg-elev">{inner}</Link>
          ) : (
            <div key={c.fallbackTitle} className="overflow-hidden rounded-[18px] border border-line bg-elev">{inner}</div>
          );
        })}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {hfIncident && <LinkButton href={`/incidents/${hfIncident.id}`} variant="secondary" size="sm">Incident record</LinkButton>}
        {forecast && <LinkButton href={`/futures/forecasts/${forecast.id}`} variant="secondary" size="sm">Forecast: open vs closed gap</LinkButton>}
        {policy && <LinkButton href={`/futures/policy/${policy.id}`} variant="secondary" size="sm">Policy options for open weights</LinkButton>}
      </div>
    </div>
  );

  const sources = (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr]">
      <p className="text-ink-2">Primary documents and research underpinning this investigation.</p>
      <SourceList sources={pick("ntiaOpenWeights", "kapoorOpen", "segerOpen", "solaimanGradient", "lermenLora", "qiFinetune", "caisiGlm52", "caisiGlm53", "hfDisclosure", "openaiJoint", "openaiRoadAhead", "metrHf", "bis2022", "sastryCompute")} />
    </div>
  );

  return (
    <>
      <HudHeader
        tone="coral"
        fileNo="OM-0001"
        eyebrow="featured investigation"
        meta={["4 release strategies", "3 case studies"]}
        title="The Open Model Dilemma"
        lede="Does releasing powerful AI models make society safer or more dangerous?"
        aside={
          <div className="relative hidden aspect-[16/10] overflow-hidden rounded-xl border border-white/15 lg:block">
            <Cover motif="network" seed="investigation-hero" className="size-full opacity-90" />
            <span className="absolute left-2.5 top-2.5 rounded-md bg-[#0b0e13]/85 px-2 py-1 font-mono text-[0.7rem] text-[var(--tone)]">{"investigation · open weights"}</span>
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/scenarios/open-model-dilemma" className="inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--tone)] px-5 font-medium text-[#0b0e13] transition-shadow hover:shadow-[0_0_24px_-4px_var(--tone)]">Run the decision simulator <ArrowRight className="size-4" aria-hidden /></Link>
          <Link href="/learn/read/open-model-dilemma" className="inline-flex h-11 items-center rounded-xl border border-white/25 px-5 font-medium text-white hover:border-white">Read the briefing</Link>
        </div>
      </HudHeader>
      <Container wide className="py-6">
        <HowTo
          steps={[
            { title: "Get the overview", text: "Three angles on one question." },
            { title: "See why labs release", text: "Toggle incentives, compare strategies." },
            { title: "Make the call", text: "Run the simulator over three years." },
            { title: "Check the evidence", text: "2026 case studies and sources." },
          ]}
        />
        <div className="mt-6">
          <Tabs
            label="Investigation sections"
            variant="bar"
            sticky
            tabs={[
              { id: "overview", label: "Overview", content: overview },
              { id: "why", label: "Why release?", content: why },
              ...(simulator ? [{ id: "simulator", label: "▶ Simulator", content: simulator }] : []),
              { id: "cases", label: "Case studies", content: cases },
              { id: "sources", label: "Sources", content: sources },
            ]}
          />
        </div>
      </Container>
    </>
  );
}
