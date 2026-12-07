"use client";

import { useStored } from "@/lib/store/local";

export interface Prefs {
  theme: "system" | "light" | "dark";
  reading: boolean;
  size: "md" | "lg" | "xl";
  motion: "system" | "reduce" | "full";
}

export const defaultPrefs: Prefs = { theme: "light", reading: false, size: "md", motion: "system" };

export function applyPrefs(p: Prefs) {
  const d = document.documentElement;
  const dark = p.theme === "dark" || (p.theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  d.dataset.theme = dark ? "dark" : "light";
  if (p.reading) d.dataset.reading = "on";
  else delete d.dataset.reading;
  if (p.size !== "md") d.dataset.size = p.size;
  else delete d.dataset.size;
  if (p.motion !== "system") d.dataset.motion = p.motion;
  else delete d.dataset.motion;
}

export function usePrefs() {
  const [prefs, setPrefs, hydrated] = useStored<Prefs>("prefs", defaultPrefs);
  const update = (patch: Partial<Prefs>) => {
    const next = { ...defaultPrefs, ...prefs, ...patch };
    setPrefs(next);
    applyPrefs(next);
  };
  return { prefs: { ...defaultPrefs, ...prefs }, update, hydrated };
}

/** True when animations should be skipped (user setting or OS preference). */
export function prefersReducedMotion() {
  if (typeof document === "undefined") return false;
  const m = document.documentElement.dataset.motion;
  if (m === "reduce") return true;
  if (m === "full") return false;
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}
