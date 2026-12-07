import { ExternalLink } from "lucide-react";
import type { Source, SourceKind } from "@/lib/types";
import { formatDate } from "@/components/ui";

const kindLabel: Record<SourceKind, string> = {
  primary: "Primary disclosure",
  government: "Government",
  academic: "Academic",
  court: "Court record",
  company: "Company",
  journalism: "Journalism",
  analysis: "Independent analysis",
};

/** Source list with type, publisher and date. Expandable notes. */
export function SourceList({ sources, numbered = true }: { sources: Source[]; numbered?: boolean }) {
  if (!sources.length) return <p className="text-ink-2">No external sources — this content is an illustrative hypothetical.</p>;
  return (
    <ol className="divide-y divide-line border-y border-line">
      {sources.map((s, i) => (
        <li key={s.id} id={`src-${s.id}`} className="grid gap-2 py-4 sm:grid-cols-[2.5rem_1fr]">
          {numbered && <span className="font-display text-sm font-semibold text-ink-3 tabular-nums">[{i + 1}]</span>}
          <div>
            <a href={s.url} target="_blank" rel="noreferrer" className="group inline font-medium leading-snug hover:text-accent-ink">
              {s.title}
              <ExternalLink className="ml-1.5 inline size-3.5 align-baseline text-ink-3 group-hover:text-accent-ink" aria-hidden />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <p className="mt-1 text-sm text-ink-3">
              <span className="font-semibold text-ink-2">{kindLabel[s.kind]}</span> · {s.publisher}
              {s.date ? ` · ${formatDate(s.date)}` : ""}
            </p>
            {s.note && <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{s.note}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
