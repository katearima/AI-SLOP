"use client";

import { useState } from "react";
import { ArrowRight, ChevronDown, Plus, Minus, Lightbulb, AlertTriangle, FileSearch } from "lucide-react";
import type { Scenario, ScenarioNode, Choice } from "@/lib/types";
import { StatusBadge, cx } from "@/components/ui";
import { Speak } from "@/components/Speak";

const stanceStyle = {
  supportive: { label: "Supportive", cls: "bg-green-soft text-green-ink", glyph: "+" },
  opposed: { label: "Opposed", cls: "bg-coral-soft text-coral-ink", glyph: "−" },
  mixed: { label: "Mixed", cls: "bg-amber-soft text-amber-ink", glyph: "±" },
  concerned: { label: "Concerned", cls: "bg-ink/[0.07] text-ink-2", glyph: "!" },
} as const;

export function NodeView({
  scenario,
  node,
  onChoose,
  onContinue,
  stepNumber,
}: {
  scenario: Scenario;
  node: ScenarioNode;
  onChoose: (c: Choice) => void;
  onContinue: () => void;
  stepNumber: number;
}) {
  const status = node.status ?? scenario.status;
  const textForSpeech = [node.title, ...node.body, node.prompt ?? ""].join(". ");
  const stakeholder = (id: string) => scenario.stakeholders.find((s) => s.id === id);
  const sources = (node.sourceIds ?? []).map((id) => scenario.sources.find((s) => s.id === id)).filter(Boolean);

  return (
    <article aria-labelledby={`node-${node.id}`} className="rounded-[26px] border border-line bg-elev">
      <header className="flex flex-wrap items-center gap-3 border-b border-line px-6 py-4 sm:px-9">
        <span className="font-mono text-xs text-ink-3 tabular-nums">Step {stepNumber}</span>
        {node.timeLabel && (
          <span className="rounded-full bg-ink px-3 py-1 font-display text-xs font-semibold text-paper">{node.timeLabel}</span>
        )}
        <StatusBadge status={status} />
        <span className="ml-auto">
          <Speak text={textForSpeech} />
        </span>
      </header>

      <div className="px-6 py-8 sm:px-9 sm:py-10">
        <h3 id={`node-${node.id}`} tabIndex={-1} className="font-display text-3xl font-semibold tracking-[-0.025em] text-balance outline-none sm:text-4xl">
          {node.title}
        </h3>
        <div className="prose-lab mt-6">
          {node.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {node.events && node.events.length > 0 && (
          <ol className="mt-8 border-l-2 border-line-strong pl-6" aria-label="Timeline of events">
            {node.events.map((e, i) => (
              <li key={i} className="relative pb-4 last:pb-0">
                <span aria-hidden className="absolute -left-[31px] top-1.5 size-3 rounded-full border-2 border-paper bg-accent" />
                <span className="font-display text-sm font-semibold text-accent-ink">{e.when}</span>
                <p className="text-ink-2">{e.text}</p>
              </li>
            ))}
          </ol>
        )}

        {node.callout && (
          <aside
            className={cx(
              "mt-8 flex gap-4 rounded-2xl p-5",
              node.callout.tone === "warning" ? "bg-amber-soft" : node.callout.tone === "evidence" ? "bg-green-soft" : "bg-accent-soft",
            )}
          >
            {node.callout.tone === "warning" ? (
              <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-ink" aria-hidden />
            ) : node.callout.tone === "evidence" ? (
              <FileSearch className="mt-0.5 size-5 shrink-0 text-green-ink" aria-hidden />
            ) : (
              <Lightbulb className="mt-0.5 size-5 shrink-0 text-accent-ink" aria-hidden />
            )}
            <div>
              <p className="font-display font-semibold">{node.callout.title}</p>
              <p className="mt-1 leading-relaxed text-ink-2">{node.callout.text}</p>
            </div>
          </aside>
        )}

        {node.outcome && <OutcomeGrid outcome={node.outcome} />}

        {node.reactions && node.reactions.length > 0 && (
          <section className="mt-10" aria-label="Stakeholder reactions">
            <p className="font-mono text-xs text-ink-3">How stakeholders react</p>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {node.reactions.map((r, i) => {
                const st = stanceStyle[r.stance];
                const who = stakeholder(r.stakeholderId);
                return (
                  <li key={i} className="rounded-2xl border border-line p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-semibold">{who?.name ?? r.stakeholderId}</span>
                      <span className={cx("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold", st.cls)}>
                        <span aria-hidden>{st.glyph}</span> {st.label}
                      </span>
                    </div>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">{r.reaction}</p>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {sources.length > 0 && (
          <p className="mt-8 text-sm text-ink-3">
            Grounded in:{" "}
            {sources.map((s, i) => (
              <span key={s!.id}>
                <a href={s!.url} target="_blank" rel="noreferrer" className="text-accent-ink underline underline-offset-2">
                  {s!.title}
                </a>
                {i < sources.length - 1 ? "; " : ""}
              </span>
            ))}
          </p>
        )}
      </div>

      {node.kind === "decision" && node.choices && (
        <div className="border-t border-line bg-paper-2/60 px-6 py-8 sm:px-9">
          <p className="font-mono text-xs text-coral-ink">Your decision</p>
          <p className="mt-2 font-display text-2xl font-semibold tracking-tight">{node.prompt}</p>
          <ul className="mt-6 grid gap-3">
            {node.choices.map((c) => (
              <li key={c.id}>
                <ChoiceCard choice={c} onChoose={() => onChoose(c)} />
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-3">There is no correct answer. You can return and explore every option.</p>
        </div>
      )}

      {(node.kind === "narrative" || node.kind === "outcome") && node.next && (
        <div className="flex justify-end border-t border-line px-6 py-5 sm:px-9">
          <button
            type="button"
            onClick={onContinue}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 font-display font-semibold text-paper transition-colors hover:bg-accent-ink"
          >
            Continue{scenario.nodes[node.next]?.timeLabel ? ` — ${scenario.nodes[node.next].timeLabel}` : ""}
            <ArrowRight className="size-4" aria-hidden />
          </button>
        </div>
      )}
    </article>
  );
}

function ChoiceCard({ choice, onChoose }: { choice: Choice; onChoose: () => void }) {
  const [open, setOpen] = useState(false);
  const panel = `choice-${choice.id}-detail`;
  return (
    <div className={cx("rounded-2xl border bg-elev transition-colors", open ? "border-ink" : "border-line hover:border-line-strong")}>
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start">
        <div className="flex-1">
          <p className="font-display text-lg font-semibold tracking-tight">{choice.label}</p>
          <p className="mt-1 leading-relaxed text-ink-2">{choice.summary}</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panel}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line-strong px-4 text-sm font-semibold hover:border-ink"
          >
            Weigh it <ChevronDown className={cx("size-4 transition-transform", open && "rotate-180")} aria-hidden />
          </button>
          <button
            type="button"
            onClick={onChoose}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-ink px-4 text-sm font-semibold text-paper transition-colors hover:bg-accent-ink"
          >
            Choose <ArrowRight className="size-4" aria-hidden />
            <span className="sr-only">: {choice.label}</span>
          </button>
        </div>
      </div>
      {open && (
        <div id={panel} className="grid gap-5 border-t border-line p-5 md:grid-cols-2">
          <div>
            <p className="flex items-center gap-1.5 text-sm font-semibold text-green-ink">
              <Plus className="size-4" aria-hidden /> Arguments for
            </p>
            <ul className="mt-2 space-y-1.5 text-[0.95rem] text-ink-2">
              {choice.argumentsFor.map((a) => (
                <li key={a} className="flex gap-2">
                  <span aria-hidden className="mt-2.5 size-1 shrink-0 rounded-full bg-green" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="flex items-center gap-1.5 text-sm font-semibold text-coral-ink">
              <Minus className="size-4" aria-hidden /> Arguments against
            </p>
            <ul className="mt-2 space-y-1.5 text-[0.95rem] text-ink-2">
              {choice.argumentsAgainst.map((a) => (
                <li key={a} className="flex gap-2">
                  <span aria-hidden className="mt-2.5 size-1 shrink-0 rounded-full bg-coral" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
          {choice.assumptions && choice.assumptions.length > 0 && (
            <div className="md:col-span-2">
              <p className="text-sm font-semibold">You would be assuming…</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {choice.assumptions.map((a) => (
                  <li key={a} className="rounded-full bg-amber-soft px-3 py-1 text-sm text-amber-ink">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function OutcomeGrid({ outcome }: { outcome: NonNullable<ScenarioNode["outcome"]> }) {
  const cols = [
    { key: "immediate", title: "Immediate consequences", items: outcome.immediate, cls: "border-accent" },
    { key: "longTerm", title: "Long-term developments", items: outcome.longTerm, cls: "border-green" },
    { key: "unintended", title: "Unintended consequences", items: outcome.unintended, cls: "border-coral" },
  ].filter((c) => c.items && c.items.length);
  if (!cols.length) return null;
  return (
    <div className={cx("mt-10 grid gap-4", cols.length > 1 && "md:grid-cols-2", cols.length > 2 && "lg:grid-cols-3")}>
      {cols.map((c) => (
        <section key={c.key} className={cx("border-t-2 pt-4", c.cls)}>
          <h4 className="font-mono text-xs">{c.title}</h4>
          <ul className="mt-3 space-y-2 text-[0.95rem] leading-relaxed text-ink-2">
            {c.items!.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
