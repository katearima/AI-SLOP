import Link from "next/link";
import { ArrowRight, Compass, Scale, Telescope, GraduationCap, FileWarning, Users } from "lucide-react";
import { HeroArt } from "@/components/art/HeroArt";
import { Cover } from "@/components/art/Cover";
import { Container, StatusBadge, statusMeta, formatDate } from "@/components/ui";
import { RoleGate } from "@/components/RoleCards";
import { HowTo } from "@/components/HowTo";
import { IncidentTicker } from "@/components/IncidentTicker";
import { HudHeader } from "@/components/learn/HudHeader";
import { scenarios, incidents, forecasts, getScenario } from "@/content";
import type { EvidenceStatus } from "@/lib/types";

const starts = [
  {
    href: "/life",
    icon: Compass,
    want: "See how AI affects my daily life",
    what: "Short scenarios about scams, privacy, health, school and work.",
    cta: "Explore everyday AI",
  },
  {
    href: "/decision-lab",
    icon: Scale,
    want: "Make the hard calls myself",
    what: "Run an AI lab, a government or a school. Every choice has trade-offs.",
    cta: "Enter the decision lab",
  },
  {
    href: "/futures",
    icon: Telescope,
    want: "Explore what could happen next",
    what: "Forecast questions, possible futures and policy options side by side.",
    cta: "Open the futures desk",
  },
  {
    href: "/learn",
    icon: GraduationCap,
    want: "Read and learn at my own pace",
    what: "Short, sourced readings in a sensible order, with quizzes to check yourself.",
    cta: "Start reading",
  },
];

