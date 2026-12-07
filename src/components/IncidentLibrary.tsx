"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, ExternalLink } from "lucide-react";
import type { Incident, IncidentCategory } from "@/lib/types";
import { cx, formatDate } from "@/components/ui";
import { incidentCategoryLabel, verificationLabel } from "@/components/incident-labels";

export function IncidentLibrary({ items }: { items: Incident[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<IncidentCategory | "all">("all");
  const cats = useMemo(() => [...new Set(items.map((i) => i.category))], [items]);
  const list = useMemo(() => {
    const n = q.trim().toLowerCase();
    return [...items]
      .filter((i) => (cat === "all" || i.category === cat) && (!n || [i.title, i.summary, i.location, i.technology, ...i.organizations].join(" ").toLowerCase().includes(n)))
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [items, q, cat]);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Search incidents</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-ink-3" aria-hidden />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search organisations, places, technologies…" className="h-12 w-full rounded-full border border-line-strong bg-elev pl-11 pr-4 placeholder:text-ink-3 focus:border-ink focus:outline-none" />
        </label>
        <div className="no-scrollbar flex gap-2 overflow-x-auto" role="group" aria-label="Filter by category">
          {(["all", ...cats] as const).map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={cx("h-10 whitespace-nowrap rounded-full border px-4 text-sm font-semibold", cat === c ? "border-ink bg-ink text-paper" : "border-line-strong hover:border-ink")}>
              {c === "all" ? "All" : incidentCategoryLabel[c]}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-6 text-sm text-ink-2" aria-live="polite">{list.length} incident{list.length === 1 ? "" : "s"}</p>
      <ol className="relative mt-6 border-l border-line-strong pl-6 sm:pl-10">
        {list.map((i) => {
          const v = verificationLabel[i.verification];
          return (
            <li key={i.id} className="relative pb-7 last:pb-0">
              <span aria-hidden className="absolute -left-[31px] top-2 size-3 rounded-sm border-2 border-paper bg-coral sm:-left-[47px]" />
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <time dateTime={i.date} className="font-display font-semibold tabular-nums">{i.dateLabel ?? formatDate(i.date)}</time>
                <span className="text-ink-3">· {i.location}</span>
                <span className={cx("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold", v.cls)}><span aria-hidden>{v.glyph}</span>{v.label}</span>
                <span className="rounded-full border border-line px-2 py-0.5 text-xs font-medium text-ink-2">{incidentCategoryLabel[i.category]}</span>
              </div>
              <Link href={`/incidents/${i.id}`} className="mt-1.5 block max-w-3xl font-display text-xl font-medium tracking-tight hover:text-accent-ink">{i.title}</Link>
              <p className="mt-1.5 line-clamp-2 max-w-3xl leading-relaxed text-ink-2">{i.summary}</p>
              <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-3">
                <span>{i.organizations.join(" · ")}</span>
                {i.sources[0] && (
                  <a href={i.sources[0].url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium text-accent-ink hover:underline">
                    {i.sources[0].publisher} <ExternalLink className="size-3.5" aria-hidden /><span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
