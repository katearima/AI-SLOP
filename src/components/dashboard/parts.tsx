"use client";

import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { cx } from "@/components/ui";

/** Shared form styles so every dashboard form feels like one system. */
export const inputCls =
  "h-11 w-full rounded-xl border border-line-strong bg-paper px-3.5 text-[0.95rem] text-ink placeholder:text-ink-3 transition-colors hover:border-ink/50 focus-visible:border-ink";
export const textareaCls =
  "w-full rounded-xl border border-line-strong bg-paper px-3.5 py-3 text-[0.95rem] leading-relaxed text-ink placeholder:text-ink-3 transition-colors hover:border-ink/50 focus-visible:border-ink";
export const labelCls = "block font-display text-sm font-semibold tracking-tight text-ink";
export const hintCls = "mt-1 text-xs leading-relaxed text-ink-3";

export function Field({ label, hint, htmlFor, children, className }: { label: string; hint?: ReactNode; htmlFor: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className={labelCls}>
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      {hint && <p className={hintCls}>{hint}</p>}
    </div>
  );
}

/** A titled dashboard panel. `as` lets panels nest correctly in the heading outline. */
export function Panel({
  id,
  eyebrow,
  title,
  action,
  children,
  className,
  tone = "elev",
  headingLevel = 2,
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  tone?: "elev" | "paper-2" | "night" | "plain";
  headingLevel?: 2 | 3;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <section
      aria-labelledby={`${id}-title`}
      className={cx(
        "rounded-[22px] p-5 sm:p-7",
        tone === "elev" && "border border-line bg-elev",
        tone === "paper-2" && "bg-paper-2",
        tone === "night" && "bg-night text-on-night",
        className,
      )}
      data-theme={tone === "night" ? "dark" : undefined}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          {eyebrow && <p className="font-mono text-xs text-ink-3">{eyebrow}</p>}
          <H id={`${id}-title`} className={cx("font-display text-2xl font-semibold tracking-[-0.025em]", eyebrow && "mt-1.5")}>
            {title}
          </H>
        </div>
        {action}
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

/** Polite live region for confirmations. Clears itself after a while. */
export function useAnnouncer(timeout = 5000) {
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);
  const announce = (m: string) => {
    setMessage(m);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), timeout);
  };
  return { message, announce };
}

export function LiveMessage({ message, className, tone = "ok" }: { message: string; className?: string; tone?: "ok" | "error" }) {
  return (
    <p role={tone === "error" ? "alert" : "status"} aria-live={tone === "error" ? "assertive" : "polite"} className={cx("min-h-[1.25rem] text-sm", tone === "error" ? "text-coral-ink" : "text-green-ink", className)}>
      {message}
    </p>
  );
}

export function CopyButton({ text, label, className }: { text: string; label: string; className?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2500);
  };
  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={copy}
        aria-label={label}
        className={cx("inline-flex size-9 items-center justify-center rounded-full border border-line-strong transition-colors hover:border-ink", className)}
      >
        {state === "copied" ? <Check className="size-4 text-green-ink" aria-hidden /> : <Copy className="size-4" aria-hidden />}
      </button>
      <span role="status" aria-live="polite" className="text-xs text-ink-3">
        {state === "copied" ? "Copied" : state === "failed" ? "Copy failed — select the code and copy it manually" : ""}
      </span>
    </span>
  );
}

export function IconButton({ label, children, className, ...props }: ComponentProps<"button"> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cx("inline-flex size-9 shrink-0 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-ink/[0.07] hover:text-ink", className)}
      {...props}
    >
      {children}
    </button>
  );
}

/** Big tabular number with a caption — used for progress figures. */
export function Stat({ label, value, sub, className }: { label: string; value: ReactNode; sub?: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <dt className="text-sm text-ink-3">{label}</dt>
      <dd className="mt-1 font-display text-4xl font-semibold tracking-[-0.03em] tabular-nums">{value}</dd>
      {sub && <dd className="mt-1 text-sm text-ink-2">{sub}</dd>}
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading your dashboard" className="space-y-4 py-16">
      <div className="h-10 w-2/3 max-w-xl animate-pulse rounded-xl bg-ink/[0.06]" />
      <div className="h-5 w-1/2 max-w-md animate-pulse rounded-lg bg-ink/[0.05]" />
      <div className="grid gap-4 pt-6 md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-44 animate-pulse rounded-[22px] bg-ink/[0.05]" />
        ))}
      </div>
    </div>
  );
}
