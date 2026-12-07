import type {
  Audience,
  Chapter,
  CoverMotif,
  Difficulty,
  EvidenceStatus,
  MetricDef,
  NodeKind,
  Scenario,
  ScenarioNode,
  Source,
  SourceKind,
  Stakeholder,
  Track,
} from "@/lib/types";
import { scenarioSchema, type ValidationIssue } from "@/lib/validate";

/* ------------------------------------------------------------------ */
/* Storage model                                                       */
/* ------------------------------------------------------------------ */

export const DRAFTS_KEY = "admin-drafts";

export interface VersionRecord {
  version: number;
  savedAt: string;
  note: string;
  json: string;
}

export interface StudioDraft {
  /** Stable internal key. Not the scenario id, which authors can edit. */
  key: string;
  /** Registry scenario this draft was forked from, if any. */
  baseId?: string;
  /** Last saved working copy. May be structurally invalid (e.g. after an import). */
  doc: unknown;
  savedAt: string;
  versions: VersionRecord[];
}

export type DraftStore = Record<string, StudioDraft>;

/** Module-level constant so useStored's server snapshot keeps a stable identity. */
export const EMPTY_DRAFTS: DraftStore = {};

export const repoKey = (id: string) => `repo:${id}`;

/* ------------------------------------------------------------------ */
/* Option lists                                                        */
/* ------------------------------------------------------------------ */

export const TRACKS: { value: Track; label: string }[] = [
  { value: "life", label: "AI in Your Life" },
  { value: "decision", label: "AI Decision Lab" },
  { value: "futures", label: "AI Futures" },
  { value: "investigation", label: "Investigation" },
];
export const trackLabel = (t: unknown) => TRACKS.find((x) => x.value === t)?.label ?? String(t ?? "—");

export const DIFFICULTIES: Difficulty[] = ["introductory", "intermediate", "advanced"];
export const STATUSES: EvidenceStatus[] = ["documented", "hypothetical", "possible-future", "research", "forecast", "policy"];
export const AUDIENCES: Audience[] = ["all", "student", "educator", "researcher", "middle-school", "high-school", "university", "adult"];
export const NODE_KINDS: NodeKind[] = ["narrative", "decision", "outcome", "ending"];
export const SOURCE_KINDS: SourceKind[] = ["primary", "government", "academic", "court", "company", "journalism", "analysis"];
export const COVER_MOTIFS: CoverMotif[] = [
  "network",
  "surveillance",
  "deepfake",
  "geopolitics",
  "compute",
  "health",
  "education",
  "voice",
  "agent",
  "scales",
  "hourglass",
  "shield",
  "feed",
  "atom",
  "hiring",
  "data",
  "incident",
];

/* ------------------------------------------------------------------ */
/* Templates                                                           */
/* ------------------------------------------------------------------ */

/** Minimal scenario that passes validateScenario with zero errors. */
export function scenarioTemplate(id: string, today: string): Scenario {
  return {
    id,
    title: "Untitled scenario",
    subtitle: "A one-line question this scenario explores",
    description: "Describe the situation, who the reader plays and what is at stake in two or three sentences.",
    track: "decision",
    category: "ai-company",
    audience: ["all"],
    difficulty: "introductory",
    minutes: 10,
    objectives: ["Explain the central trade-off in this decision."],
    tags: ["draft"],
    status: "hypothetical",
    publication: "draft",
    version: 1,
    lastReviewed: today,
    cover: "network",
    roleLabel: "Decision-maker",
    chapters: [{ id: "intro", title: "The situation", body: ["Set the scene in plain language."] }],
    stakeholders: [
      { id: "public", name: "The public", role: "Affected community", priorities: ["Safety", "Fairness"], perspective: "Wants the benefits without bearing the risks." },
    ],
    startNode: "start",
    nodes: {
      start: {
        id: "start",
        kind: "decision",
        title: "The first decision",
        body: ["Describe what has just happened and why a decision is needed now."],
        prompt: "What do you do?",
        choices: [
          {
            id: "a",
            label: "A. Act now",
            summary: "Move quickly before the situation changes.",
            argumentsFor: ["Speed limits harm"],
            argumentsAgainst: ["Less time to consult"],
            next: "ending-a",
          },
          {
            id: "b",
            label: "B. Wait and consult",
            summary: "Gather more evidence and views before acting.",
            argumentsFor: ["Better-informed choice"],
            argumentsAgainst: ["Harm may grow meanwhile"],
            next: "ending-b",
          },
        ],
      },
      "ending-a": { id: "ending-a", kind: "ending", title: "Where acting fast leads", timeLabel: "One year later", body: ["Describe the consequences of acting quickly."] },
      "ending-b": { id: "ending-b", kind: "ending", title: "Where waiting leads", timeLabel: "One year later", body: ["Describe the consequences of waiting."] },
    },
    reflection: ["Which assumption mattered most to your choice?"],
    discussion: ["Who should have a say in decisions like this?"],
    sources: [],
  };
}

