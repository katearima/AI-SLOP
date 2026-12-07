"use client";

import { useMemo } from "react";
import type { Scenario } from "@/lib/types";
import type { Path } from "@/lib/engine";

interface LaidOut {
  id: string;
  x: number;
  y: number;
  kind: string;
  parent?: string;
  label?: string;
}

/**
 * Tree map of every node in the scenario. The current path is highlighted,
 * endings you have reached are filled, and steps on your path can be clicked
 * to rewind to them.
 */
export function PathMap({
  scenario,
  path,
  visitedEndings,
  onJump,
}: {
  scenario: Scenario;
  path: Path;
  visitedEndings: string[];
  onJump: (index: number) => void;
}) {
  const { nodes, width, height } = useMemo(() => layout(scenario), [scenario]);
  const onPath = new Map(path.map((p, i) => [p.nodeId, i]));
  const current = path[path.length - 1].nodeId;
  const byId = new Map(nodes.map((n) => [n.id, n]));

  return (
    <figure>
      <div className="overflow-x-auto rounded-2xl border border-line bg-elev p-4">
        <svg viewBox={`0 0 ${width} ${height}`} className="mx-auto block min-w-[600px]" style={{ width: "100%", maxWidth: width * 1.15, height: "auto" }} role="group" aria-label="Map of all branches in this scenario">
          {nodes.map((n) => {
            if (!n.parent) return null;
            const p = byId.get(n.parent)!;
            const active = onPath.has(n.id) && onPath.has(p.id);
            return (
              <path
                key={`e-${n.id}`}
                d={`M${p.x} ${p.y} C ${p.x + 40} ${p.y}, ${n.x - 40} ${n.y}, ${n.x} ${n.y}`}
                fill="none"
                stroke={active ? "var(--accent)" : "var(--line-strong)"}
                strokeWidth={active ? 2.5 : 1}
              />
            );
          })}
          {nodes.map((n) => {
            const idx = onPath.get(n.id);
            const isCurrent = n.id === current;
            const visited = visitedEndings.includes(n.id);
            const r = n.kind === "decision" ? 8 : n.kind === "ending" ? 7 : 5;
            const fill = isCurrent ? "var(--accent)" : idx !== undefined ? "var(--ink)" : visited ? "var(--green)" : "var(--paper)";
            const stroke = n.kind === "ending" ? "var(--green-ink)" : n.kind === "decision" ? "var(--coral-ink)" : "var(--ink-3)";
            const clickable = idx !== undefined && !isCurrent;
            const title = scenario.nodes[n.id].title;
            return (
              <g
                key={n.id}
                role={clickable ? "button" : undefined}
                tabIndex={clickable ? 0 : undefined}
                aria-label={clickable ? `Return to: ${title}` : undefined}
                onClick={clickable ? () => onJump(idx!) : undefined}
                onKeyDown={clickable ? (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onJump(idx!)) : undefined}
                className={clickable ? "cursor-pointer" : undefined}
              >
                <title>{title}</title>
                {isCurrent && <circle cx={n.x} cy={n.y} r={r + 7} fill="none" stroke="var(--accent)" strokeOpacity={0.5} />}
                {n.kind === "decision" ? (
                  <rect x={n.x - r} y={n.y - r} width={r * 2} height={r * 2} transform={`rotate(45 ${n.x} ${n.y})`} fill={fill} stroke={stroke} strokeWidth={1.5} />
                ) : (
                  <circle cx={n.x} cy={n.y} r={r} fill={fill} stroke={stroke} strokeWidth={1.5} />
                )}
                {n.label && (
                  <text x={n.x} y={n.y - r - 8} textAnchor="middle" fontSize={10} fill="var(--ink-3)" fontFamily="var(--font-space-grotesk)">
                    {n.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink-3">
        <span className="flex items-center gap-1.5"><svg width="10" height="10" aria-hidden><rect x="2" y="2" width="6" height="6" transform="rotate(45 5 5)" fill="none" stroke="var(--coral-ink)" /></svg> Decision</span>
        <span className="flex items-center gap-1.5"><svg width="10" height="10" aria-hidden><circle cx="5" cy="5" r="4" fill="none" stroke="var(--ink-3)" /></svg> Development</span>
        <span className="flex items-center gap-1.5"><svg width="10" height="10" aria-hidden><circle cx="5" cy="5" r="4" fill="var(--green)" stroke="var(--green-ink)" /></svg> Ending you reached</span>
        <span className="flex items-center gap-1.5"><svg width="10" height="10" aria-hidden><circle cx="5" cy="5" r="4" fill="var(--ink)" /></svg> On your current path (click to return)</span>
      </figcaption>
    </figure>
  );
}

function layout(s: Scenario) {
  // Build a tree (first parent wins) via BFS from start, then assign leaf order.
  const parent = new Map<string, string | undefined>([[s.startNode, undefined]]);
  const children = new Map<string, string[]>();
  const labelOf = new Map<string, string>();
  const queue = [s.startNode];
  while (queue.length) {
    const id = queue.shift()!;
    const n = s.nodes[id];
    const kids = [...(n.choices?.map((c) => c.next) ?? []), ...(n.next ? [n.next] : [])];
    for (const k of kids) {
      if (parent.has(k)) continue;
      parent.set(k, id);
      children.set(id, [...(children.get(id) ?? []), k]);
      if (n.choices) {
        const c = n.choices.find((c) => c.next === k);
        if (c) labelOf.set(k, c.label.replace(/^[A-D]\.\s*/, "").slice(0, 26) + (c.label.length > 28 ? "…" : ""));
      }
      queue.push(k);
    }
  }
  const depth = new Map<string, number>();
  const leafY = new Map<string, number>();
  let leaf = 0;
  const visit = (id: string, d: number) => {
    depth.set(id, d);
    const kids = children.get(id) ?? [];
    if (!kids.length) leafY.set(id, leaf++);
    kids.forEach((k) => visit(k, d + 1));
    if (kids.length) leafY.set(id, kids.reduce((a, k) => a + leafY.get(k)!, 0) / kids.length);
  };
  visit(s.startNode, 0);
  const maxDepth = Math.max(...depth.values());
  const colW = 120;
  const rowH = 44;
  const nodes: LaidOut[] = [...depth.keys()].map((id) => ({
    id,
    x: 30 + depth.get(id)! * colW,
    y: 34 + leafY.get(id)! * rowH,
    kind: s.nodes[id].kind,
    parent: parent.get(id),
    label: labelOf.get(id) && (s.nodes[parent.get(id)!]?.choices?.length ?? 0) <= 4 ? labelOf.get(id) : undefined,
  }));
  return { nodes, width: 60 + maxDepth * colW + 60, height: 34 + Math.max(leaf - 1, 0) * rowH + 30 };
}