export default function Home() {
  const flagship = getScenario("open-model-dilemma");
  const quick = [...scenarios].filter((s) => s.track === "life").sort((a, b) => a.minutes - b.minutes).slice(0, 2);
  const recent = [...incidents].sort((a, b) => b.date.localeCompare(a.date));
  const openQuestions = forecasts.slice(0, 3);

  return (
    <>
      <RoleGate />

      {/* Hero */}
      <HudHeader
        tone="violet"
        fileNo="ARL-0001"
        eyebrow="interactive AI literacy"
        meta={["no account needed", `${scenarios.length} simulations`, `${incidents.length} incidents on file`]}
        title="AI is already making decisions. Learn to question them."
        lede="Step into realistic situations, make the call, and watch the consequences spread. Every real-world claim links to its source."
        animate={false}
        aside={
          <div className="relative overflow-hidden rounded-xl border border-white/15 bg-elev">
            <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-[0.75rem] text-ink-3">
              <span className="flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-coral animate-blink" aria-hidden /> monitoring society</span>
              <span>4 futures branching</span>
            </div>
            <HeroArt className="w-full" />
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Link href={quick[0] ? `/scenarios/${quick[0].id}` : "/scenarios"} className="inline-flex h-12 items-center gap-2 rounded-xl bg-[var(--tone)] px-6 font-medium text-[#0b0e13] transition-shadow hover:shadow-[0_0_24px_-4px_var(--tone)]">
            Try a {quick[0]?.minutes ?? 10}-minute scenario <ArrowRight className="size-4" aria-hidden />
          </Link>
          <a href="#start" className="inline-flex h-12 items-center rounded-xl border border-white/25 px-6 font-medium text-white hover:border-white">
            Help me choose
          </a>
        </div>
        <dl className="mt-7 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-5">
          {[
            ["simulations", scenarios.length],
            ["real incidents", incidents.length],
            ["open questions", forecasts.length],
          ].map(([k, v]) => (
            <div key={k as string}>
              <dd className="font-display text-3xl tabular-nums text-white">{v}</dd>
              <dt className="font-mono text-xs text-[var(--hud-dim)]">{k}</dt>
            </div>
          ))}
        </dl>
      </HudHeader>

      <IncidentTicker items={recent.slice(0, 8)} />

      {/* Start here */}
      <section id="start" className="scroll-mt-20 py-12 md:py-16">
        <Container wide>
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="cap">{"// start here"}</p>
              <h2 className="mt-2 font-display text-display tracking-[-0.03em]">What do you want to do?</h2>
            </div>
            <p className="max-w-md text-ink-2">Pick one. You can switch any time, and your progress saves in this browser.</p>
          </div>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {starts.map(({ href, icon: Icon, want, what, cta }) => (
              <li key={href}>
                <Link href={href} className="brackets group flex h-full flex-col rounded-[18px] border border-line bg-elev p-5 transition-colors hover:border-line-strong">
                  <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent-ink"><Icon className="size-5" aria-hidden /></span>
                  <span className="mt-4 font-mono text-xs text-ink-3">I want to…</span>
                  <span className="mt-1 font-display text-xl font-medium leading-snug tracking-tight">{want}</span>
                  <span className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-ink-2">{what}</span>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-medium text-accent-ink">
                    {cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/incidents" className="pill"><FileWarning className="size-3.5" aria-hidden /> Just show me what really happened</Link>
            <Link href="/educators" className="pill"><Users className="size-3.5" aria-hidden /> I&apos;m a teacher</Link>
            <Link href="/research" className="pill">I&apos;m a researcher</Link>
            <Link href="/scenarios" className="pill">Browse all {scenarios.length} scenarios</Link>
          </div>
        </Container>
      </section>

      {/* How it works + labels */}
      <section className="pb-12 md:pb-16">
        <Container wide className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <HowTo
            title="How a scenario works"
            steps={[
              { title: "Read the situation", text: "Who you are, what is happening, who is affected." },
              { title: "Make a choice", text: "Weigh the arguments for and against, then decide." },
              { title: "See the fallout", text: "Short- and long-term effects. Rewind and try another path." },
            ]}
          />
          <section aria-labelledby="labels-title" className="rounded-2xl border border-line bg-elev p-4 sm:p-5">
            <p id="labels-title" className="cap">{"// every claim is labelled"}</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {(["documented", "hypothetical", "possible-future", "forecast", "research", "policy"] as EvidenceStatus[]).map((s) => (
                <li key={s} title={statusMeta[s].description}><StatusBadge status={s} /></li>
              ))}
            </ul>
            <Link href="/about#methodology" className="mt-3 inline-block text-sm font-medium text-accent-ink hover:underline">What the labels mean</Link>
          </section>
        </Container>
      </section>

      {/* Featured */}
      {flagship && (
        <section className="border-y border-line bg-paper-2 py-12 md:py-16">
          <Container wide className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
            <Link href="/investigations/open-model-dilemma" className="brackets group relative grid overflow-hidden rounded-[22px] border border-line bg-elev md:grid-cols-[1fr_1.1fr]">
              <div className="scanline relative min-h-[220px]">
                <Cover motif={flagship.cover} seed={flagship.id} className="absolute inset-0 size-full" />
                <span className="absolute left-3 top-3 rounded-md bg-ink px-2 py-1 font-mono text-[0.7rem] text-paper">featured investigation</span>
              </div>
              <div className="flex flex-col p-6">
                <div><StatusBadge status={flagship.status} /></div>
                <h2 className="mt-3 font-display text-3xl tracking-[-0.03em]">{flagship.title}</h2>
                <p className="mt-2 flex-1 leading-relaxed text-ink-2">{flagship.subtitle}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-medium text-accent-ink">
                  Open the investigation <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </div>
            </Link>
            <div className="grid gap-4">
              {quick.map((s) => (
                <Link key={s.id} href={`/scenarios/${s.id}`} className="brackets group flex gap-4 rounded-[18px] border border-line bg-elev p-4">
                  <div className="relative w-28 shrink-0 overflow-hidden rounded-xl">
                    <Cover motif={s.cover} seed={s.id} className="absolute inset-0 size-full" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-ink-3">quick start · {s.minutes} min</p>
                    <p className="mt-1 font-display text-lg font-medium leading-snug">{s.title}</p>
                    <p className="mt-1 line-clamp-2 text-sm text-ink-2">{s.subtitle}</p>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Record + open questions */}
      <section className="py-12 md:py-16">
        <Container wide className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-[22px] border border-line bg-elev p-6">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display text-2xl tracking-tight">What actually happened</h2>
              <Link href="/incidents" className="text-sm font-medium text-accent-ink hover:underline">All {incidents.length} incidents</Link>
            </div>
            <ul className="mt-4 divide-y divide-line">
              {recent.slice(0, 4).map((i) => (
                <li key={i.id}>
                  <Link href={`/incidents/${i.id}`} className="group flex gap-4 py-3">
                    <time dateTime={i.date} className="w-20 shrink-0 font-mono text-xs leading-6 text-coral-ink">{formatDate(i.date, { year: "numeric", month: "short" })}</time>
                    <span className="font-medium leading-snug group-hover:text-accent-ink">{i.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[22px] border border-line bg-elev p-6">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display text-2xl tracking-tight">Questions nobody can answer yet</h2>
              <Link href="/futures#forecasts" className="text-sm font-medium text-accent-ink hover:underline">All forecasts</Link>
            </div>
            <ul className="mt-4 divide-y divide-line">
              {openQuestions.map((f) => (
                <li key={f.id}>
                  <Link href={`/futures/forecasts/${f.id}`} className="group flex gap-4 py-3">
                    <span className="w-20 shrink-0 font-mono text-xs leading-6 text-cyan-ink">by {formatDate(f.resolutionDate, { year: "numeric", month: "short" })}</span>
                    <span className="min-w-0">
                      <span className="block font-medium leading-snug group-hover:text-accent-ink">{f.shortTitle}</span>
                      <span className="font-mono text-xs text-ink-3">{f.probability ? `${Math.round(f.probability.value * 100)}% — ${f.probability.by}` : "no published estimate · add yours"}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
