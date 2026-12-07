"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Settings2, Sun, Moon, Monitor } from "lucide-react";
import { cx } from "@/components/ui";
import { usePrefs, type Prefs } from "./prefs";

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string; icon?: React.ReactNode }[];
  onChange: (v: T) => void;
}) {
  const id = useId();
  return (
    <fieldset>
      <legend id={id} className="mb-2 text-sm font-medium text-ink-2">
        {label}
      </legend>
      <div role="radiogroup" aria-labelledby={id} className="grid auto-cols-fr grid-flow-col gap-1 rounded-full bg-paper-2 p-1">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={value === o.value}
            onClick={() => onChange(o.value)}
            className={cx(
              "flex items-center justify-center gap-1.5 rounded-full px-2 py-1.5 text-sm font-medium transition-colors",
              value === o.value ? "bg-elev text-ink shadow-sm" : "text-ink-2 hover:text-ink",
            )}
          >
            {o.icon}
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function SettingsMenu() {
  const [open, setOpen] = useState(false);
  const { prefs, update } = usePrefs();
  const ref = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Keep "system" theme in sync with OS changes.
  useEffect(() => {
    if (prefs.theme !== "system") return;
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const fn = () => (document.documentElement.dataset.theme = mq.matches ? "dark" : "light");
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, [prefs.theme]);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        aria-label="Display and accessibility settings"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="grid size-10 place-items-center rounded-full text-ink-2 hover:bg-paper-2 hover:text-ink"
      >
        <Settings2 className="size-[18px]" aria-hidden />
      </button>
      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label="Display and accessibility"
          className="absolute right-0 top-full mt-3 w-[320px] space-y-5 rounded-2xl border border-line bg-elev p-5 shadow-card"
        >
          <p className="text-base font-medium">Display &amp; accessibility</p>
          <Segmented<Prefs["theme"]>
            label="Theme"
            value={prefs.theme}
            onChange={(theme) => update({ theme })}
            options={[
              { value: "light", label: "Light", icon: <Sun className="size-3.5" aria-hidden /> },
              { value: "dark", label: "Dark", icon: <Moon className="size-3.5" aria-hidden /> },
              { value: "system", label: "Auto", icon: <Monitor className="size-3.5" aria-hidden /> },
            ]}
          />
          <Segmented<Prefs["size"]>
            label="Text size"
            value={prefs.size}
            onChange={(size) => update({ size })}
            options={[
              { value: "md", label: "A" },
              { value: "lg", label: "A+" },
              { value: "xl", label: "A++" },
            ]}
          />
          <Segmented<Prefs["motion"]>
            label="Motion"
            value={prefs.motion}
            onChange={(motion) => update({ motion })}
            options={[
              { value: "system", label: "Auto" },
              { value: "reduce", label: "Reduced" },
              { value: "full", label: "Full" },
            ]}
          />
          <label className="flex cursor-pointer items-start justify-between gap-4 rounded-[14px] bg-paper-2 p-3">
            <span>
              <span className="block text-sm font-semibold">Reading mode</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-ink-2">
                Dyslexia-friendly typeface (Atkinson Hyperlegible), wider spacing, no italics.
              </span>
            </span>
            <input
              type="checkbox"
              className="mt-1 size-5 accent-[var(--accent)]"
              checked={prefs.reading}
              onChange={(e) => update({ reading: e.target.checked })}
            />
          </label>
        </div>
      )}
    </div>
  );
}
