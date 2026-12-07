import type { ReactNode } from "react";
import { cx } from "@/components/ui";

/**
 * "How this page works": a short numbered strip so people know what to do
 * before they start reading. Steps are a genuine sequence.
 */
export function HowTo({ steps, className, title = "How it works" }: { steps: { title: string; text?: ReactNode }[]; className?: string; title?: string }) {
  return (
    <section aria-label={title} className={cx("rounded-2xl border border-line bg-elev p-4 sm:p-5", className)}>
      <p className="cap">{"// " + title.toLowerCase()}</p>
      <ol className={cx("mt-3 grid gap-3", steps.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3")}>
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-3">
            <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-lg bg-ink font-mono text-[0.8rem] text-paper">{i + 1}</span>
            <span className="min-w-0">
              <span className="block font-medium leading-snug">{s.title}</span>
              {s.text && <span className="mt-0.5 hidden text-sm leading-snug text-ink-2 sm:block">{s.text}</span>}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
