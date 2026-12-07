import type { Scenario, PathwayStep, Pathway } from "@/lib/types";
import { getScenario, getIncident, getForecast, getPolicy } from "@/content";
import { pathways, getQuiz } from "@/content/learn-registry";

/** Every word a reader sees on a reading page. */
function readingWords(s: Scenario) {
  const text = [
    ...s.chapters.flatMap((c) => [c.title, ...c.body, ...(c.points ?? [])]),
    ...s.stakeholders.map((p) => `${p.name} ${p.role} ${p.perspective}`),
    ...s.reflection,
  ].join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}

/** Estimated reading time at ~200 words a minute, never under two minutes. */
export function readingMinutes(s: Scenario) {
  return Math.max(2, Math.ceil(readingWords(s) / 200));
}

export interface ResolvedStep {
  title: string;
  href: string;
  label: string;
  minutes?: number;
}

/** Turns a pathway step into something linkable. Undefined when the content is missing. */
export function resolveStep(step: PathwayStep): ResolvedStep | undefined {
  switch (step.kind) {
    case "reading": {
      const s = getScenario(step.id);
      return s && { title: s.title, href: `/learn/read/${s.id}`, label: "Reading", minutes: readingMinutes(s) };
    }
    case "scenario": {
      const s = getScenario(step.id);
      return s && { title: s.title, href: `/scenarios/${s.id}`, label: "Interactive scenario", minutes: s.minutes };
    }
    case "incident": {
      const s = getIncident(step.id);
      return s && { title: s.title, href: `/incidents/${s.id}`, label: "Real incident" };
    }
    case "forecast": {
      const s = getForecast(step.id);
      return s && { title: s.shortTitle, href: `/futures/forecasts/${s.id}`, label: "Forecast question" };
    }
    case "policy": {
      const s = getPolicy(step.id);
      return s && { title: s.title, href: `/futures/policy/${s.id}`, label: "Policy comparison" };
    }
    case "quiz": {
      const s = getQuiz(step.id);
      return s && { title: s.title, href: `/learn/${s.id}`, label: "Quiz", minutes: Math.max(2, Math.ceil(s.questions.length / 2)) };
    }
  }
}

/** The first pathway that includes this reading, with the step that follows it. */
export function pathwayContext(kind: PathwayStep["kind"], id: string): { pathway: Pathway; index: number; next?: ResolvedStep & { note: string } } | undefined {
  for (const p of pathways) {
    const index = p.steps.findIndex((st) => st.kind === kind && st.id === id);
    if (index === -1) continue;
    const nextStep = p.steps[index + 1];
    const resolved = nextStep && resolveStep(nextStep);
    return { pathway: p, index, next: resolved ? { ...resolved, note: nextStep.note } : undefined };
  }
}
