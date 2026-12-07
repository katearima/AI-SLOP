import Link from "next/link";
import type { Incident } from "@/lib/types";
import { formatDate } from "@/components/ui";

/** Scrolling wire of real incidents. Pauses on hover/focus; static under reduced motion. */
export function IncidentTicker({ items }: { items: Incident[] }) {
  const row = items.map((i) => (
    <Link key={i.id} href={`/incidents/${i.id}`} className="inline-flex items-center gap-2 px-6 hover:text-white hover:underline">
      <span className="text-coral">■ incident</span>
      <span className="opacity-60">{i.dateLabel ?? formatDate(i.date)}</span>
      <span>{i.title}</span>
    </Link>
  ));
  return (
    <div className="group overflow-hidden whitespace-nowrap bg-[#0d1016] py-2.5 font-mono text-[0.8125rem] text-[#e9ecf2]" aria-label="Recent real-world AI incidents">
      <div className="inline-flex animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
        <div className="inline-flex">{row}</div>
        <div className="inline-flex" aria-hidden>{items.map((i) => (
          <span key={i.id} className="inline-flex items-center gap-2 px-6">
            <span className="text-coral">■ incident</span>
            <span className="opacity-60">{i.dateLabel ?? formatDate(i.date)}</span>
            <span>{i.title}</span>
          </span>
        ))}</div>
      </div>
    </div>
  );
}
