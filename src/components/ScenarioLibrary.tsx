"use client";

import { useMemo, useState } from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";
import type { Scenario, Track, Difficulty, EvidenceStatus } from "@/lib/types";
import { cx, statusMeta } from "@/components/ui";

type Sort = "featured" | "short" | "long" | "az";

const trackLabels: Record<Track, string> = {
  life: "AI in Your Life",
  decision: "Decision Lab",
  futures: "Futures",
  investigation: "Investigations",
};

/**
 * Client-side search + filters over scenario metadata. Cards are pre-rendered
 * on the server and passed in, so this component only decides visibility/order.
 */
export function ScenarioLibrary({ items, cards }: { items: Scenario[]; cards: Record<string, React.ReactNode> }) {
  const [q, setQ] = useState("");
  const [track, setTrack] = useState<Track | "all">("all");
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");
  const [status, setStatus] = useState<EvidenceStatus | "all">("all");
  const [sort, setSort] = useState<Sort>("featured");

  const tracks = useMemo(() => [...new Set(items.map((s) => s.track))], [items]);
  const statuses = useMemo(() => [...new Set(items.map((s) => s.status))], [items]);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = items.filter((s) => {
      if (track !== "all" && s.track !== track) return false;
      if (difficulty !== "all" && s.difficulty !== difficulty) return false;
      if (status !== "all" && s.status !== status) return false;
      if (!needle) return true;
      return [s.title, s.subtitle, s.description, s.category, ...s.tags].join(" ").toLowerCase().includes(needle);
    });
    const sorted = [...list];
    if (sort === "short") sorted.sort((a, b) => a.minutes - b.minutes);
    if (sort === "long") sorted.sort((a, b) => b.minutes - a.minutes);
    if (sort === "az") sorted.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "featured") sorted.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    return sorted;
  }, [items, q, track, difficulty, status, sort]);

  const active = track !== "all" || difficulty !== "all" || status !== "all" || q;
  const clear = () => {
    setQ("");
    setTrack("all");
    setDifficulty("all");
    setStatus("all");
  };

  return (
    <div>
      <div className="sticky top-16 z-20 -mx-5 border-b border-line bg-paper/92 px-5 py-4 backdrop-blur-xl sm:-mx-8 sm:px-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search scenarios</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-ink-3" aria-hidden />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by topic, e.g. deepfakes, export controls, hiring…"
              className="h-12 w-full rounded-full border border-line-strong bg-elev pl-11 pr-4 placeholder:text-ink-3 focus:border-ink focus:outline-none"
            />
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <SlidersHorizontal className="size-4 text-ink-3" aria-hidden />
            <Select label="Track" value={track} onChange={(v) => setTrack(v as Track | "all")} options={[["all", "All tracks"], ...tracks.map((t) => [t, trackLabels[t]] as [string, string])]} />
            <Select
              label="Difficulty"
              value={difficulty}
              onChange={(v) => setDifficulty(v as Difficulty | "all")}
              options={[["all", "Any level"], ["introductory", "Introductory"], ["intermediate", "Intermediate"], ["advanced", "Advanced"]]}
            />
            <Select label="Evidence type" value={status} onChange={(v) => setStatus(v as EvidenceStatus | "all")} options={[["all", "Any evidence type"], ...statuses.map((s) => [s, statusMeta[s].short] as [string, string])]} />
            <Select label="Sort" value={sort} onChange={(v) => setSort(v as Sort)} options={[["featured", "Featured first"], ["short", "Shortest first"], ["long", "Longest first"], ["az", "A–Z"]]} />
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4" aria-live="polite">
        <p className="text-sm text-ink-2">
          Showing <strong className="font-semibold text-ink">{results.length}</strong> of {items.length} scenarios
        </p>
        {active && (
          <button type="button" onClick={clear} className="inline-flex items-center gap-1 text-sm font-semibold text-ink-2 hover:text-ink">
            <X className="size-4" aria-hidden /> Clear filters
          </button>
        )}
      </div>

      {results.length ? (
        <ul className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {results.map((s) => (
            <li key={s.id}>{cards[s.id]}</li>
          ))}
        </ul>
      ) : (
        <div className="mt-10 rounded-[22px] border border-dashed border-line-strong p-12 text-center">
          <p className="font-display text-xl font-semibold">No scenarios match these filters.</p>
          <p className="mt-2 text-ink-2">Try a broader search, or clear the filters.</p>
          <button type="button" onClick={clear} className="mt-5 h-10 rounded-full bg-ink px-5 text-sm font-semibold text-paper">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  return (
    <label className="relative">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cx(
          "h-10 appearance-none rounded-full border bg-elev pl-4 pr-9 text-sm font-medium focus:border-ink focus:outline-none",
          value !== "all" && value !== "featured" ? "border-ink" : "border-line-strong",
        )}
      >
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
      <svg aria-hidden viewBox="0 0 10 6" className="pointer-events-none absolute right-3.5 top-1/2 w-2.5 -translate-y-1/2 text-ink-3">
        <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </label>
  );
}
