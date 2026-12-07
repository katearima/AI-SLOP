"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Play } from "lucide-react";
import type { Scenario } from "@/lib/types";
import { useScenarioProgress } from "@/lib/store/hooks";
import { ScenarioPlayer } from "./ScenarioPlayer";
import { START_SIMULATION_HASH } from "./mode";


/**
 * Lets the reader decide how to go through a scenario: play the simulation, or just read it.
 * The simulation only loads once they pick it. Anyone who already has progress goes straight back in.
 */
export function ModeChooser({ scenario, decisions, endings, readingMinutes }: { scenario: Scenario; decisions: number; endings: number; readingMinutes: number }) {
  const { progress, hydrated } = useScenarioProgress(scenario.id);
  const [chosen, setChosen] = useState(false);

  useEffect(() => {
    const fromHash = () => {
      if (window.location.hash.slice(1) !== START_SIMULATION_HASH) return;
      setChosen(true);
      // Hand the hash back to the tabs so the Play tab is selected and scrolled into view.
      window.location.hash = "play";
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  if (!hydrated) return <div aria-hidden className="min-h-[18rem]" />;
  if (chosen || progress) return <ScenarioPlayer scenario={scenario} />;

  return (
    <section aria-labelledby="mode-title">
      <h2 id="mode-title" className="font-display text-2xl tracking-tight">How do you want to go through it?</h2>
      <p className="mt-1 text-ink-2">Both cover the same story and sources. Pick whichever suits you.</p>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <button
          type="button"
          onClick={() => setChosen(true)}
          className="brackets group flex flex-col rounded-2xl border border-line bg-elev p-5 text-left transition-colors hover:border-line-strong"
        >
          <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent-ink"><Play className="size-5" aria-hidden /></span>
          <span className="mt-4 font-display text-xl font-medium tracking-tight">Play the simulation</span>
          <span className="mt-1.5 flex-1 leading-relaxed text-ink-2">Make the decisions yourself and see what follows. You can rewind and try another path.</span>
          <span className="mt-4 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 font-medium text-accent-ink">Start <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
            <span className="font-mono text-xs text-ink-3">~{scenario.minutes} min · {decisions} decisions · {endings} endings</span>
          </span>
        </button>
        <Link
          href={`/learn/read/${scenario.id}`}
          className="brackets group flex flex-col rounded-2xl border border-line bg-elev p-5 transition-colors hover:border-line-strong"
        >
          <span className="grid size-10 place-items-center rounded-xl bg-paper-2 text-ink-2"><BookOpen className="size-5" aria-hidden /></span>
          <span className="mt-4 font-display text-xl font-medium tracking-tight">Just read it</span>
          <span className="mt-1.5 flex-1 leading-relaxed text-ink-2">A short, sourced write-up of the same case. No choices to make.</span>
          <span className="mt-4 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 font-medium text-accent-ink">Read <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
            <span className="font-mono text-xs text-ink-3">~{readingMinutes} min</span>
          </span>
        </Link>
      </div>
    </section>
  );
}
