import { z } from "zod";
import type { Scenario, Incident, Forecast, PolicyAnalysis } from "./types";

/**
 * Structural schema + graph validation for scenarios.
 * Used by the admin editor (live) and by the test-suite over all seed content.
 */

const evidence = z.enum(["documented", "hypothetical", "possible-future", "research", "forecast", "policy"]);
const isoDate = z.string().regex(/^\d{4}-\d{2}(-\d{2})?$/, "Use YYYY-MM-DD or YYYY-MM");

export const sourceSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(3),
  publisher: z.string().min(2),
  /** An absolute URL, or a site-relative path for files served from public/ (e.g. /research/deck.pdf). */
  url: z.union([z.url(), z.string().regex(/^\/[^\s/][^\s]*$/, "Use a full URL or a path starting with /")]),
  date: isoDate.optional(),
  kind: z.enum(["primary", "government", "academic", "court", "company", "journalism", "analysis"]),
  note: z.string().optional(),
});

const choiceSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(2),
  summary: z.string().min(10),
  argumentsFor: z.array(z.string().min(3)).min(1, "Each choice needs at least one argument for"),
  argumentsAgainst: z.array(z.string().min(3)).min(1, "Each choice needs at least one argument against"),
  assumptions: z.array(z.string()).optional(),
  next: z.string().min(1),
});

const nodeSchema = z.object({
  id: z.string().min(1),
  kind: z.enum(["narrative", "decision", "outcome", "ending"]),
  title: z.string().min(2),
  timeLabel: z.string().optional(),
  status: evidence.optional(),
  body: z.array(z.string().min(1)).min(1, "Node needs narrative text"),
  events: z.array(z.object({ when: z.string(), text: z.string() })).optional(),
  callout: z.object({ title: z.string(), text: z.string(), tone: z.enum(["info", "warning", "evidence"]).optional() }).optional(),
  reactions: z
    .array(z.object({ stakeholderId: z.string(), reaction: z.string(), stance: z.enum(["supportive", "opposed", "mixed", "concerned"]) }))
    .optional(),
  outcome: z
    .object({ immediate: z.array(z.string()).optional(), longTerm: z.array(z.string()).optional(), unintended: z.array(z.string()).optional() })
    .optional(),
  metrics: z.record(z.string(), z.number().min(-2).max(2)).optional(),
  prompt: z.string().optional(),
  choices: z.array(choiceSchema).optional(),
  next: z.string().optional(),
  sourceIds: z.array(z.string()).optional(),
  verdict: z
    .object({
      tier: z.enum(["best", "mixed", "worst"]),
      headline: z.string().min(10),
      gains: z.array(z.string().min(1)),
      losses: z.array(z.string().min(1)),
      spotlight: z.boolean().optional(),
    })
    .optional(),
});

const chartSchema = z
  .object({
    id: z.string().min(1),
    kind: z.enum(["bar", "column", "line"]),
    title: z.string().min(3),
    caption: z.string().min(3),
    categories: z.array(z.string().min(1)).min(1),
    categoryLabel: z.string().optional(),
    valueLabel: z.string().optional(),
    legendTitle: z.string().optional(),
    runs: z.number().int().positive().optional(),
    wide: z.boolean().optional(),
    series: z.array(z.object({ name: z.string().min(1), values: z.array(z.number().min(0).max(100)), muted: z.boolean().optional(), color: z.enum(["blue", "yellow", "red"]).optional() })).min(1).max(3, "Use at most three series"),
    approximate: z.boolean().optional(),
  })
  .refine((c) => c.series.every((s) => s.values.length === c.categories.length), "Each series needs one value per category");

export const scenarioSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/, "id must be kebab-case"),
  title: z.string().min(3),
  subtitle: z.string().min(3),
  description: z.string().min(20),
  track: z.enum(["life", "decision", "futures", "investigation"]),
  category: z.string().min(2),
  audience: z.array(z.string()).min(1),
  difficulty: z.enum(["introductory", "intermediate", "advanced"]),
  minutes: z.number().int().positive(),
  objectives: z.array(z.string()).min(1, "Add at least one learning objective"),
  tags: z.array(z.string()).min(1),
  status: evidence,
  publication: z.enum(["draft", "published"]),
  version: z.number().int().positive(),
  lastReviewed: isoDate,
  cover: z.string(),
  roleLabel: z.string().optional(),
  chapters: z
    .array(z.object({ id: z.string(), title: z.string(), body: z.array(z.string()).min(1), status: evidence.optional(), sourceIds: z.array(z.string()).optional(), points: z.array(z.string()).optional(), charts: z.array(chartSchema).optional() }))
    .min(1, "Add at least an introduction chapter"),
  stakeholders: z.array(z.object({ id: z.string(), name: z.string(), role: z.string(), priorities: z.array(z.string()), perspective: z.string() })),
  metrics: z.array(z.object({ key: z.string(), label: z.string(), higherMeans: z.string(), polarity: z.enum(["higher-better", "lower-better", "neutral"]).optional() })).optional(),
  verdictBasis: z.string().min(10).optional(),
  startNode: z.string().min(1),
  nodes: z.record(z.string(), nodeSchema),
  reflection: z.array(z.string()).min(1, "Add reflection questions"),
  discussion: z.array(z.string()).min(1, "Add discussion questions"),
  sources: z.array(sourceSchema),
  related: z.object({ incidents: z.array(z.string()).optional(), forecasts: z.array(z.string()).optional(), scenarios: z.array(z.string()).optional() }).optional(),
  featured: z.boolean().optional(),
});

