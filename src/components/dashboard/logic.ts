/**
 * Pure helpers for the role dashboards. No React, no storage access — every
 * function takes plain data in and returns plain data out so it can be unit
 * tested and reused by server and client components alike.
 */
import type { Scenario, Source } from "@/lib/types";
import type { Classroom, JournalEntry, Membership, ProgressMap } from "@/lib/store/hooks";
import { choicesOnPath, enumeratePaths, endingCount, metricsOnPath, decisionCount, type Path } from "@/lib/engine";

/* ------------------------------ Progress ------------------------------ */

/** Endings reached in a scenario, counting only ids that are real ending nodes in the current content. */
export function validEndings(s: Scenario, endings: string[] | undefined): string[] {
  return Array.from(new Set(endings ?? [])).filter((id) => s.nodes[id]?.kind === "ending");
}

export function progressSummary(progress: ProgressMap, scenarios: Scenario[]) {
  const byId = new Map(scenarios.map((s) => [s.id, s]));
  let completed = 0;
  let inProgress = 0;
  let endingsExplored = 0;
  for (const [id, p] of Object.entries(progress)) {
    const s = byId.get(id);
    if (!s) continue;
    if (p.completed) completed++;
    else inProgress++;
    endingsExplored += validEndings(s, p.endings).length;
  }
  const totalEndings = scenarios.reduce((n, s) => n + endingCount(s), 0);
  return { completed, inProgress, endingsExplored, totalEndings, started: completed + inProgress };
}

/** The most recently updated scenario that has been started but not completed. */
export function continueLearning(progress: ProgressMap, scenarios: Scenario[]) {
  const byId = new Map(scenarios.map((s) => [s.id, s]));
  const candidates = Object.entries(progress)
    .filter(([id, p]) => byId.has(id) && !p.completed)
    .sort(([, a], [, b]) => (b.updatedAt ?? "").localeCompare(a.updatedAt ?? ""));
  if (!candidates.length) return null;
  const [id, p] = candidates[0];
  return { scenario: byId.get(id)!, progress: p };
}

const difficultyRank = { introductory: 0, intermediate: 1, advanced: 2 } as const;
const trackRank = { life: 0, decision: 1, investigation: 2, futures: 3 } as const;

/** Scenarios not yet started, introductory and "AI in your life" first. */
export function recommendScenarios(progress: ProgressMap, scenarios: Scenario[], limit = 3): Scenario[] {
  return scenarios
    .filter((s) => !progress[s.id])
    .sort(
      (a, b) =>
        difficultyRank[a.difficulty] - difficultyRank[b.difficulty] ||
        trackRank[a.track] - trackRank[b.track] ||
        a.minutes - b.minutes ||
        a.title.localeCompare(b.title),
    )
    .slice(0, limit);
}

/* ------------------------------ Achievements ------------------------------ */

export interface Achievement {
  id: string;
  title: string;
  description: string;
  earned: boolean;
  /** Progress toward the badge, e.g. "2 of 3". */
  detail?: string;
}

export function computeAchievements(input: {
  progress: ProgressMap;
  journal: JournalEntry[];
  quizResults: Record<string, unknown>;
  scenarios: Scenario[];
}): Achievement[] {
  const { progress, journal, quizResults, scenarios } = input;
  const byId = new Map(scenarios.map((s) => [s.id, s]));
  const entries = Object.entries(progress);

  const madeDecision = entries.some(([, p]) => (p.path ?? []).some((step) => !!step.choiceId));
  const reachedEnding = entries.some(([id, p]) => {
    const s = byId.get(id);
    return s ? validEndings(s, p.endings).length > 0 || p.completed : (p.endings ?? []).length > 0;
  });
  const allEndingsIn = entries.find(([id, p]) => {
    const s = byId.get(id);
    if (!s) return false;
    const total = endingCount(s);
    return total > 0 && validEndings(s, p.endings).length >= total;
  });
  const completedCount = entries.filter(([, p]) => p.completed).length;
  const quizCount = Object.keys(quizResults).length;
  const futures = entries.some(([id]) => byId.get(id)?.track === "futures");

  return [
    { id: "first-decision", title: "First decision", description: "Made your first choice in a branching scenario.", earned: madeDecision },
    { id: "first-ending", title: "First ending", description: "Followed a scenario all the way to one of its endings.", earned: reachedEnding },
    {
      id: "all-endings",
      title: "Every future",
      description: "Explored every ending of a single scenario.",
      earned: !!allEndingsIn,
      detail: allEndingsIn ? byId.get(allEndingsIn[0])?.title : undefined,
    },
    {
      id: "three-completed",
      title: "Three scenarios",
      description: "Completed three different scenarios.",
      earned: completedCount >= 3,
      detail: `${Math.min(completedCount, 3)} of 3`,
    },
    {
      id: "three-reflections",
      title: "Reflective thinker",
      description: "Wrote three reflections in your journal.",
      earned: journal.length >= 3,
      detail: `${Math.min(journal.length, 3)} of 3`,
    },
    { id: "quiz", title: "Knowledge check", description: "Completed a knowledge challenge.", earned: quizCount >= 1 },
    { id: "futures", title: "Futurist", description: "Explored a scenario from the AI Futures track.", earned: futures },
  ];
}

