"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { z } from "zod";
import { Cloud, HardDrive, Info, LogOut, Mail } from "lucide-react";
import { Button, cx } from "@/components/ui";
import { useProfile } from "@/lib/store/hooks";
import { useSyncStatus, type SyncStatus } from "@/lib/store/sync";
import type { AuthSessionState } from "./useAuthSession";

const emailSchema = z.email("Enter a valid email address.").max(254);
const COOLDOWN_S = 60;

/** Card explaining where data lives, plus sign-in when Supabase is configured. */
export function CloudSync({ auth }: { auth: AuthSessionState }) {
  if (!auth.configured) return <LocalModeNotice />;
  if (auth.loading) {
    return (
      <div aria-busy="true" className="h-40 animate-pulse rounded-2xl bg-paper-2">
        <span className="sr-only">Checking sign-in status…</span>
      </div>
    );
  }
  return auth.user ? <SignedIn auth={auth} /> : <SignIn auth={auth} />;
}

function LocalModeNotice() {
  return (
    <div className="space-y-4">
      <p className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
        <HardDrive className="size-5 text-accent-ink" aria-hidden /> Local mode
      </p>
      <p className="leading-relaxed text-ink-2">
        The lab is running without accounts. Everything you do — progress, bookmarks, your journal, classrooms — is saved{" "}
        <strong className="font-semibold text-ink">only in this browser</strong>. Nothing is sent to a server, and no email or password is needed.
      </p>
      <ul className="space-y-2 text-sm leading-relaxed text-ink-2">
        <li className="flex gap-2">
          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-coral" />
          Clearing your browser data, or using a different device or browser, starts you fresh.
        </li>
        <li className="flex gap-2">
          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-coral" />
          Use <em>Export my data</em> below to keep a copy you control.
        </li>
        <li className="flex gap-2">
          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-coral" />
          Optional cloud sync can be switched on by whoever runs this site (see docs/DATABASE.md).
        </li>
      </ul>
    </div>
  );
}

function SignIn({ auth }: { auth: AuthSessionState }) {
  const id = useId();
  const [profile] = useProfile();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<{ kind: "idle" | "sending" | "sent" | "error"; text?: string }>({ kind: "idle" });
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  if (profile.ageBand === "under-13") {
    return (
      <div className="space-y-3">
        <p className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
          <Cloud className="size-5 text-accent-ink" aria-hidden /> Cloud sync
        </p>
        <p role="note" className="flex gap-3 rounded-2xl bg-amber-soft p-4 text-sm leading-relaxed">
          <Info className="mt-0.5 size-4 shrink-0 text-amber-ink" aria-hidden />
          <span>
            Online accounts for under-13s should be created and managed by a teacher, parent or guardian, so email sign-in isn&apos;t offered
            here. You can keep using the whole lab in local mode.
          </span>
        </p>
      </div>
    );
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const parsed = emailSchema.safeParse(email.trim());
    if (!parsed.success) {
      setState({ kind: "error", text: parsed.error.issues[0]?.message ?? "Enter a valid email address." });
      return;
    }
    if (!auth.supabase || cooldown > 0) return;
    setState({ kind: "sending" });
    const { error } = await auth.supabase.auth.signInWithOtp({
      email: parsed.data,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=/account`, shouldCreateUser: true },
    });
    if (error) {
      setState({ kind: "error", text: error.status === 429 ? "Too many requests. Please wait a minute and try again." : "We couldn't send the link. Please try again." });
      return;
    }
    setState({ kind: "sent", text: `Check your inbox at ${parsed.data} for a sign-in link.` });
    setCooldown(COOLDOWN_S);
  }

  const invalid = state.kind === "error";
  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <p className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
        <Cloud className="size-5 text-accent-ink" aria-hidden /> Sync across devices (optional)
      </p>
      <p className="leading-relaxed text-ink-2">
        Signing in keeps your progress, bookmarks, journal and settings in step across devices. Without signing in, everything still works and stays
        in this browser.
      </p>
      <div>
        <label htmlFor={`${id}-email`} className="text-sm font-semibold">
          Email address
        </label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <input
            id={`${id}-email`}
            type="email"
            name="email"
            inputMode="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (state.kind === "error") setState({ kind: "idle" });
            }}
            aria-invalid={invalid || undefined}
            aria-describedby={`${id}-privacy ${id}-msg`}
            className={cx(
              "h-11 w-full max-w-md rounded-full border bg-paper px-5 text-[0.95rem] text-ink placeholder:text-ink-3 focus-visible:outline-[2.5px] focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]",
              invalid ? "border-coral-ink" : "border-line-strong",
            )}
            placeholder="you@example.org"
          />
          <Button type="submit" disabled={state.kind === "sending" || cooldown > 0}>
            <Mail className="size-4" aria-hidden />
            {state.kind === "sending" ? "Sending…" : cooldown > 0 ? `Resend in ${cooldown}s` : "Email me a sign-in link"}
          </Button>
        </div>
        <p id={`${id}-privacy`} className="mt-2 text-sm text-ink-3">
          Your email is used only to sign you in. It stays with the sign-in service and is never copied into the lab&apos;s own tables.
        </p>
        <p id={`${id}-msg`} role="status" aria-live="polite" className={cx("mt-2 min-h-5 text-sm", invalid ? "text-coral-ink" : "text-green-ink")}>
          {state.text}
        </p>
      </div>
    </form>
  );
}

function SignedIn({ auth }: { auth: AuthSessionState }) {
  const sync = useSyncStatus();
  const [signingOut, setSigningOut] = useState(false);
  return (
    <div className="space-y-4">
      <p className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
        <Cloud className="size-5 text-green-ink" aria-hidden /> Cloud sync is on
      </p>
      <p className="leading-relaxed text-ink-2">
        Signed in{auth.user?.email ? <> as <strong className="font-semibold text-ink">{auth.user.email}</strong></> : null}. Your progress,
        bookmarks, journal and settings are kept in step across your devices. Your journal stays private to you — teachers and researchers can
        never read it.
      </p>
      <SyncLine status={sync} />
      <Button
        variant="secondary"
        disabled={signingOut}
        onClick={async () => {
          if (!auth.supabase) return;
          setSigningOut(true);
          await auth.supabase.auth.signOut();
          setSigningOut(false);
        }}
      >
        <LogOut className="size-4" aria-hidden />
        {signingOut ? "Signing out…" : "Sign out"}
      </Button>
      <p className="text-sm text-ink-3">Signing out keeps a copy of your data in this browser.</p>
    </div>
  );
}

function SyncLine({ status }: { status: SyncStatus }) {
  const text: Record<SyncStatus["state"], string> = {
    off: "Sync is starting…",
    "signed-out": "Not signed in.",
    syncing: "Syncing…",
    idle: status.lastSyncedAt ? `Up to date · last synced ${new Date(status.lastSyncedAt).toLocaleTimeString()}` : "Up to date.",
    error: `Sync paused: ${status.message ?? "network error"}. We'll retry automatically.`,
    blocked: status.message ?? "Sync is paused.",
  };
  const tone = status.state === "error" || status.state === "blocked" ? "bg-amber-soft text-ink" : "bg-paper-2 text-ink-2";
  return (
    <p role="status" aria-live="polite" className={cx("rounded-2xl px-4 py-3 text-sm", tone)}>
      {text[status.state]}
    </p>
  );
}
