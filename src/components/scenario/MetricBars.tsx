import type { MetricDef } from "@/lib/types";
import { cx } from "@/components/ui";

const words: Record<number, string> = { [-2]: "Much lower", [-1]: "Lower", 0: "Unchanged", 1: "Higher", 2: "Much higher" };

/**
 * Diverging bars for illustrative indicators (−2 … +2). Values are also
 * written as words so meaning never depends on colour or bar length alone.
 */
export function MetricBars({ defs, values, compact, caption = true }: { defs: MetricDef[]; values: Record<string, number>; compact?: boolean; caption?: boolean }) {
  return (
    <figure>
      <ul className={cx("space-y-3", compact && "space-y-2")}>
        {defs.map((d) => {
          const v = values[d.key] ?? 0;
          const pct = (Math.abs(v) / 2) * 50;
          // Colour follows whether the change is desirable, not just its direction.
          const tone = d.polarity === "neutral" || v === 0 ? 0 : d.polarity === "lower-better" ? -Math.sign(v) : Math.sign(v);
          return (
            <li key={d.key} title={`Higher means: ${d.higherMeans}${d.polarity === "lower-better" ? " (lower is better)" : d.polarity === "neutral" ? " (neither good nor bad)" : ""}`}>
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="font-medium">{d.label}</span>
                <span className={cx("tabular-nums", tone > 0 ? "text-green-ink" : tone < 0 ? "text-coral-ink" : "text-ink-3")}>
                  {v > 0 ? `+${v}` : v} · {words[v] ?? v}
                </span>
              </div>
              <div className="relative mt-1.5 h-2 rounded-full bg-ink/[0.07]" aria-hidden>
                <span className="absolute inset-y-0 left-1/2 w-px bg-line-strong" />
                <span
                  className={cx("absolute inset-y-0 rounded-full transition-all duration-500", tone > 0 ? "bg-green" : tone < 0 ? "bg-coral" : "bg-ink-3")}
                  style={v >= 0 ? { left: "50%", width: `${pct}%` } : { right: "50%", width: `${pct}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
      {caption && (
        <figcaption className="mt-4 text-xs leading-relaxed text-ink-3">
          Illustrative assessment inside this fictional scenario, relative to the starting point. Not a forecast or measurement.
        </figcaption>
      )}
    </figure>
  );
}
