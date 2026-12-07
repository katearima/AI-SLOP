"use client";

import { useCallback, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { RotateCcw, Undo2, Flag, GitCompare, Save, Check, Plus, Minus, TrendingUp, TrendingDown, Scale, MapPin } from "lucide-react";
import type { Scenario, ScenarioNode, VerdictTier } from "@/lib/types";
import {
  type Path,
  startPath,
  currentNode,
  choose,
  advance,
  rewindTo,
  sanitizePath,
  assumptionsOnPath,
  choicesOnPath,
  metricsOnPath,
  pathSignature,
  pathToEnding,
  endingCount,
} from "@/lib/engine";
import { useScenarioProgress, uid } from "@/lib/store/hooks";
import { NodeView } from "./NodeView";
import { MetricBars } from "./MetricBars";
import { PathMap } from "./PathMap";
import { cx } from "@/components/ui";
import { prefersReducedMotion } from "@/components/layout/prefs";

export function ScenarioPlayer({ scenario }: { scenario: Scenario }) {
  const { progress, update, reset, hydrated } = useScenarioProgress(scenario.id);
  const [localPath, setLocalPath] = useState<Path>(() => startPath(scenario));
  const [compare, setCompare] = useState<string[]>([]);
  const reduced = useSyncExternalStore(() => () => {}, prefersReducedMotion, () => false);
  const stageRef = useRef<HTMLDivElement>(null);
  const [restored, setRestored] = useState(false);
  const pendingFocus = useRef(false);

  // Restore saved progress once, as soon as stored data has loaded.
  if (hydrated && !restored) {
    setRestored(true);
    if (progress?.path) setLocalPath(sanitizePath(scenario, progress.path));
  }

  const path = localPath;
  const node = currentNode(scenario, path);
  const metrics = useMemo(() => metricsOnPath(scenario, path), [scenario, path]);
  const assumptions = useMemo(() => assumptionsOnPath(scenario, path), [scenario, path]);
  const decisions = useMemo(() => choicesOnPath(scenario, path), [scenario, path]);
  const endings = progress?.endings ?? [];
  const totalEndings = endingCount(scenario);
  const savedPaths = progress?.savedPaths ?? [];

  const commit = useCallback(
    (next: Path) => {
      setLocalPath(next);
      const now = new Date().toISOString();
      const endNode = currentNode(scenario, next);
      update((p) => {
        const base = p ?? { path: next, completed: false, endings: [], savedPaths: [], startedAt: now, updatedAt: now };
        const isEnd = endNode.kind === "ending";
        const sig = pathSignature(next);
        const savedPaths =
          isEnd && !base.savedPaths.some((sp) => pathSignature(sp.path) === sig)
            ? [
                ...base.savedPaths,
                {
                  id: uid("p"),
                  name: choicesOnPath(scenario, next).map((d) => d.choice.label.replace(/^[A-D]\.\s*/, "")).join(" → "),
                  path: next,
                  ending: endNode.id,
                  savedAt: now,
                },
              ]
            : base.savedPaths;
        return {
          ...base,
          path: next,
          completed: base.completed || isEnd,
          endings: isEnd && !base.endings.includes(endNode.id) ? [...base.endings, endNode.id] : base.endings,
          savedPaths,
          updatedAt: now,
        };
      });
      pendingFocus.current = true;
    },
    [scenario, update],
  );

  // Called when the entering step has finished animating: bring it into view and focus its heading.
  const settle = useCallback(() => {
    if (!pendingFocus.current) return;
    pendingFocus.current = false;
    const el = stageRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.4) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    el.querySelector<HTMLElement>("h3")?.focus({ preventScroll: true });
  }, [reduced]);

  const restart = () => commit(startPath(scenario));
  const lastDecisionIndex = (() => {
    for (let i = path.length - 2; i >= 0; i--) if (path[i].choiceId) return i;
    return -1;
  })();

  return (
    <MotionConfig reducedMotion={reduced ? "always" : "never"}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div ref={stageRef} className="scroll-mt-24" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={node.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onAnimationComplete={(def) => {
                if (typeof def === "object" && def !== null && "opacity" in def && (def as { opacity: number }).opacity === 1) settle();
              }}
            >
              <NodeView
                scenario={scenario}
                node={node}
                stepNumber={path.length}
                onChoose={(c) => commit(choose(scenario, path, c.id))}
                onContinue={() => commit(advance(scenario, path))}
              />
              {node.kind === "ending" && (
                <EndingPanel
                  scenario={scenario}
                  node={node}
                  metrics={metrics}
                  decisions={decisions}
                  assumptions={assumptions}
                  endingsReached={endings.length}
                  totalEndings={totalEndings}
                  onBranch={() => lastDecisionIndex >= 0 && commit(rewindTo(path, lastDecisionIndex))}
                  onRestart={restart}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right rail */}
        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start" aria-label="Your path">
          <section className="rounded-[22px] border border-line bg-elev p-5">
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs">Your path</p>
              <span className="text-xs text-ink-3 tabular-nums">
                {endings.length}/{totalEndings} endings explored
              </span>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/[0.07]" role="progressbar" aria-label="Endings explored" aria-valuemin={0} aria-valuemax={totalEndings} aria-valuenow={endings.length}>
              <div className="h-full rounded-full bg-green transition-all duration-500" style={{ width: `${(endings.length / Math.max(totalEndings, 1)) * 100}%` }} />
            </div>
            <ol className="mt-5 space-y-0">
              {path.map((step, i) => {
                const n = scenario.nodes[step.nodeId];
                const choice = step.choiceId ? n.choices?.find((c) => c.id === step.choiceId) : undefined;
                const isLast = i === path.length - 1;
                return (
                  <li key={`${step.nodeId}-${i}`} className="relative flex gap-3 pb-4 last:pb-0">
                    {!isLast && <span aria-hidden className="absolute left-[7px] top-5 bottom-0 w-px bg-line-strong" />}
                    <span
                      aria-hidden
                      className={cx(
                        "relative mt-1 size-[15px] shrink-0 border-2",
                        n.kind === "decision" ? "rotate-45 rounded-[3px]" : "rounded-full",
                        isLast ? "border-accent bg-accent" : "border-ink bg-ink",
                      )}
                    />
                    <div className="min-w-0 flex-1">
                      {n.timeLabel && <p className="text-xs font-semibold text-ink-3">{n.timeLabel}</p>}
                      <p className={cx("text-sm leading-snug", isLast ? "font-semibold" : "text-ink-2")}>{n.title}</p>
                      {choice && <p className="mt-1 text-xs font-medium text-accent-ink">Chose: {choice.label.replace(/^[A-D]\.\s*/, "")}</p>}
                      {!isLast && n.kind === "decision" && (
                        <button type="button" onClick={() => commit(rewindTo(path, i))} className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-ink-3 hover:text-ink">
                          <Undo2 className="size-3" aria-hidden /> Decide differently
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
            <button type="button" onClick={restart} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-2 hover:text-ink">
              <RotateCcw className="size-4" aria-hidden /> Start over
            </button>
          </section>

          {scenario.metrics && scenario.metrics.length > 0 && (
            <section className="rounded-[22px] border border-line bg-elev p-5">
              <p className="font-mono text-xs">Indicators</p>
              <div className="mt-4">
                <MetricBars defs={scenario.metrics} values={metrics} compact />
              </div>
            </section>
          )}

          {assumptions.length > 0 && (
            <section className="rounded-[22px] border border-line bg-elev p-5">
              <p className="font-mono text-xs">Assumptions shaping this path</p>
              <ul className="mt-3 space-y-2 text-sm">
                {assumptions.map((a, i) => (
                  <li key={i} className="rounded-xl bg-amber-soft px-3 py-2 text-amber-ink">
                    {a.assumption}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>

      {/* Map + comparison */}
      <section className="mt-16" aria-labelledby="map-title">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-ink-3">Decision map</p>
            <h3 id="map-title" className="mt-2 font-display text-2xl font-semibold tracking-tight">Every branch in this scenario</h3>
          </div>
          {progress && (
            <button type="button" onClick={() => { reset(); setLocalPath(startPath(scenario)); setCompare([]); }} className="text-sm font-semibold text-ink-3 underline underline-offset-4 hover:text-ink">
              Clear my progress
            </button>
          )}
        </div>
        <div className="mt-6">
          <PathMap scenario={scenario} path={path} visitedEndings={endings} onJump={(i) => commit(rewindTo(path, i))} />
        </div>
      </section>

      {savedPaths.length > 0 && (
        <section className="mt-16" aria-labelledby="compare-title">
          <p className="font-mono text-xs text-ink-3">Alternative paths</p>
          <h3 id="compare-title" className="mt-2 flex items-center gap-2 font-display text-2xl font-semibold tracking-tight">
            <GitCompare className="size-6" aria-hidden /> Compare the futures you explored
          </h3>
          <p className="mt-2 max-w-2xl text-ink-2">Each completed path is saved automatically. Select two to compare them side by side.</p>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {savedPaths.map((sp) => {
              const checked = compare.includes(sp.id);
              return (
                <li key={sp.id}>
                  <label className={cx("flex cursor-pointer gap-3 rounded-2xl border p-4 transition-colors", checked ? "border-ink bg-elev" : "border-line hover:border-line-strong")}>
                    <input
                      type="checkbox"
                      className="mt-1 size-4 accent-[var(--accent)]"
                      checked={checked}
                      onChange={() => setCompare((c) => (checked ? c.filter((x) => x !== sp.id) : [...c, sp.id].slice(-2)))}
                    />
                    <span>
                      <span className="block font-display font-semibold">{scenario.nodes[sp.ending]?.title}</span>
                      <span className="mt-1 block text-sm text-ink-2">{sp.name}</span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
          {compare.length === 2 && (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {compare.map((id) => {
                const sp = savedPaths.find((x) => x.id === id)!;
                const p = sanitizePath(scenario, sp.path);
                return (
                  <div key={id} className="rounded-[22px] border border-line bg-elev p-6">
                    <p className="font-display text-xl font-semibold">{scenario.nodes[sp.ending]?.title}</p>
                    <ol className="mt-3 space-y-1 text-sm text-ink-2">
                      {choicesOnPath(scenario, p).map((d, i) => (
                        <li key={i}>
                          <span className="text-ink-3">{d.node.timeLabel ?? d.node.title}:</span> {d.choice.label}
                        </li>
                      ))}
                    </ol>
                    {scenario.metrics && (
                      <div className="mt-5">
                        <MetricBars defs={scenario.metrics} values={metricsOnPath(scenario, p)} compact caption={false} />
                      </div>
                    )}
                    <ul className="mt-5 space-y-1.5 text-sm">
                      {assumptionsOnPath(scenario, p).map((a, i) => (
                        <li key={i} className="text-amber-ink">Assumed: {a.assumption}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}
    </MotionConfig>
  );
}

const tierStyle: Record<VerdictTier, { label: string; Icon: typeof Scale; badge: string; rule: string; order: number }> = {
  best: { label: "Among the best outcomes", Icon: TrendingUp, badge: "bg-green-soft text-green-ink", rule: "border-green", order: 0 },
  mixed: { label: "Mixed outcome", Icon: Scale, badge: "bg-amber-soft text-amber-ink", rule: "border-amber", order: 1 },
  worst: { label: "Among the worst outcomes", Icon: TrendingDown, badge: "bg-coral-soft text-coral-ink", rule: "border-coral", order: 2 },
};

function TierBadge({ tier, size = "md" }: { tier: VerdictTier; size?: "sm" | "md" }) {
  const t = tierStyle[tier];
  return (
    <span className={cx("inline-flex shrink-0 items-center gap-1.5 rounded-full font-semibold", t.badge, size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm")}>
      <t.Icon className={size === "sm" ? "size-3" : "size-4"} aria-hidden /> {t.label}
    </span>
  );
}

function EndingPanel({
  scenario,
  node,
  metrics,
  decisions,
  assumptions,
  endingsReached,
  totalEndings,
  onBranch,
  onRestart,
}: {
  scenario: Scenario;
  node: ScenarioNode;
  metrics: Record<string, number>;
  decisions: ReturnType<typeof choicesOnPath>;
  assumptions: ReturnType<typeof assumptionsOnPath>;
  endingsReached: number;
  totalEndings: number;
  onBranch: () => void;
  onRestart: () => void;
}) {
  const [saved, setSaved] = useState(false);
  const pct = Math.round((endingsReached / Math.max(totalEndings, 1)) * 100);
  const verdict = node.verdict;
  return (
    <section className="mt-6 overflow-hidden rounded-2xl border border-line-strong bg-elev shadow-card" aria-label="End of this path">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-paper-2 px-5 py-2.5 font-mono text-xs text-ink-3">
        <span className="flex items-center gap-1.5 text-coral-ink"><Flag className="size-3.5" aria-hidden /> end of this path</span>
        <span className="tabular-nums">{endingsReached}/{totalEndings} futures explored</span>
      </div>
      <div className="h-1 bg-paper-2" aria-hidden>
        <div className="h-full bg-green transition-all duration-700" style={{ width: `${pct}%` }} />
      </div>
      <div className="p-6 sm:p-8">
        {verdict ? (
          <>
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-mono text-xs text-ink-3">your result</p>
              <TierBadge tier={verdict.tier} />
            </div>
            <p className="mt-3 max-w-3xl font-display text-2xl font-semibold tracking-tight text-balance sm:text-[1.7rem]">{verdict.headline}</p>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <section className="border-t-2 border-green pt-3">
                <h4 className="flex items-center gap-1.5 text-sm font-semibold text-green-ink"><Plus className="size-4" aria-hidden /> What this future gained</h4>
                <ul className="mt-2 space-y-1.5 text-[0.95rem] leading-relaxed text-ink-2">
                  {verdict.gains.map((g) => <li key={g}>{g}</li>)}
                </ul>
              </section>
              <section className="border-t-2 border-coral pt-3">
                <h4 className="flex items-center gap-1.5 text-sm font-semibold text-coral-ink"><Minus className="size-4" aria-hidden /> What it cost</h4>
                <ul className="mt-2 space-y-1.5 text-[0.95rem] leading-relaxed text-ink-2">
                  {verdict.losses.map((l) => <li key={l}>{l}</li>)}
                </ul>
              </section>
            </div>
          </>
        ) : (
          <>
            <p className="font-display text-2xl tracking-tight">This is one possible future, not a prediction.</p>
            <p className="mt-2 max-w-2xl text-ink-2">
              Different assumptions lead to different outcomes. Go back to any decision and see how the story changes.
            </p>
          </>
        )}

        {scenario.metrics && scenario.metrics.length > 0 && (
          <div className="mt-6 rounded-xl bg-paper-2 p-4">
            <p className="font-mono text-xs text-ink-3">where things ended up, compared with day 0</p>
            <div className="mt-3">
              <MetricBars defs={scenario.metrics} values={metrics} compact />
            </div>
          </div>
        )}

        {verdict && <OutcomeRange scenario={scenario} currentId={node.id} />}

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl bg-paper-2 p-4">
            <p className="font-mono text-xs text-ink-3">your decisions</p>
            <ol className="mt-2 space-y-2">
              {decisions.map((d, i) => (
                <li key={i} className="flex gap-3 text-[0.95rem]">
                  <span className="font-mono text-sm text-accent-ink tabular-nums">{i + 1}</span>
                  <span>{d.choice.label}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-xl bg-amber-soft/60 p-4">
            <p className="font-mono text-xs text-amber-ink">assumptions you accepted</p>
            {assumptions.length ? (
              <ul className="mt-2 space-y-2 text-[0.95rem] text-ink-2">
                {assumptions.map((a, i) => (
                  <li key={i}>{a.assumption}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-[0.95rem] text-ink-2">None recorded for this path.</p>
            )}
          </div>
        </div>
        {verdict && (
          <p className="mt-4 text-sm text-ink-3">
            This is one possible future, not a prediction. Different assumptions lead to different outcomes.
          </p>
        )}
        <p className="mt-6 font-mono text-xs text-ink-3">what next?</p>
        <div className="mt-2 flex flex-wrap gap-3">
          <button type="button" onClick={onBranch} className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 font-medium text-white hover:bg-accent-ink">
            <Undo2 className="size-4" aria-hidden /> Change my last decision
          </button>
          <a href="#reflect" onClick={() => setSaved(true)} className="inline-flex h-11 items-center gap-2 rounded-xl border border-line-strong bg-elev px-5 font-medium hover:border-ink">
            {saved ? <Check className="size-4" aria-hidden /> : <Save className="size-4" aria-hidden />} Reflect on this path
          </a>
          <button type="button" onClick={onRestart} className="inline-flex h-11 items-center gap-2 rounded-xl px-3 font-medium text-ink-2 hover:text-ink">
            <RotateCcw className="size-4" aria-hidden /> Start from the beginning
          </button>
        </div>
        <p className="sr-only">Scenario: {scenario.title}</p>
      </div>
    </section>
  );
}

/** Spotlights one best and one worst ending, then ranks every ending, so the player can see where theirs sits. */
function OutcomeRange({ scenario, currentId }: { scenario: Scenario; currentId: string }) {
  const endings = useMemo(
    () =>
      Object.values(scenario.nodes)
        .filter((n) => n.kind === "ending" && n.verdict)
        .sort((a, b) => tierStyle[a.verdict!.tier].order - tierStyle[b.verdict!.tier].order),
    [scenario],
  );
  const spotlight = (tier: VerdictTier) =>
    endings.find((n) => n.verdict!.tier === tier && n.verdict!.spotlight) ?? endings.find((n) => n.verdict!.tier === tier);
  const featured = [spotlight("best"), spotlight("worst")].filter((n): n is ScenarioNode => !!n);

  return (
    <section className="mt-8" aria-labelledby="range-title">
      <p className="font-mono text-xs text-ink-3">how your ending compares</p>
      <h4 id="range-title" className="mt-1 font-display text-xl font-semibold tracking-tight">The best and worst futures in this scenario</h4>
      {scenario.verdictBasis && <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-2">{scenario.verdictBasis}</p>}

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {featured.map((n) => {
          const v = n.verdict!;
          const route = choicesOnPath(scenario, pathToEnding(scenario, n.id) ?? []);
          const isYou = n.id === currentId;
          return (
            <article key={n.id} className={cx("rounded-xl border border-line border-t-4 p-5", tierStyle[v.tier].rule, isYou && "ring-2 ring-ink/70")}>
              <div className="flex flex-wrap items-center gap-2">
                <TierBadge tier={v.tier} size="sm" />
                {isYou && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-ink px-2 py-0.5 text-xs font-semibold text-paper">
                    <MapPin className="size-3" aria-hidden /> You reached this one
                  </span>
                )}
              </div>
              <p className="mt-3 font-display text-lg font-semibold">{n.title}</p>
              <p className="mt-1 font-medium leading-snug">{v.headline}</p>
              <div className="mt-3 space-y-2 text-[0.95rem] leading-relaxed text-ink-2">
                {n.body.map((b) => <p key={b}>{b}</p>)}
              </div>
              {route.length > 0 && (
                <div className="mt-4">
                  <p className="font-mono text-xs text-ink-3">how to get there</p>
                  <ol className="mt-1.5 space-y-1 text-sm">
                    {route.map((d, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="font-mono text-accent-ink tabular-nums">{i + 1}</span>
                        <span>{d.choice.label}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <div className="mt-5">
        <p className="font-mono text-xs text-ink-3">all {endings.length} endings, from best to worst</p>
        <ol className="mt-2 divide-y divide-line rounded-xl border border-line">
          {endings.map((n) => {
            const isYou = n.id === currentId;
            return (
              <li key={n.id} className={cx("flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5", isYou && "bg-paper-2")}>
                <span className="shrink-0 sm:w-48">
                  <TierBadge tier={n.verdict!.tier} size="sm" />
                </span>
                <span className={cx("min-w-0 flex-1 text-sm", isYou ? "font-semibold" : "text-ink-2")}>
                  <span className="font-medium text-ink">{n.title}</span> — {n.verdict!.headline}
                </span>
                {isYou && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold">
                    <MapPin className="size-3" aria-hidden /> your ending
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