export function newNode(id: string, kind: NodeKind): ScenarioNode {
  const base: ScenarioNode = { id, kind, title: "New node", body: ["Write what happens here."] };
  if (kind === "decision") {
    return {
      ...base,
      prompt: "What do you do?",
      choices: [
        { id: "a", label: "A. First option", summary: "Describe this option in a sentence.", argumentsFor: ["Benefit"], argumentsAgainst: ["Cost"], next: "" },
        { id: "b", label: "B. Second option", summary: "Describe this option in a sentence.", argumentsFor: ["Benefit"], argumentsAgainst: ["Cost"], next: "" },
      ],
    };
  }
  if (kind === "outcome") return { ...base, next: "", outcome: { immediate: [], longTerm: [], unintended: [] } };
  if (kind === "narrative") return { ...base, next: "" };
  return base;
}

/** Find an unused id like `base`, `base-2`, `base-3`… */
export function uniqueId(base: string, taken: Iterable<string>): string {
  const set = new Set(taken);
  if (!set.has(base)) return base;
  let i = 2;
  while (set.has(`${base}-${i}`)) i++;
  return `${base}-${i}`;
}

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

/* ------------------------------------------------------------------ */
/* Normalisation — gives the form editors a safe shape to work with    */
/* ------------------------------------------------------------------ */

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const arr = <T>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);
const str = (v: unknown): string => (typeof v === "string" ? v : "");

export function isEditableObject(doc: unknown): doc is Record<string, unknown> {
  return isObj(doc);
}

/**
 * Fill in missing collections with empty defaults so forms never crash on
 * partial data. Validation still runs on the raw document, so anything the
 * author has not filled in is still reported.
 */
export function normalize(doc: unknown): Scenario {
  const d = isObj(doc) ? doc : {};
  const nodesIn = isObj(d.nodes) ? d.nodes : {};
  const nodes: Record<string, ScenarioNode> = {};
  for (const [k, raw] of Object.entries(nodesIn)) {
    const n = isObj(raw) ? raw : {};
    nodes[k] = {
      ...(n as unknown as ScenarioNode),
      id: str(n.id) || k,
      kind: (NODE_KINDS as string[]).includes(str(n.kind)) ? (n.kind as NodeKind) : "narrative",
      title: str(n.title),
      body: arr<string>(n.body),
      choices: Array.isArray(n.choices)
        ? n.choices.map((c) => {
            const o = isObj(c) ? c : {};
            return {
              ...(o as object),
              id: str(o.id),
              label: str(o.label),
              summary: str(o.summary),
              argumentsFor: arr<string>(o.argumentsFor),
              argumentsAgainst: arr<string>(o.argumentsAgainst),
              next: str(o.next),
            };
          })
        : undefined,
    };
    if (nodes[k].choices === undefined) delete nodes[k].choices;
  }
  return {
    ...(d as unknown as Scenario),
    id: str(d.id),
    title: str(d.title),
    subtitle: str(d.subtitle),
    description: str(d.description),
    track: (str(d.track) || "decision") as Track,
    category: str(d.category),
    audience: arr<Audience>(d.audience),
    difficulty: (str(d.difficulty) || "introductory") as Difficulty,
    minutes: typeof d.minutes === "number" ? d.minutes : 0,
    objectives: arr<string>(d.objectives),
    tags: arr<string>(d.tags),
    status: (str(d.status) || "hypothetical") as EvidenceStatus,
    publication: d.publication === "published" ? "published" : "draft",
    version: typeof d.version === "number" ? d.version : 1,
    lastReviewed: str(d.lastReviewed),
    cover: (str(d.cover) || "network") as CoverMotif,
    chapters: arr<Chapter>(d.chapters).map((c) => ({ ...c, body: arr<string>(c?.body) })),
    stakeholders: arr<Stakeholder>(d.stakeholders).map((s) => ({ ...s, priorities: arr<string>(s?.priorities) })),
    metrics: Array.isArray(d.metrics) ? (d.metrics as MetricDef[]) : undefined,
    startNode: str(d.startNode),
    nodes,
    reflection: arr<string>(d.reflection),
    discussion: arr<string>(d.discussion),
    sources: arr<Source>(d.sources),
  };
}

