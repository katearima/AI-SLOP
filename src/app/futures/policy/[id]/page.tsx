import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { policies, getPolicy, getScenario } from "@/content";
import { Container, StatusBadge, formatDate, LinkButton } from "@/components/ui";
import { SourceList } from "@/components/Evidence";
import { PolicyCompare } from "@/components/PolicyCompare";
import { HudHeader } from "@/components/learn/HudHeader";
import { fileNumber } from "@/components/learn/tone";

export function generateStaticParams() {
  return policies.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/futures/policy/[id]">): Promise<Metadata> {
  const { id } = await params;
  const p = getPolicy(id);
  return p ? { title: p.title, description: p.question } : {};
}

export default async function PolicyPage({ params }: PageProps<"/futures/policy/[id]">) {
  const { id } = await params;
  const p = getPolicy(id);
  if (!p) notFound();
  const related = p.relatedScenario ? getScenario(p.relatedScenario) : undefined;
  return (
    <article>
      <HudHeader
        tone="lime"
        fileNo={fileNumber(p.id)}
        back={{ href: "/futures#policy", label: "All policy questions" }}
        meta={["policy comparison", `${p.options.length} options`, "no recommendation given", `reviewed ${formatDate(p.lastReviewed)}`]}
        title={p.title}
        lede={p.question}
        size="md"
        aside={
          <details className="group rounded-xl border border-white/15 bg-white/[0.04] p-4 open:bg-white/[0.07]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-medium text-white">
              <span><span className="font-mono text-xs text-[var(--tone)]">{"// "}</span>Why is this debated?</span>
              <ChevronDown className="size-4 text-[var(--hud-dim)] transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-[#c3c9d4]">{p.context}</p>
          </details>
        }
      >
        <span className="inline-block rounded-md bg-white px-1.5 py-0.5"><StatusBadge status="policy" long /></span>
      </HudHeader>
      <section className="py-7 md:py-9">
        <Container wide>
          <PolicyCompare options={p.options} />
          {related && (
            <div className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-elev p-5">
              <p className="flex-1 text-ink-2">See these trade-offs play out in an interactive scenario: <strong className="font-medium text-ink">{related.title}</strong></p>
              <LinkButton href={`/scenarios/${related.id}`} size="sm">Play the scenario</LinkButton>
            </div>
          )}
        </Container>
      </section>
      <section className="border-t border-line bg-paper-2 py-8 md:py-10">
        <Container wide className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="font-display text-2xl tracking-tight">Sources and precedents</h2>
          <SourceList sources={p.sources} />
        </Container>
      </section>
    </article>
  );
}
