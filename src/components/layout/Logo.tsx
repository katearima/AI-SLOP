export function Logo({ tone = "ink" }: { tone?: "ink" | "night" }) {
  return (
    <span className={`flex items-center gap-2.5 font-display text-[1.0625rem] font-semibold leading-none tracking-[-0.02em] ${tone === "night" ? "text-on-night" : "text-ink"}`}>
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
        <rect width="32" height="32" rx="8" fill="#0d1016" />
        <path d="M8 22 L16 8 L24 22" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="square" />
        <path d="M11 17 H21" stroke="#3b36f5" strokeWidth="2" />
        <rect x="14" y="20" width="4" height="4" fill="#c6f432" />
      </svg>
      AI Reality Lab
    </span>
  );
}
