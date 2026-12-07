"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { GraduationCap, Presentation, Microscope, ArrowRight, Check, X } from "lucide-react";
import { cx } from "@/components/ui";
import { useProfile, type ProfileRole } from "@/lib/store/hooks";
import type { Role } from "@/lib/types";

export const roles: { id: Role; title: string; line: string; features: string[]; icon: typeof GraduationCap; accent: string }[] = [
  {
    id: "student",
    title: "Student",
    line: "Explore AI, discover its risks, and learn how to make informed decisions.",
    features: ["Interactive scenarios", "Knowledge challenges", "Learning pathways", "Reflection journal & progress"],
    icon: GraduationCap,
    accent: "text-accent-ink bg-accent-soft",
  },
  {
    id: "educator",
    title: "Educator",
    line: "Bring AI literacy into the classroom through interactive simulations and discussions.",
    features: ["Classrooms & join codes", "Assignments & deadlines", "Ready-made lesson plans", "Group simulations"],
    icon: Presentation,
    accent: "text-coral-ink bg-coral-soft",
  },
  {
    id: "researcher",
    title: "Researcher",
    line: "Investigate AI risks, explore alternative futures, and analyse consequential AI decisions.",
    features: ["Research workspace", "Scenario comparison & export", "Evidence library", "PRISM-Bench"],
    icon: Microscope,
    accent: "text-green-ink bg-green-soft",
  },
];

export function RoleCards({ onDone, compact }: { onDone?: (role: ProfileRole) => void; compact?: boolean }) {
  const [profile, setProfile] = useProfile();
  const router = useRouter();
  const choose = (role: ProfileRole) => {
    setProfile({ ...profile, role, onboarded: true });
    if (onDone) onDone(role);
    else router.push(role === "guest" ? "/scenarios" : "/dashboard");
  };
  return (
    <div>
      <div className={cx("grid gap-4", compact ? "md:grid-cols-3" : "md:grid-cols-3 md:gap-5")}>
        {roles.map((r) => {
          const selected = profile.role === r.id;
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => choose(r.id)}
              aria-pressed={selected}
              className={cx(
                "brackets group relative flex flex-col rounded-2xl border bg-elev text-left transition-colors hover:border-ink",
                compact ? "p-5" : "p-6",
                selected ? "border-ink" : "border-line",
              )}
            >
              <span className={cx("grid size-10 place-items-center rounded-xl", r.accent)}>
                <r.icon className="size-5" aria-hidden />
              </span>
              <span className="mt-4 font-display text-xl font-medium tracking-tight">{r.title}</span>
              <span className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-2">{r.line}</span>
              {!compact && (
                <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm">
                  {r.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-ink-2">
                      <Check className="size-4 text-green-ink" aria-hidden /> {f}
                    </li>
                  ))}
                </ul>
              )}
              <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-accent-ink">
                {selected ? "Current role" : `Continue as ${r.title.toLowerCase()}`}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-6 flex flex-col items-center gap-1 text-center">
        <button type="button" onClick={() => choose("guest")} className="font-medium underline decoration-line-strong underline-offset-4 hover:decoration-ink">
          Just explore as a guest
        </button>
        <p className="text-sm text-ink-3">No account needed. You can change your role at any time.</p>
      </div>
    </div>
  );
}

/** First-visit dialog asking how the visitor intends to use the platform. */
export function RoleGate() {
  const [profile, setProfile, hydrated] = useProfile();
  const ref = useRef<HTMLDivElement>(null);
  const show = hydrated && !profile.onboarded;

  const dismiss = () => setProfile({ ...profile, role: profile.role ?? "guest", onboarded: true });

  useEffect(() => {
    if (!show) return;
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProfile({ ...profile, role: profile.role ?? "guest", onboarded: true });
      if (e.key === "Tab" && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>("button, a[href]");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [show, profile, setProfile]);

  if (!show) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/35 p-3 backdrop-blur-sm sm:items-center sm:p-6">
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="rolegate-title" className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-line bg-paper p-6 shadow-2xl sm:p-8">
        <button type="button" data-autofocus onClick={dismiss} aria-label="Close and explore as a guest" className="absolute right-4 top-4 grid size-9 place-items-center rounded-lg text-ink-3 hover:bg-paper-2 hover:text-ink">
          <X className="size-5" aria-hidden />
        </button>
        <p className="font-mono text-xs text-accent-ink"><span className="text-ink-3">{"// "}</span>welcome to the lab</p>
        <h2 id="rolegate-title" className="mt-2 max-w-2xl pr-10 font-display text-3xl tracking-[-0.03em]">
          Who are you exploring as?
        </h2>
        <p className="mt-2 max-w-2xl text-ink-2">This only changes what we suggest first. Everything stays open to everyone, and nothing leaves your browser.</p>
        <div className="mt-6">
          <RoleCards compact onDone={() => undefined} />
        </div>
      </div>
    </div>
  );
}