export interface ValidationIssue {
  level: "error" | "warning";
  path: string;
  message: string;
}

export function validateScenario(input: unknown): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const parsed = scenarioSchema.safeParse(input);
  if (!parsed.success) {
    for (const i of parsed.error.issues) {
      issues.push({ level: "error", path: i.path.join(".") || "(root)", message: i.message });
    }
    return issues;
  }
  const s = input as Scenario;
  const nodeIds = new Set(Object.keys(s.nodes));
  const sourceIds = new Set(s.sources.map((x) => x.id));
  const stakeholderIds = new Set(s.stakeholders.map((x) => x.id));
  const metricKeys = new Set((s.metrics ?? []).map((m) => m.key));

  if (!nodeIds.has(s.startNode)) issues.push({ level: "error", path: "startNode", message: `Start node "${s.startNode}" does not exist` });

  const dupSources = s.sources.map((x) => x.id).filter((id, i, a) => a.indexOf(id) !== i);
  for (const d of new Set(dupSources)) issues.push({ level: "error", path: "sources", message: `Duplicate source id "${d}"` });

  for (const [key, n] of Object.entries(s.nodes)) {
    const p = `nodes.${key}`;
    if (n.id !== key) issues.push({ level: "error", path: p, message: `Node key "${key}" does not match its id "${n.id}"` });

    if (n.kind === "decision") {
      if (!n.choices || n.choices.length < 2) issues.push({ level: "error", path: p, message: "Decision node needs at least two choices" });
      if (!n.prompt) issues.push({ level: "warning", path: p, message: "Decision node has no prompt" });
    }
    if (n.kind !== "decision" && n.choices?.length) issues.push({ level: "error", path: p, message: "Only decision nodes may have choices" });
    if ((n.kind === "narrative" || n.kind === "outcome") && !n.next) {
      issues.push({ level: "error", path: p, message: `${n.kind} node has no "next" — use kind "ending" for terminal nodes` });
    }
    if (n.kind === "ending" && (n.next || n.choices?.length)) issues.push({ level: "error", path: p, message: "Ending node must not continue" });
    if (n.next && !nodeIds.has(n.next)) issues.push({ level: "error", path: `${p}.next`, message: `Broken link to "${n.next}"` });
    if (n.kind === "outcome" && !n.outcome) issues.push({ level: "warning", path: p, message: "Outcome node has no outcome block (immediate / long-term / unintended)" });

    const choiceIds = new Set<string>();
    for (const c of n.choices ?? []) {
      if (choiceIds.has(c.id)) issues.push({ level: "error", path: `${p}.choices`, message: `Duplicate choice id "${c.id}"` });
      choiceIds.add(c.id);
      if (!nodeIds.has(c.next)) issues.push({ level: "error", path: `${p}.choices.${c.id}`, message: `Broken branch link to "${c.next}"` });
    }
    for (const sid of n.sourceIds ?? []) {
      if (!sourceIds.has(sid)) issues.push({ level: "error", path: `${p}.sourceIds`, message: `Unknown source "${sid}"` });
    }
    for (const r of n.reactions ?? []) {
      if (!stakeholderIds.has(r.stakeholderId)) issues.push({ level: "error", path: `${p}.reactions`, message: `Unknown stakeholder "${r.stakeholderId}"` });
    }
    for (const k of Object.keys(n.metrics ?? {})) {
      if (!metricKeys.has(k)) issues.push({ level: "error", path: `${p}.metrics`, message: `Metric "${k}" is not defined in scenario.metrics` });
    }
    if ((n.status ?? s.status) === "documented" && !(n.sourceIds?.length)) {
      issues.push({ level: "warning", path: p, message: "Documented content should cite sources" });
    }
  }

  for (const ch of s.chapters) {
    for (const sid of ch.sourceIds ?? []) {
      if (!sourceIds.has(sid)) issues.push({ level: "error", path: `chapters.${ch.id}`, message: `Unknown source "${sid}"` });
    }
  }

  // Reachability
  const reachable = reachableNodes(s);
  for (const id of nodeIds) {
    if (!reachable.has(id)) issues.push({ level: "error", path: `nodes.${id}`, message: "Unreachable node — no choice or link leads here" });
  }
  // Every path must end
  const endings = [...nodeIds].filter((id) => s.nodes[id].kind === "ending");
  if (endings.length === 0) issues.push({ level: "error", path: "nodes", message: "Scenario has no ending node" });
  if (hasCycle(s)) issues.push({ level: "error", path: "nodes", message: "Scenario graph contains a cycle" });

  // Verdicts: ending-only, all-or-nothing, with a stated yardstick and at most one spotlight per tier.
  const withVerdict = [...nodeIds].filter((id) => s.nodes[id].verdict);
  for (const id of withVerdict) {
    if (s.nodes[id].kind !== "ending") issues.push({ level: "error", path: `nodes.${id}.verdict`, message: "Only ending nodes may have a verdict" });
  }
  if (withVerdict.length > 0) {
    if (!s.verdictBasis) issues.push({ level: "error", path: "verdictBasis", message: "Endings have verdicts but the scenario does not say how they are judged" });
    for (const id of endings) {
      if (!s.nodes[id].verdict) issues.push({ level: "error", path: `nodes.${id}`, message: "Ending has no verdict while other endings do" });
    }
    for (const tier of ["best", "worst"] as const) {
      const spot = withVerdict.filter((id) => s.nodes[id].verdict?.tier === tier && s.nodes[id].verdict?.spotlight);
      if (spot.length > 1) issues.push({ level: "error", path: "nodes", message: `More than one spotlighted "${tier}" ending: ${spot.join(", ")}` });
    }
  }

  if (s.status === "documented" && s.sources.length === 0) issues.push({ level: "error", path: "sources", message: "Documented scenario has no sources" });
  if (s.sources.length === 0) issues.push({ level: "warning", path: "sources", message: "No supporting sources listed" });
  if (s.stakeholders.length === 0) issues.push({ level: "warning", path: "stakeholders", message: "No stakeholders defined" });

  return issues;
}

