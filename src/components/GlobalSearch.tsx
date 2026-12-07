"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import { Search } from "lucide-react";

export interface SearchItem { kind: string; title: string; text: string; href: string }

export function GlobalSearch({ items }: { items: SearchItem[] }) {
  // The page is static, so the ?q= query is read from the URL on the client.
  const urlQ = useSyncExternalStore(
    () => () => {},
    () => new URLSearchParams(window.location.search).get("q") ?? "",
    () => "",
  );
  const [typed, setQ] = useState<string | null>(null);
  const q = typed ?? urlQ;
  const results = useMemo(() => {
    const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return items.filter((i) => { const h = `${i.title} ${i.text}`.toLowerCase(); return terms.every((t) => h.includes(t)); }).slice(0, 60);
  }, [q, items]);
  return (
    <div>
      <label className="relative block">
        <span className="sr-only">Search the lab</span>
        <Search className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-ink-3" aria-hidden />
        <input autoFocus type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try “voice”, “export controls”, “hiring”…" className="h-14 w-full rounded-full border border-line-strong bg-elev pl-14 pr-5 text-lg placeholder:text-ink-3 focus:border-ink focus:outline-none" />
      </label>
      <p className="mt-6 text-sm text-ink-2" aria-live="polite">{q.trim() ? `${results.length} result${results.length === 1 ? "" : "s"}` : `Search ${items.length} scenarios, incidents, forecasts, policies and pathways.`}</p>
      <ul className="mt-4 divide-y divide-line">
        {results.map((r) => (
          <li key={r.href}>
            <Link href={r.href} className="block py-5 hover:bg-paper-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink-3">{r.kind}</span>
              <span className="mt-1 block font-display text-lg font-semibold">{r.title}</span>
              <span className="mt-1 line-clamp-2 block text-ink-2">{r.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
