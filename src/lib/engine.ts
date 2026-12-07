import type { Scenario, ScenarioNode, Choice } from "./types";

/**
 * Deterministic branching-scenario engine.
 * A path is the ordered list of visited nodes and the choice taken at each decision.
 * All functions are pure so they are easy to test and to persist.
 */

export interface PathStep {
  nodeId: string;
  choiceId?: string;
}
export type Path = PathStep[];

export function startPath(s: Scenario): Path {
  return [{ nodeId: s.startNode }];
}

export function currentNode(s: Scenario, path: Path): ScenarioNode {
  return s.nodes[path[path.length - 1].nodeId];
}

export function choose(s: Scenario, path: Path, choiceId: string): Path {
  const node = currentNode(s, path);
  const choice = node.choices?.find((c) => c.id === choiceId);
  if (!choice) throw new Error(`Choice "${choiceId}" not available at node "${node.id}"`);
  const head = path.slice(0, -1);
  return [...head, { nodeId: node.id, choiceId }, { nodeId: choice.next }];
}

export function advance(s: Scenario, path: Path): Path {
  const node = currentNode(s, path);
  if (!node.next) return path;
  return [...path, { nodeId: node.next }];
}

/** Go back to step `index`, discarding everything after it (and the choice made there). */
export function rewindTo(path: Path, index: number): Path {
  const clamped = Math.max(0, Math.min(index, path.length - 1));
  return [...path.slice(0, clamped), { nodeId: path[clamped].nodeId }];
}

export function isComplete(s: Scenario, path: Path): boolean {
  return currentNode(s, path).kind === "ending";
}

export function choicesOnPath(s: Scenario, path: Path): { node: ScenarioNode; choice: Choice }[] {
  const out: { node: ScenarioNode; choice: Choice }[] = [];
  for (const step of path) {
    if (!step.choiceId) continue;
    const node = s.nodes[step.nodeId];
    const choice = node?.choices?.find((c) => c.id === step.choiceId);
    if (node && choice) out.push({ node, choice });
  }
  return out;
}

export function assumptionsOnPath(s: Scenario, path: Path): { assumption: string; choiceLabel: string }[] {
  return choicesOnPath(s, path).flatMap(({ choice }) =>
    (choice.assumptions ?? []).map((assumption) => ({ assumption, choiceLabel: choice.label })),
  );
}

/** Latest known level for each indicator along the path (nodes carry absolute levels). */
export function metricsOnPath(s: Scenario, path: Path): Record<string, number> {
  const result: Record<string, number> = {};
  for (const m of s.metrics ?? []) result[m.key] = 0;
  for (const step of path) {
    const n = s.nodes[step.nodeId];
    if (n?.metrics) Object.assign(result, n.metrics);
  }
  return result;
}

/** Enumerate every complete path from the start node to an ending. */
export function enumeratePaths(s: Scenario, limit = 500): Path[] {
  const out: Path[] = [];
  const walk = (path: Path) => {
    if (out.length >= limit) return;
    const node = currentNode(s, path);
    if (node.kind === "ending") {
      out.push(path);
      return;
    }
    if (node.kind === "decision") {
      for (const c of node.choices ?? []) walk(choose(s, path, c.id));
      return;
    }
    if (node.next) walk(advance(s, path));
  };
  walk(startPath(s));
  return out;
}

/** The first complete path that reaches `endingId`, or undefined if none does. */
export function pathToEnding(s: Scenario, endingId: string): Path | undefined {
  return enumeratePaths(s).find((p) => p[p.length - 1].nodeId === endingId);
}

export function pathSignature(path: Path): string {
  return path.map((p) => (p.choiceId ? `${p.nodeId}:${p.choiceId}` : p.nodeId)).join(">");
}

export function decisionCount(s: Scenario): number {
  return Object.values(s.nodes).filter((n) => n.kind === "decision").length;
}

export function endingCount(s: Scenario): number {
  return Object.values(s.nodes).filter((n) => n.kind === "ending").length;
}

/** Validate a persisted path against current content (content may have been edited). */
export function sanitizePath(s: Scenario, path: unknown): Path {
  if (!Array.isArray(path) || path.length === 0) return startPath(s);
  let p: Path = startPath(s);
  if ((path[0] as PathStep)?.nodeId !== s.startNode) return p;
  for (let i = 0; i < path.length - 1; i++) {
    const step = path[i] as PathStep;
    const node = currentNode(s, p);
    if (node.id !== step.nodeId) return p;
    if (step.choiceId) {
      if (!node.choices?.some((c) => c.id === step.choiceId)) return p;
      p = choose(s, p, step.choiceId);
    } else if (node.next) {
      p = advance(s, p);
    } else return p;
  }
  return p;
}