export function reachableNodes(s: Pick<Scenario, "nodes" | "startNode">): Set<string> {
  const seen = new Set<string>();
  const stack = [s.startNode];
  while (stack.length) {
    const id = stack.pop()!;
    if (seen.has(id) || !s.nodes[id]) continue;
    seen.add(id);
    const n = s.nodes[id];
    if (n.next) stack.push(n.next);
    for (const c of n.choices ?? []) stack.push(c.next);
  }
  return seen;
}

function hasCycle(s: Scenario): boolean {
  const state: Record<string, 0 | 1 | 2> = {};
  const visit = (id: string): boolean => {
    if (!s.nodes[id]) return false;
    if (state[id] === 1) return true;
    if (state[id] === 2) return false;
    state[id] = 1;
    const n = s.nodes[id];
    const nexts = [...(n.next ? [n.next] : []), ...(n.choices ?? []).map((c) => c.next)];
    for (const x of nexts) if (visit(x)) return true;
    state[id] = 2;
    return false;
  };
  return visit(s.startNode);
}

/* ------------------------- other content types ------------------------ */

export function validateIncident(i: Incident): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const req: (keyof Incident)[] = ["title", "date", "location", "technology", "summary", "affected", "lastReviewed"];
  for (const k of req) if (!i[k]) issues.push({ level: "error", path: `${i.id}.${k}`, message: `Missing ${k}` });
  if (!i.sources.length) issues.push({ level: "error", path: `${i.id}.sources`, message: "Incident has no sources" });
  for (const s of i.sources) {
    const r = sourceSchema.safeParse(s);
    if (!r.success) issues.push({ level: "error", path: `${i.id}.sources.${s.id}`, message: r.error.issues[0].message });
  }
  if (!i.whatHappened.length || !i.lessons.length) issues.push({ level: "error", path: i.id, message: "Incident needs narrative and lessons" });
  return issues;
}

export function validateForecast(f: Forecast): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  if (!f.resolutionCriteria.length) issues.push({ level: "error", path: f.id, message: "Forecast needs resolution criteria" });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(f.resolutionDate)) issues.push({ level: "error", path: f.id, message: "Resolution date must be YYYY-MM-DD" });
  if (f.probability) {
    if (!f.sources.some((s) => s.id === f.probability!.sourceId)) issues.push({ level: "error", path: f.id, message: "Probability must cite a listed source" });
  }
  for (const h of f.history) {
    if (h.probability !== null && !h.sourceId) issues.push({ level: "error", path: f.id, message: "Every historical probability must cite a source" });
  }
  if (!f.sources.length) issues.push({ level: "error", path: f.id, message: "Forecast needs sources" });
  return issues;
}

export function validatePolicy(p: PolicyAnalysis): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  if (p.options.length < 2) issues.push({ level: "error", path: p.id, message: "Policy analysis needs at least two options" });
  for (const o of p.options) {
    for (const k of ["benefits", "costs", "stakeholders", "challenges", "unintended", "precedents"] as const) {
      if (!o[k].length) issues.push({ level: "error", path: `${p.id}.${o.id}`, message: `Option missing ${k}` });
    }
  }
  return issues;
}
