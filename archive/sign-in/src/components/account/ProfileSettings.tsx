"use client";

import { useId, useState, type FormEvent } from "react";
import { z } from "zod";
import { Info } from "lucide-react";
import { Button, cx } from "@/components/ui";
import { useProfile, type AgeBand, type ProfileRole } from "@/lib/store/hooks";

const roles: { value: ProfileRole; label: string; description: string }[] = [
  { value: "student", label: "Student", description: "Play scenarios, keep a private journal and join a class with a code." },
  { value: "educator", label: "Educator", description: "Create classrooms, assign scenarios and see class-level progress." },
  { value: "researcher", label: "Researcher", description: "Annotate scenarios, track hypotheses and keep research notes." },
  { value: "guest", label: "Guest", description: "Just exploring. Nothing is tailored to a role." },
];

const ageBands: { value: AgeBand | "unset"; label: string }[] = [
  { value: "under-13", label: "Under 13" },
  { value: "13-17", label: "13–17" },
  { value: "18-plus", label: "18+" },
  { value: "unset", label: "Prefer not to say" },
];

export const aliasSchema = z
  .string()
  .trim()
  .max(40, "Keep it to 40 characters or fewer.")
  .refine((v) => !v.includes("@"), "Please use a nickname rather than an email address.");

const optionClass =
  "relative flex cursor-pointer flex-col gap-1 rounded-2xl border border-line bg-paper p-4 transition-colors hover:border-line-strong has-checked:border-ink has-checked:bg-ink/[0.04] has-focus-visible:outline-[2.5px] has-focus-visible:outline-offset-2 has-focus-visible:outline-solid has-focus-visible:outline-[var(--focus)]";

export function ProfileSettings() {
  const [profile, setProfile, hydrated] = useProfile();

  if (!hydrated) {
    return (
      <div aria-busy="true" className="space-y-4">
        <div className="h-28 animate-pulse rounded-2xl bg-paper-2" />
        <div className="h-16 animate-pulse rounded-2xl bg-paper-2" />
        <span className="sr-only">Loading your settings…</span>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <fieldset>
        <legend className="font-display text-lg font-semibold tracking-tight">I&apos;m using the lab as a…</legend>
        <p className="mt-1 text-sm text-ink-2">Changes what the lab highlights for you. You can switch at any time.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {roles.map((r) => (
            <label key={r.value} className={optionClass}>
              <input
                type="radio"
                name="role"
                value={r.value}
                checked={profile.role === r.value}
                onChange={() => setProfile((p) => ({ ...p, role: r.value, onboarded: true }))}
                className="sr-only"
              />
              <span className="flex items-center justify-between gap-2 font-display font-semibold tracking-tight">
                {r.label}
                <span aria-hidden className={cx("size-3 rounded-full border-2", profile.role === r.value ? "border-ink bg-ink" : "border-line-strong")} />
              </span>
              <span className="text-sm leading-relaxed text-ink-2">{r.description}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-display text-lg font-semibold tracking-tight">Age band</legend>
        <p className="mt-1 text-sm text-ink-2">Used only to pick suitable content and safety defaults. We never ask for a birth date.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {ageBands.map((a) => {
            const checked = (profile.ageBand ?? "unset") === a.value;
            return (
              <label
                key={a.value}
                className="cursor-pointer rounded-full border border-line-strong px-4 py-2 font-display text-sm font-semibold tracking-tight transition-colors hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-[2.5px] has-focus-visible:outline-offset-2 has-focus-visible:outline-solid has-focus-visible:outline-[var(--focus)]"
              >
                <input
                  type="radio"
                  name="age-band"
                  value={a.value}
                  checked={checked}
                  onChange={() => setProfile((p) => ({ ...p, ageBand: a.value === "unset" ? undefined : a.value }))}
                  className="sr-only"
                />
                {a.label}
              </label>
            );
          })}
        </div>
        {profile.ageBand === "under-13" && (
          <p role="note" className="mt-4 flex gap-3 rounded-2xl bg-amber-soft p-4 text-sm leading-relaxed text-ink">
            <Info className="mt-0.5 size-4 shrink-0 text-amber-ink" aria-hidden />
            <span>
              If you&apos;re under 13, a teacher, parent or guardian should set up and manage any online account for you. You can keep using
              everything here in local mode — your work stays in this browser and nothing is sent anywhere.
            </span>
          </p>
        )}
      </fieldset>

      <AliasForm initial={profile.displayName ?? ""} onSave={(displayName) => setProfile((p) => ({ ...p, displayName }))} />
    </div>
  );
}

function AliasForm({ initial, onSave }: { initial: string; onSave: (value: string | undefined) => void }) {
  const id = useId();
  const [value, setValue] = useState(initial);
  const [message, setMessage] = useState<{ tone: "ok" | "error"; text: string } | null>(null);

  function submit(e: FormEvent) {
    e.preventDefault();
    const parsed = aliasSchema.safeParse(value);
    if (!parsed.success) {
      setMessage({ tone: "error", text: parsed.error.issues[0]?.message ?? "That name can't be used." });
      return;
    }
    onSave(parsed.data || undefined);
    setMessage({ tone: "ok", text: parsed.data ? "Saved." : "Display name cleared." });
  }

  const invalid = message?.tone === "error";
  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor={`${id}-alias`} className="font-display text-lg font-semibold tracking-tight">
        Display name or alias
      </label>
      <p id={`${id}-help`} className="mt-1 text-sm text-ink-2">
        Shown on classroom rosters you join. A nickname is perfect — no real name or email needed.
      </p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          id={`${id}-alias`}
          name="alias"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setMessage(null);
          }}
          maxLength={60}
          autoComplete="nickname"
          aria-invalid={invalid || undefined}
          aria-describedby={`${id}-help ${id}-msg`}
          placeholder="e.g. Curious Otter"
          className={cx(
            "h-11 w-full max-w-md rounded-full border bg-paper px-5 text-[0.95rem] text-ink placeholder:text-ink-3 focus-visible:outline-[2.5px] focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]",
            invalid ? "border-coral-ink" : "border-line-strong",
          )}
        />
        <Button type="submit" variant="secondary">
          Save name
        </Button>
      </div>
      <p id={`${id}-msg`} role="status" aria-live="polite" className={cx("mt-2 min-h-5 text-sm", invalid ? "text-coral-ink" : "text-green-ink")}>
        {message?.text}
      </p>
    </form>
  );
}
