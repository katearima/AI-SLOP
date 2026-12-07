import type { CSSProperties } from "react";

/** Each kind of material gets its own signal colour, used for accents on the dark HUD and in the text. */
export type Tone = "cyan" | "violet" | "coral" | "lime";

const tones: Record<Tone, { tone: string; ink: string; soft: string; label: string }> = {
  cyan: { tone: "#22d3ee", ink: "var(--cyan-ink)", soft: "var(--cyan-soft)", label: "everyday AI" },
  violet: { tone: "#8f8bff", ink: "var(--accent-ink)", soft: "var(--accent-soft)", label: "decisions" },
  coral: { tone: "#ff6a33", ink: "var(--coral-ink)", soft: "var(--coral-soft)", label: "investigation" },
  lime: { tone: "#c6f432", ink: "var(--green-ink)", soft: "var(--green-soft)", label: "futures" },
};

export function toneForTrack(track: string): Tone {
  if (track === "life") return "cyan";
  if (track === "investigation") return "coral";
  if (track === "futures") return "lime";
  return "violet";
}

export function toneLabel(t: Tone) {
  return tones[t].label;
}

/** CSS variables to put on a wrapper: --tone (bright, for dark surfaces), --tone-ink (readable on paper), --tone-soft. */
export function toneVars(t: Tone): CSSProperties {
  const v = tones[t];
  return { "--tone": v.tone, "--tone-ink": v.ink, "--tone-soft": v.soft } as CSSProperties;
}

/** A stable, official-looking file number for a piece of content, e.g. "CV-4127". */
export function fileNumber(id: string) {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const initials = id.split("-").filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");
  return `${initials}-${String(h % 10000).padStart(4, "0")}`;
}
