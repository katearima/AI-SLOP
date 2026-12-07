import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui";
import { GlitchTitle } from "./GlitchTitle";
import { toneVars, fileNumber, type Tone } from "./tone";

/** Radar scope with a rotating sweep and a few blips. Decorative. */
function Scope({ seed }: { seed: number }) {
  const blips = Array.from({ length: 5 }, (_, i) => {
    const a = ((seed * (i + 3) * 47) % 360) * (Math.PI / 180);
    const r = 22 + ((seed * (i + 1) * 13) % 58);
    return { x: 100 + Math.cos(a) * r, y: 100 + Math.sin(a) * r, d: (i * 0.6).toFixed(1) };
  });
  return (
    <svg viewBox="0 0 200 200" className="size-full" fill="none" aria-hidden>
      <defs>
        <radialGradient id="scope-fade" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--tone)" stopOpacity="0.16" />
          <stop offset="100%" stopColor="var(--tone)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="beam" x1="100" y1="100" x2="190" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--tone)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--tone)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="92" fill="url(#scope-fade)" />
      {[92, 66, 40].map((r) => (
        <circle key={r} cx="100" cy="100" r={r} stroke="rgb(232 235 241 / 0.22)" strokeWidth="0.7" strokeDasharray={r === 66 ? "2 3" : undefined} />
      ))}
      <path d="M100 6v188M6 100h188" stroke="rgb(232 235 241 / 0.16)" strokeWidth="0.6" />
      <g className="animate-scan" style={{ transformOrigin: "100px 100px" }}>
        <path d="M100 100 L192 100 A92 92 0 0 0 179.7 54 Z" fill="url(#beam)" />
        <line x1="100" y1="100" x2="192" y2="100" stroke="var(--tone)" strokeWidth="1" />
      </g>
      {blips.map((b, i) => (
        <g key={i}>
          <circle cx={b.x} cy={b.y} r="2.2" fill="var(--tone)" className="animate-pulse-soft" style={{ animationDelay: `${b.d}s` }} />
          {i === 0 && <rect x={b.x - 7} y={b.y - 7} width="14" height="14" stroke="#ff5a1f" strokeWidth="0.9" className="animate-blink" />}
        </g>
      ))}
    </svg>
  );
}

/**
 * The site's page header: a dark "monitoring" panel with a status strip, viewfinder corners,
 * a radar scope (or a custom aside) and a signal line. Used on every page.
 */
export function HudHeader({
  tone,
  fileNo: fileNoProp,
  eyebrow,
  back,
  meta = [],
  title,
  lede,
  children,
  aside,
  animate = true,
  size = "lg",
}: {
  tone: Tone;
  fileNo?: string;
  eyebrow?: string;
  back?: { href: string; label: string };
  meta?: string[];
  title: string;
  lede?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  /** Decode + glitch the title. */
  animate?: boolean;
  size?: "lg" | "md";
}) {
  const fileNo = fileNoProp ?? fileNumber(title.toLowerCase().replace(/[^a-z0-9]+/g, "-"));
  const seed = [...fileNo].reduce((n, c) => n + c.charCodeAt(0), 0);
  return (
    <header className="hud-dark viewfinder scanline relative overflow-hidden border-b border-black" style={toneVars(tone)}>
      <span className="vf-b" aria-hidden />
      {/* top status strip */}
      <div className="relative border-b border-[var(--hud-line)] font-mono text-[0.7rem] text-[var(--hud-dim)]">
        <Container wide className="flex h-9 items-center gap-4 overflow-hidden whitespace-nowrap">
          <span className="flex items-center gap-1.5 text-[#ff7a4d]"><span className="size-1.5 rounded-full bg-[#ff5a1f] animate-blink" aria-hidden />rec</span>
          <span>file {fileNo}</span>
          {eyebrow && <span className="text-[var(--tone)]">{eyebrow}</span>}
          {meta.map((m) => <span key={m} className="hidden sm:inline">{m}</span>)}
          <span className="ml-auto hidden md:inline">clearance: public · nothing about you is recorded</span>
        </Container>
      </div>

      <Container wide className="relative grid gap-8 py-8 md:py-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <div className="min-w-0">
          {back && (
            <Link href={back.href} className="inline-flex items-center gap-1.5 text-sm text-[var(--hud-dim)] hover:text-white">
              <ArrowLeft className="size-4" aria-hidden /> {back.label}
            </Link>
          )}
          <h1
            className={`${back ? "mt-4" : ""} max-w-4xl font-display leading-[0.98] tracking-[-0.045em] text-white text-balance ${size === "lg" ? "text-[clamp(2.4rem,5.2vw,4.4rem)]" : "text-[clamp(2rem,4vw,3.3rem)]"}`}
          >
            {animate ? <GlitchTitle text={title} /> : title}
          </h1>
          {lede && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#c3c9d4]">{lede}</p>}
          {children && <div className="mt-5">{children}</div>}
        </div>
        <div className={aside ? "w-full lg:w-[380px]" : "hidden w-[240px] shrink-0 lg:block xl:w-[280px]"}>
          {aside ?? (
            <div className="relative aspect-square">
              <Scope seed={seed} />
              <span className="absolute bottom-1 left-0 font-mono text-[0.65rem] text-[var(--hud-dim)]">tracking signals · {seed % 97} nodes</span>
            </div>
          )}
        </div>
      </Container>

      {/* signal line along the bottom edge */}
      <svg aria-hidden className="absolute inset-x-0 bottom-0 h-8 w-full opacity-60" viewBox="0 0 1200 32" preserveAspectRatio="none" fill="none">
        <path d="M0 22 L180 22 L200 8 L220 28 L240 22 L520 22 L536 4 L552 30 L568 22 L900 22 L912 12 L924 26 L936 22 L1200 22" stroke="var(--tone)" strokeWidth="1.2" strokeDasharray="6 6" className="animate-dash" vectorEffect="non-scaling-stroke" />
      </svg>
    </header>
  );
}
