/**
 * Decorative "surveillance" layer behind learning pages: a faint grid, margin data streams,
 * a radar ping and redaction bars. Purely visual and hidden from assistive technology.
 * Place inside a `relative isolate` wrapper.
 */
function streamText(seed: number, lines: number) {
  let x = seed || 1;
  const out: string[] = [];
  for (let i = 0; i < lines; i++) {
    x = (x * 1103515245 + 12345) >>> 0;
    const hex = (x >>> 8).toString(16).padStart(6, "0").slice(0, 6).toUpperCase();
    const tag = ["SCAN", "TRACE", "FLAG", "SYNC", "MATCH", "LOG", "PING", "HOLD"][x % 8];
    out.push(i % 3 === 0 ? `${tag} ${hex.slice(0, 4)}` : `0x${hex}`);
  }
  return out;
}

export function Backdrop({ seed = 7 }: { seed?: number }) {
  const left = streamText(seed, 40);
  const right = streamText(seed * 7 + 3, 40);
  const col = (lines: string[], speed: string) => (
    <div className="data-stream font-mono text-[10px] leading-[22px] text-ink-3" style={{ ["--stream-speed" as string]: speed }}>
      {[...lines, ...lines].map((l, i) => (
        <div key={i} className={i % 11 === 4 ? "text-[var(--tone-ink,var(--accent-ink))]" : undefined}>{l}</div>
      ))}
    </div>
  );
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="bench absolute inset-0 opacity-70" />
      {/* margin streams, wide screens only */}
      <div className="absolute inset-y-0 left-2 hidden w-20 overflow-hidden opacity-35 [mask-image:linear-gradient(transparent,black_15%,black_85%,transparent)] 2xl:block">{col(left, "80s")}</div>
      <div className="absolute inset-y-0 right-2 hidden w-20 overflow-hidden text-right opacity-35 [mask-image:linear-gradient(transparent,black_15%,black_85%,transparent)] 2xl:block">{col(right, "65s")}</div>
      {/* radar ping near the top right */}
      <svg className="absolute -right-24 top-[30rem] hidden size-[420px] opacity-[0.18] lg:block" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="96" stroke="var(--tone-ink, var(--ink-3))" strokeWidth="0.6" />
        <circle cx="100" cy="100" r="64" stroke="var(--tone-ink, var(--ink-3))" strokeWidth="0.6" strokeDasharray="2 4" />
        <circle cx="100" cy="100" r="32" stroke="var(--tone-ink, var(--ink-3))" strokeWidth="0.6" />
        <path d="M100 0v200M0 100h200" stroke="var(--tone-ink, var(--ink-3))" strokeWidth="0.4" />
        <circle className="ping-ring" cx="100" cy="100" r="70" stroke="var(--tone-ink, var(--ink-3))" strokeWidth="1.2" />
      </svg>
      {/* redaction bars drifting in the far margin */}
      <div className="absolute left-[3%] top-[62rem] hidden space-y-2 opacity-[0.07] xl:block">
        <div className="h-2.5 w-28 rounded-sm bg-ink animate-drift" />
        <div className="h-2.5 w-16 rounded-sm bg-ink" />
        <div className="h-2.5 w-24 rounded-sm bg-ink animate-drift" />
      </div>
    </div>
  );
}
