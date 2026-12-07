import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import type { EvidenceStatus } from "@/lib/types";

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export function Container({ className, children, wide }: { className?: string; children: ReactNode; wide?: boolean }) {
  return <div className={cx("mx-auto w-full px-5 sm:px-8", wide ? "max-w-[1440px]" : "max-w-[1240px]", className)}>{children}</div>;
}

/** Turns "Real-world incidents" into "(R)eal-world incidents." — the widget narrator voice. */
export function capText(text: string) {
  const t = text.trim();
  if (!t) return t;
  const body = t.slice(1) + (/[.?!]$/.test(t) ? "" : ".");
  return `(${t[0].toUpperCase()})${body}`;
}

export function Eyebrow({ index, children, className, tone = "ink" }: { index?: string; children: ReactNode; className?: string; tone?: "ink" | "night" }) {
  return (
    <p className={cx("font-mono text-[0.8125rem] tracking-[0.01em]", tone === "night" ? "text-on-night/80" : "text-accent-ink", className)}>
      <span aria-hidden className="text-ink-3">{"// "}</span>
      {children}
      {index && <span className="ml-3 text-ink-3">{index}</span>}
    </p>
  );
}

/** A desktop widget: white card with a centred "(Y)our …" caption. */
export function Widget({
  caption,
  tone = "white",
  className,
  children,
  as: Tag = "section",
  align = "left",
}: {
  caption?: string;
  tone?: "white" | "fog" | "sand" | "slate";
  className?: string;
  children: ReactNode;
  as?: "section" | "div" | "article" | "aside";
  align?: "center" | "left";
}) {
  const toneCls = { white: "", fog: "widget-fog", sand: "widget-sand", slate: "widget-slate" }[tone];
  return (
    <Tag className={cx("widget", toneCls, className)}>
      {caption && <p className={cx("cap mb-4", align === "left" && "cap-left")}>{caption}</p>}
      {children}
    </Tag>
  );
}

type Variant = "primary" | "secondary" | "ghost" | "light" | "accent";
const variants: Record<Variant, string> = {
  primary: "bg-accent text-white hover:bg-accent-ink hover:shadow-[0_0_0_4px_var(--accent-soft)]",
  accent: "bg-ink text-paper hover:bg-accent",
  secondary: "border border-line-strong bg-elev text-ink hover:border-ink",
  ghost: "text-ink hover:bg-ink/[0.06]",
  light: "bg-white text-ink hover:bg-paper-2",
};
const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-[background-color,color,transform] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-45";
const sizes = { sm: "h-9 px-4 text-sm", md: "h-11 px-6 text-[0.9375rem]", lg: "h-12 px-7 text-base" };

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: Variant; size?: keyof typeof sizes }) {
  return <button type="button" className={cx(base, variants[variant], sizes[size], className)} {...props} />;
}

export function LinkButton({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; size?: keyof typeof sizes }) {
  return <Link className={cx(base, variants[variant], sizes[size], className)} {...props} />;
}

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cx("inline-flex items-center rounded-md border border-line bg-elev px-2 py-0.5 font-mono text-[0.75rem] text-ink-2", className)}>
      {children}
    </span>
  );
}

export const statusMeta: Record<EvidenceStatus, { label: string; short: string; className: string; description: string }> = {
  documented: {
    label: "Documented incident",
    short: "Documented",
    className: "bg-green-soft text-green-ink",
    description: "Established by primary sources such as official reports, court records or company disclosures.",
  },
  hypothetical: {
    label: "Hypothetical scenario",
    short: "Hypothetical",
    className: "bg-accent-soft text-accent-ink",
    description: "An illustrative, fictional situation designed for learning. Not a description of real events.",
  },
  "possible-future": {
    label: "Possible future",
    short: "Possible future",
    className: "bg-amber-soft text-amber-ink",
    description: "One plausible pathway among many. Not a prediction.",
  },
  research: {
    label: "Research finding",
    short: "Research",
    className: "bg-fog text-ink",
    description: "Summarises published research. Findings may be preliminary or contested.",
  },
  forecast: {
    label: "Forecast question",
    short: "Forecast",
    className: "bg-cyan-soft text-cyan-ink",
    description: "A precisely defined question about the future, with resolution criteria.",
  },
  policy: {
    label: "Policy proposal",
    short: "Policy",
    className: "bg-fog text-ink-2",
    description: "A recommendation or proposal about what decision-makers could do.",
  },
};

/** Status badge: shape + text, never colour alone. */
export function StatusBadge({ status, className, long }: { status: EvidenceStatus; className?: string; long?: boolean }) {
  const m = statusMeta[status];
  return (
    <span
      title={m.description}
      className={cx("inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[0.75rem] font-medium", m.className, className)}
    >
      <StatusGlyph status={status} />
      {long ? m.label : m.short}
    </span>
  );
}

export function StatusGlyph({ status, size = 9 }: { status: EvidenceStatus; size?: number }) {
  const s = size;
  const common = { width: s, height: s, viewBox: "0 0 10 10", "aria-hidden": true, className: "shrink-0" } as const;
  switch (status) {
    case "documented":
      return (
        <svg {...common}>
          <circle cx="5" cy="5" r="4.5" fill="currentColor" />
        </svg>
      );
    case "hypothetical":
      return (
        <svg {...common}>
          <rect x="1.5" y="1.5" width="7" height="7" transform="rotate(45 5 5)" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "possible-future":
      return (
        <svg {...common}>
          <path d="M5 0.8 L9.4 9 H0.6 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "research":
      return (
        <svg {...common}>
          <rect x="1" y="1" width="8" height="8" fill="currentColor" />
        </svg>
      );
    case "forecast":
      return (
        <svg {...common}>
          <circle cx="5" cy="5" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5 5 L5 1 A4 4 0 0 1 9 5 Z" fill="currentColor" />
        </svg>
      );
    case "policy":
      return (
        <svg {...common}>
          <path d="M5 0.5 L9.5 9.5 H0.5 Z" fill="currentColor" />
        </svg>
      );
  }
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  lede,
  className,
  tone = "ink",
  action,
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  className?: string;
  tone?: "ink" | "night";
  action?: ReactNode;
}) {
  return (
    <div className={cx("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-3xl">
        <Eyebrow index={index} tone={tone}>
          {eyebrow}
        </Eyebrow>
        <h2 className={cx("mt-5 font-display text-display font-semibold tracking-[-0.03em]", tone === "night" ? "text-on-night" : "text-ink")}>{title}</h2>
        {lede && <p className={cx("mt-5 max-w-2xl text-lg leading-relaxed", tone === "night" ? "text-on-night/75" : "text-ink-2")}>{lede}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function EmptyState({ title, children, action }: { title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-line-strong p-8 text-center">
      <p className="font-display text-lg font-semibold">{title}</p>
      {children && <div className="mx-auto mt-2 max-w-md text-ink-2">{children}</div>}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { year: "numeric", month: "short", day: "numeric" }) {
  if (!iso) return "";
  const parts = iso.slice(0, 10).split("-");
  const d = new Date(Date.UTC(Number(parts[0]), Number(parts[1] ?? 1) - 1, Number(parts[2] ?? 1)));
  if (parts.length === 2) return d.toLocaleDateString("en-GB", { year: "numeric", month: "long", timeZone: "UTC" });
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { ...opts, timeZone: "UTC" });
}
