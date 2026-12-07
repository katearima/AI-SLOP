"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cx } from "@/components/ui";

/** Accessible tabs (WAI-ARIA tabs pattern) with arrow-key navigation and #hash deep links. */
export function Tabs({ tabs, label, variant = "cards", sticky }: { tabs: { id: string; label: ReactNode; sub?: string; content: ReactNode }[]; label: string; variant?: "cards" | "bar"; sticky?: boolean }) {
  const [active, setActive] = useState(tabs[0].id);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fromHash = (e?: Event) => {
      const h = window.location.hash.slice(1);
      if (!tabs.some((t) => t.id === h)) return;
      setActive(h);
      // An in-page link (e.g. "Reflect on this path") switched tabs: bring the tabs back into view.
      if (e) requestAnimationFrame(() => rootRef.current?.scrollIntoView({ block: "start" }));
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [tabs]);

  const select = (id: string, focus = false) => {
    setActive(id);
    history.replaceState(null, "", `#${id}`);
    if (focus) refs.current[tabs.findIndex((t) => t.id === id)]?.focus();
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = tabs.length;
    if (e.key === "ArrowRight") select(tabs[(i + 1) % n].id, true);
    else if (e.key === "ArrowLeft") select(tabs[(i - 1 + n) % n].id, true);
    else if (e.key === "Home") select(tabs[0].id, true);
    else if (e.key === "End") select(tabs[n - 1].id, true);
    else return;
    e.preventDefault();
  };

  return (
    <div ref={rootRef} className="scroll-mt-20">
      <div
        role="tablist"
        aria-label={label}
        className={cx(
          variant === "bar" ? "no-scrollbar flex gap-1 overflow-x-auto rounded-xl border border-line bg-elev p-1" : "grid gap-2 sm:grid-cols-3",
          sticky && "sticky top-[4.75rem] z-30 shadow-card",
        )}
      >
        {tabs.map((t, i) => {
          const on = t.id === active;
          return (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              type="button"
              id={`${base}-tab-${t.id}`}
              aria-selected={on}
              aria-controls={`${base}-panel-${t.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => select(t.id)}
              onKeyDown={(e) => onKey(e, i)}
              className={cx(
                variant === "bar"
                  ? cx("flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-[0.9375rem] font-medium transition-colors", on ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper-2 hover:text-ink")
                  : cx("rounded-[18px] border p-5 text-left transition-colors", on ? "border-ink bg-ink text-paper" : "border-line bg-elev hover:border-line-strong"),
              )}
            >
              <span className={cx(variant === "bar" ? "" : "block font-display text-lg font-semibold tracking-tight")}>{t.label}</span>
              {t.sub && variant !== "bar" && <span className={cx("mt-1 block text-sm", on ? "text-paper/70" : "text-ink-2")}>{t.sub}</span>}
            </button>
          );
        })}
      </div>
      {tabs.map((t) => (
        <div key={t.id} role="tabpanel" id={`${base}-panel-${t.id}`} aria-labelledby={`${base}-tab-${t.id}`} hidden={t.id !== active} tabIndex={0} className={cx(variant === "bar" ? "mt-6" : "mt-10", "focus-visible:outline-none")}>
          {t.content}
        </div>
      ))}
    </div>
  );
}