export function schemaValid(doc: unknown): doc is Scenario {
  return scenarioSchema.safeParse(doc).success;
}

/** True when the branching graph is safe to hand to PathMap / NodeView / the engine. */
export function canPreview(doc: unknown): doc is Scenario {
  if (!schemaValid(doc)) return false;
  const s = doc as Scenario;
  if (!s.nodes[s.startNode]) return false;
  for (const n of Object.values(s.nodes)) {
    if (n.next && !s.nodes[n.next]) return false;
    for (const c of n.choices ?? []) if (!s.nodes[c.next]) return false;
  }
  return true;
}

/* ------------------------------------------------------------------ */
/* Node rename with reference rewrite                                  */
/* ------------------------------------------------------------------ */

export function renameNode(s: Scenario, from: string, to: string): Scenario {
  if (from === to || !s.nodes[from] || s.nodes[to]) return s;
  const nodes: Record<string, ScenarioNode> = {};
  for (const [k, n] of Object.entries(s.nodes)) {
    const key = k === from ? to : k;
    nodes[key] = {
      ...n,
      id: k === from ? to : n.id,
      next: n.next === from ? to : n.next,
      choices: n.choices?.map((c) => (c.next === from ? { ...c, next: to } : c)),
    };
    if (!n.choices) delete nodes[key].choices;
    if (n.next === undefined) delete nodes[key].next;
  }
  return { ...s, nodes, startNode: s.startNode === from ? to : s.startNode };
}

/** Node ids that link to `id`. */
export function incomingLinks(s: Scenario, id: string): string[] {
  return Object.values(s.nodes)
    .filter((n) => n.next === id || n.choices?.some((c) => c.next === id))
    .map((n) => n.id);
}

/* ------------------------------------------------------------------ */
/* Validation grouping & navigation targets                            */
/* ------------------------------------------------------------------ */

export type IssueGroupKey = "links" | "outcomes" | "sources" | "unreachable" | "nodes" | "metadata";

export const ISSUE_GROUPS: { key: IssueGroupKey; title: string; hint: string }[] = [
  { key: "links", title: "Broken branch links", hint: "Choices or continuations pointing at nodes that do not exist." },
  { key: "outcomes", title: "Missing outcomes & endings", hint: "Paths that never conclude, or outcomes without consequences." },
  { key: "sources", title: "Missing or unknown sources", hint: "Citations that do not resolve, or documented claims without evidence." },
  { key: "unreachable", title: "Unreachable branches", hint: "Nodes no reader can reach, or loops in the graph." },
  { key: "nodes", title: "Invalid nodes", hint: "Node fields that break the content rules." },
  { key: "metadata", title: "Missing metadata", hint: "Scenario-level fields: title, description, chapters, questions…" },
];

export function classifyIssue(i: ValidationIssue): IssueGroupKey {
  const m = i.message;
  if (/^Broken|^Start node/.test(m) || /\.next$/.test(i.path) || i.path === "startNode") return "links";
  if (/outcome|no ending|has no "next"/i.test(m)) return "outcomes";
  if (/source/i.test(m) || i.path.startsWith("sources")) return "sources";
  if (/Unreachable|cycle/i.test(m)) return "unreachable";
  if (i.path.startsWith("nodes")) return "nodes";
  return "metadata";
}