/* ------------------------------ Classrooms ------------------------------ */

export function normaliseCode(code: string) {
  return code.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export function normaliseAlias(alias: string) {
  return alias.trim().replace(/\s+/g, " ");
}

export type JoinResult =
  | { ok: true; classrooms: Classroom[]; membership: Membership; alreadyMember: boolean }
  | { ok: false; error: "invalid-code" | "invalid-alias" | "not-found" | "alias-taken" };

/**
 * Join a classroom that exists in this browser. Returns the updated classroom
 * list (student added) and the membership to store. Pure — the caller persists.
 */
export function joinClassroom(
  classrooms: Classroom[],
  memberships: Membership[],
  rawCode: string,
  rawAlias: string,
  ids: { studentId: string; now: string },
): JoinResult {
  const code = normaliseCode(rawCode);
  const alias = normaliseAlias(rawAlias);
  if (code.length !== 6) return { ok: false, error: "invalid-code" };
  if (alias.length < 2 || alias.length > 32) return { ok: false, error: "invalid-alias" };
  const room = classrooms.find((c) => normaliseCode(c.code) === code);
  if (!room) return { ok: false, error: "not-found" };

  const existingMembership = memberships.find((m) => normaliseCode(m.code) === code);
  const aliasInRoom = room.students.find((s) => s.alias.toLowerCase() === alias.toLowerCase());
  if (existingMembership && existingMembership.alias.toLowerCase() === alias.toLowerCase()) {
    return { ok: true, classrooms, membership: existingMembership, alreadyMember: true };
  }
  if (aliasInRoom) return { ok: false, error: "alias-taken" };

  const updated = classrooms.map((c) =>
    c.id === room.id ? { ...c, students: [...c.students, { id: ids.studentId, alias, joinedAt: ids.now }] } : c,
  );
  return {
    ok: true,
    classrooms: updated,
    membership: { code: room.code, classroomName: room.name, alias, joinedAt: ids.now },
    alreadyMember: false,
  };
}

export const defaultPerspectives = [
  { name: "Group A", perspective: "AI company executives" },
  { name: "Group B", perspective: "Government policymakers" },
  { name: "Group C", perspective: "Independent researchers" },
  { name: "Group D", perspective: "Civil society representatives" },
];

export const levelLabel: Record<Classroom["level"], string> = {
  "middle-school": "Middle school",
  "high-school": "High school",
  university: "University",
  adult: "Adult learners",
};

/* ------------------------------ Research data ------------------------------ */

export interface PathRow {
  index: number;
  signature: string;
  decisions: { node: string; choice: string }[];
  endingId: string;
  endingTitle: string;
  metrics: Record<string, number>;
}

export function pathMatrix(s: Scenario, paths: Path[] = enumeratePaths(s)): PathRow[] {
  return paths.map((path, i) => {
    const last = path[path.length - 1];
    return {
      index: i + 1,
      signature: path.map((p) => (p.choiceId ? `${p.nodeId}:${p.choiceId}` : p.nodeId)).join(">"),
      decisions: choicesOnPath(s, path).map(({ node, choice }) => ({ node: node.title, choice: choice.label })),
      endingId: last.nodeId,
      endingTitle: s.nodes[last.nodeId]?.title ?? last.nodeId,
      metrics: metricsOnPath(s, path),
    };
  });
}

/** Mean metric value per ending (several paths may reach the same ending). */
export function metricsByEnding(rows: PathRow[], metricKey: string) {
  const groups = new Map<string, { title: string; sum: number; n: number }>();
  for (const r of rows) {
    const g = groups.get(r.endingId) ?? { title: r.endingTitle, sum: 0, n: 0 };
    g.sum += r.metrics[metricKey] ?? 0;
    g.n += 1;
    groups.set(r.endingId, g);
  }
  return Array.from(groups, ([id, g]) => ({ id, ending: g.title, value: Math.round((g.sum / g.n) * 100) / 100, paths: g.n }));
}

function csvCell(v: unknown): string {
  const s = v == null ? "" : String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function toCSV(header: string[], rows: unknown[][]): string {
  return [header, ...rows].map((r) => r.map(csvCell).join(",")).join("\n");
}

export function pathMatrixCSV(s: Scenario, rows: PathRow[]): string {
  const keys = (s.metrics ?? []).map((m) => m.key);
  return toCSV(
    ["scenario_id", "path", "decisions", "ending_id", "ending_title", ...keys],
    rows.map((r) => [s.id, r.index, r.decisions.map((d) => d.choice).join(" -> "), r.endingId, r.endingTitle, ...keys.map((k) => r.metrics[k] ?? 0)]),
  );
}

export function pathMatrixJSON(s: Scenario, rows: PathRow[]) {
  return {
    scenario: { id: s.id, title: s.title, version: s.version, lastReviewed: s.lastReviewed, status: s.status },
    metrics: s.metrics ?? [],
    note: "Indicator values are illustrative, qualitative levels (-2 to +2) inside a fictional scenario, not measurements.",
    paths: rows,
  };
}

export function scenarioMetadata(scenarios: Scenario[]) {
  return scenarios.map((s) => ({
    id: s.id,
    title: s.title,
    track: s.track,
    category: s.category,
    difficulty: s.difficulty,
    status: s.status,
    minutes: s.minutes,
    decisions: decisionCount(s),
    endings: endingCount(s),
    version: s.version,
    lastReviewed: s.lastReviewed,
    sources: s.sources,
  }));
}

export function scenarioMetadataCSV(scenarios: Scenario[]) {
  return toCSV(
    ["id", "title", "track", "category", "difficulty", "status", "minutes", "decisions", "endings", "version", "last_reviewed", "source_count"],
    scenarioMetadata(scenarios).map((m) => [m.id, m.title, m.track, m.category, m.difficulty, m.status, m.minutes, m.decisions, m.endings, m.version, m.lastReviewed, m.sources.length]),
  );
}

export function sourcesCSV(scenarios: Scenario[]) {
  const rows: unknown[][] = [];
  for (const s of scenarios) for (const src of s.sources) rows.push([s.id, src.id, src.title, src.publisher, src.kind, src.date ?? "", src.url]);
  return toCSV(["scenario_id", "source_id", "title", "publisher", "kind", "date", "url"], rows);
}

/* ------------------------------ Evidence library ------------------------------ */

export interface LibraryEntry extends Source {
  usedIn: { kind: "scenario" | "incident" | "forecast"; id: string; title: string; href: string }[];
}

/** Deduplicate sources by URL (falling back to title) and remember where each is cited. */
export function buildEvidenceLibrary(
  groups: { kind: LibraryEntry["usedIn"][number]["kind"]; id: string; title: string; href: string; sources: Source[] }[],
): LibraryEntry[] {
  const map = new Map<string, LibraryEntry>();
  for (const g of groups) {
    for (const src of g.sources) {
      const key = (src.url || src.title).trim().replace(/\/+$/, "").toLowerCase();
      const existing = map.get(key);
      const ref = { kind: g.kind, id: g.id, title: g.title, href: g.href };
      if (existing) {
        if (!existing.usedIn.some((u) => u.kind === ref.kind && u.id === ref.id)) existing.usedIn.push(ref);
      } else {
        map.set(key, { ...src, usedIn: [ref] });
      }
    }
  }
  return Array.from(map.values()).sort((a, b) => (b.date ?? "").localeCompare(a.date ?? "") || a.title.localeCompare(b.title));
}

/* ------------------------------ Browser helpers ------------------------------ */

/** Trigger a client-side download of generated text. Call only from event handlers. */
export function downloadText(filename: string, text: string, type = "text/plain") {
  const blob = new Blob([text], { type: `${type};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function journalToText(entries: JournalEntry[], scenarioTitle: (id: string) => string | undefined) {
  const lines = ["AI Reality Lab — Reflection journal", `Entries: ${entries.length}`, ""];
  for (const e of entries) {
    lines.push("────────────────────────────────────────");
    lines.push(e.date.slice(0, 10) + (e.scenarioId ? ` · ${scenarioTitle(e.scenarioId) ?? e.scenarioId}` : ""));
    lines.push(`Prompt: ${e.prompt}`);
    lines.push("");
    lines.push(e.text);
    lines.push("");
  }
  return lines.join("\n");
}