export function groupIssues(issues: ValidationIssue[]) {
  return ISSUE_GROUPS.map((g) => ({ ...g, issues: issues.filter((i) => classifyIssue(i) === g.key) })).filter((g) => g.issues.length > 0);
}

export function countIssues(issues: ValidationIssue[]) {
  return { errors: issues.filter((i) => i.level === "error").length, warnings: issues.filter((i) => i.level === "warning").length };
}

export type DetailsSection = "overview" | "chapters" | "people" | "sources" | "questions";

export type IssueTarget =
  | { tab: "nodes"; nodeId?: string; field?: string }
  | { tab: "details"; section: DetailsSection; field?: string };

const OVERVIEW_FIELDS = new Set([
  "id",
  "title",
  "subtitle",
  "description",
  "track",
  "category",
  "audience",
  "difficulty",
  "minutes",
  "objectives",
  "tags",
  "status",
  "publication",
  "version",
  "lastReviewed",
  "cover",
  "roleLabel",
]);

/** Map a validation path (e.g. "nodes.start.choices.b") to the place in the editor that fixes it. */
export function issueTarget(path: string): IssueTarget {
  const [head, second, third] = path.split(".");
  if (head === "nodes") return second ? { tab: "nodes", nodeId: second, field: third } : { tab: "nodes" };
  if (head === "startNode") return { tab: "nodes", field: "startNode" };
  if (head === "chapters") return { tab: "details", section: "chapters" };
  if (head === "stakeholders" || head === "metrics") return { tab: "details", section: "people" };
  if (head === "sources") return { tab: "details", section: "sources" };
  if (head === "reflection" || head === "discussion") return { tab: "details", section: "questions", field: head };
  if (OVERVIEW_FIELDS.has(head)) return { tab: "details", section: "overview", field: head };
  return { tab: "details", section: "overview" };
}

/** DOM id for a metadata field, shared by the form and the jump-to handler. */
export const fieldDomId = (field: string) => `studio-field-${field}`;

/* ------------------------------------------------------------------ */
/* Diff summary                                                        */
/* ------------------------------------------------------------------ */

export interface DiffSummary {
  changedFields: string[];
  addedNodes: string[];
  removedNodes: string[];
  editedNodes: string[];
}

export function diffSummary(before: unknown, after: unknown): DiffSummary {
  const a = isObj(before) ? before : {};
  const b = isObj(after) ? after : {};
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  const changedFields: string[] = [];
  for (const k of keys) {
    if (k === "nodes") continue;
    if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) changedFields.push(k);
  }
  const an = isObj(a.nodes) ? a.nodes : {};
  const bn = isObj(b.nodes) ? b.nodes : {};
  const addedNodes = Object.keys(bn).filter((k) => !(k in an));
  const removedNodes = Object.keys(an).filter((k) => !(k in bn));
  const editedNodes = Object.keys(bn).filter((k) => k in an && JSON.stringify(an[k]) !== JSON.stringify(bn[k]));
  return { changedFields: changedFields.sort(), addedNodes, removedNodes, editedNodes };
}

export const isEmptyDiff = (d: DiffSummary) => !d.changedFields.length && !d.addedNodes.length && !d.removedNodes.length && !d.editedNodes.length;

/* ------------------------------------------------------------------ */
/* Misc                                                                */
/* ------------------------------------------------------------------ */

export function safeParse(text: string): { ok: true; value: unknown } | { ok: false; error: string } {
  try {
    return { ok: true, value: JSON.parse(text) };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Could not parse JSON" };
  }
}

export const pretty = (v: unknown) => JSON.stringify(v, null, 2);

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function formatStamp(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export function downloadJson(filename: string, data: unknown) {
  const blob = new Blob([pretty(data)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

export function idOf(doc: unknown): string {
  return isObj(doc) && typeof doc.id === "string" && doc.id ? doc.id : "untitled";
}
export function titleOf(doc: unknown): string {
  return isObj(doc) && typeof doc.title === "string" && doc.title ? doc.title : "Untitled scenario";
}
