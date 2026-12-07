"use client";

/**
 * Optional cloud sync for the local-first store.
 *
 * When Supabase is configured AND a user is signed in, this mirrors four
 * localStorage keys to the database:
 *
 *   profile  -> public.profiles          (role, display alias, age band)
 *   progress -> public.scenario_progress (one row per scenario)
 *   saved    -> public.saved_scenarios   (one row per bookmark key)
 *   journal  -> public.journal_entries   (one row per entry, private)
 *
 * Design (deliberately small):
 *  - localStorage stays the source the UI reads. We only use readKey/writeKey.
 *  - A sidecar key "sync-meta" stores, per key, the value as of the last
 *    successful sync ("base"). Comparing base / local / remote gives a
 *    three-way merge, so additions AND deletions propagate correctly.
 *  - Conflicts (same record changed on both sides) are last-write-wins:
 *    progress uses each entry's updatedAt; profile and journal use the time
 *    the local change was detected vs the row's updated_at.
 *  - Local changes are detected by polling (every 5 s, on focus/visibility,
 *    and on cross-tab "storage" events). Simple and robust; no changes to
 *    local.ts/hooks.ts are needed.
 *  - Pull happens on sign-in, on every page load with a session, and when
 *    the tab becomes visible again (at most once a minute).
 *  - clearAll() wipes "sync-meta" too, so clearing this browser never
 *    deletes anything in the cloud; the next pull would restore it. The
 *    account page therefore signs the user out before clearing.
 *  - If this browser last synced a DIFFERENT account, sync pauses
 *    ("blocked") instead of merging one person's data into another's —
 *    important on shared classroom computers.
 */

import { useSyncExternalStore } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { readKey, writeKey } from "./local";
import { defaultProfile, type AgeBand, type JournalEntry, type Profile, type ProfileRole, type ProgressMap, type ScenarioProgress } from "./hooks";

/* ------------------------------ Status store ------------------------------ */

export type SyncState = "off" | "signed-out" | "syncing" | "idle" | "error" | "blocked";
export interface SyncStatus {
  state: SyncState;
  lastSyncedAt?: string;
  message?: string;
}

const OFF: SyncStatus = { state: "off" };
let status: SyncStatus = OFF;
const statusListeners = new Set<() => void>();

function setStatus(next: SyncStatus) {
  status = next;
  statusListeners.forEach((l) => l());
}
export function getSyncStatus(): SyncStatus {
  return status;
}
function subscribeStatus(cb: () => void) {
  statusListeners.add(cb);
  return () => {
    statusListeners.delete(cb);
  };
}
/** React hook for showing sync state (e.g. on the account page). */
export function useSyncStatus(): SyncStatus {
  return useSyncExternalStore(subscribeStatus, getSyncStatus, () => OFF);
}

/* ------------------------------ Types ------------------------------ */

type SyncedKey = "profile" | "progress" | "saved" | "journal";
const SYNCED_KEYS: SyncedKey[] = ["profile", "progress", "saved", "journal"];
const META_KEY = "sync-meta";
const LOCAL_PREFIX = "arl:";

/** The synced subset of Profile (onboarded stays device-local). */
interface SyncProfile {
  role: ProfileRole | null;
  displayName?: string;
  ageBand?: AgeBand;
}

interface SyncMeta {
  userId: string;
  /** Local-format value of each key as of the last successful sync. */
  base: { profile?: SyncProfile; progress?: ProgressMap; saved?: string[]; journal?: JournalEntry[] };
  /** When a local change to each key was last detected (ISO). */
  modifiedAt: Partial<Record<SyncedKey, string>>;
  /** Server role is admin: never push or overwrite role from this device. */
  roleLocked?: boolean;
}

interface ProfileRow {
  display_alias: string | null;
  role: ProfileRole | "admin";
  age_band: AgeBand | null;
  updated_at: string;
}
interface ProgressRow {
  scenario_id: string;
  path: ScenarioProgress["path"];
  completed: boolean;
  endings: string[];
  saved_paths: ScenarioProgress["savedPaths"];
  started_at: string;
  updated_at: string;
}
interface SavedRow {
  item_key: string;
  created_at: string;
}
interface JournalRow {
  client_id: string;
  scenario_id: string | null;
  prompt: string;
  body: string;
  entry_date: string;
  updated_at: string;
}

/* ------------------------------ Utilities ------------------------------ */

/** JSON with sorted object keys, so equal values always compare equal. */
function stable(value: unknown): string {
  return JSON.stringify(value, (_k, v: unknown) => {
    if (v && typeof v === "object" && !Array.isArray(v)) {
      const obj = v as Record<string, unknown>;
      return Object.keys(obj)
        .sort()
        .reduce<Record<string, unknown>>((acc, k) => {
          acc[k] = obj[k];
          return acc;
        }, {});
    }
    return v;
  });
}
const same = (a: unknown, b: unknown) => stable(a) === stable(b);

function iso(value: string | null | undefined, fallback = new Date().toISOString()): string {
  if (!value) return fallback;
  const t = Date.parse(value);
  return Number.isNaN(t) ? fallback : new Date(t).toISOString();
}
const time = (value: string | null | undefined) => (value ? Date.parse(value) || 0 : 0);

const ROLES: readonly ProfileRole[] = ["student", "educator", "researcher", "guest"];
const AGE_BANDS: readonly AgeBand[] = ["under-13", "13-17", "18-plus"];

function readMeta(): SyncMeta | null {
  const m = readKey<SyncMeta | null>(META_KEY, null);
  return m && typeof m.userId === "string" ? m : null;
}

/* ------------------------------ Three-way merge ------------------------------ */

interface MergeResult<T> {
  result: Map<string, T>;
  upsert: string[];
  removeRemote: string[];
}

/**
 * base: values at last sync (undefined = never synced on this device).
 * Rules: an edit beats a delete; additions on either side are kept;
 * a delete on one side wins when the other side is unchanged since base;
 * concurrent edits are resolved by `pick` (last-write-wins).
 */
function merge3<T>(
  base: Map<string, T> | undefined,
  local: Map<string, T>,
  remote: Map<string, T>,
  pick: (id: string, l: T, r: T) => T,
): MergeResult<T> {
  const result = new Map<string, T>();
  const upsert: string[] = [];
  const removeRemote: string[] = [];
  const ids = new Set<string>([...local.keys(), ...remote.keys()]);
  for (const id of ids) {
    const l = local.get(id);
    const r = remote.get(id);
    const b = base?.get(id);
    if (l !== undefined && r !== undefined) {
      const v = same(l, r) ? l : base && b !== undefined && same(l, b) ? r : base && b !== undefined && same(r, b) ? l : pick(id, l, r);
      result.set(id, v);
      if (!same(v, r)) upsert.push(id);
    } else if (l !== undefined) {
      const deletedRemotely = b !== undefined;
      if (!deletedRemotely || !same(l, b)) {
        result.set(id, l);
        upsert.push(id);
      }
    } else if (r !== undefined) {
      const deletedLocally = b !== undefined;
      if (!deletedLocally || !same(r, b)) result.set(id, r);
      else removeRemote.push(id);
    }
  }
  return { result, upsert, removeRemote };
}

/* ------------------------------ Engine ------------------------------ */

interface RemoteState {
  profile: ProfileRow | null;
  progress: ProgressRow[];
  saved: SavedRow[];
  journal: JournalRow[];
}

const POLL_MS = 5_000;
const PULL_THROTTLE_MS = 60_000;

class SyncEngine {
  private busy = false;
  private dirty = false;
  private stopped = false;
  private lastPullAt = 0;
  private failures = 0;
  private retryAt = 0;
  private timer: ReturnType<typeof setInterval> | undefined;
  private cleanups: (() => void)[] = [];

  constructor(
    private readonly sb: SupabaseClient,
    private readonly userId: string,
  ) {}

  start() {
    const meta = readMeta();
    if (meta && meta.userId !== this.userId) {
      setStatus({
        state: "blocked",
        message: "This browser holds data from a different account. Export or delete the local data before syncing this account.",
      });
      return;
    }
    void this.run(true);
    this.timer = setInterval(() => void this.run(false), POLL_MS);
    const onVisible = () => {
      if (document.visibilityState === "visible") void this.run(Date.now() - this.lastPullAt > PULL_THROTTLE_MS);
      else void this.run(false); // flush pending changes before the tab sleeps
    };
    const onOnline = () => void this.run(true);
    const onStorage = (e: StorageEvent) => {
      // Another tab changed a synced key: refresh local.ts's in-memory cache
      // (writeKey with the identical value does not re-fire in other tabs).
      if (!e.key?.startsWith(LOCAL_PREFIX)) return;
      const key = e.key.slice(LOCAL_PREFIX.length);
      if (!SYNCED_KEYS.includes(key as SyncedKey) || e.newValue === null) return;
      try {
        writeKey(key, JSON.parse(e.newValue) as unknown);
      } catch {
        /* ignore malformed values */
      }
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onVisible);
    window.addEventListener("online", onOnline);
    window.addEventListener("storage", onStorage);
    this.cleanups.push(
      () => document.removeEventListener("visibilitychange", onVisible),
      () => window.removeEventListener("focus", onVisible),
      () => window.removeEventListener("online", onOnline),
      () => window.removeEventListener("storage", onStorage),
    );
  }

  stop() {
    this.stopped = true;
    if (this.timer) clearInterval(this.timer);
    this.cleanups.forEach((c) => c());
    this.cleanups = [];
  }

  private async run(pull: boolean) {
    if (this.stopped) return;
    if (this.busy) {
      this.dirty ||= pull;
      return;
    }
    if (Date.now() < this.retryAt) return;
    const existing = readMeta();
    const meta: SyncMeta = existing ?? { userId: this.userId, base: {}, modifiedAt: {} };
    if (meta.userId !== this.userId) return;
    // Never push before one successful pull in this session, and re-pull when
    // meta is missing (first link, or local data was cleared): pushing
    // against an unknown remote could overwrite newer cloud data.
    if (!existing || this.lastPullAt === 0) pull = true;
    const now = new Date().toISOString();
    const changed = SYNCED_KEYS.filter((k) => !same(this.localValue(k), meta.base[k]));
    for (const k of changed) meta.modifiedAt[k] = now;
    if (!pull && changed.length === 0) return;

    this.busy = true;
    if (pull || status.state !== "idle") setStatus({ ...status, state: "syncing" });
    try {
      const remote = pull ? await this.fetchRemote() : null;
      if (remote?.profile?.role === "admin") meta.roleLocked = true;
      for (const key of pull ? SYNCED_KEYS : changed) {
        await this.syncKey(key, meta, remote);
        if (this.stopped) return;
      }
      if (pull) this.lastPullAt = Date.now();
      writeKey<SyncMeta>(META_KEY, meta);
      this.failures = 0;
      this.retryAt = 0;
      setStatus({ state: "idle", lastSyncedAt: new Date().toISOString() });
    } catch (err) {
      this.failures += 1;
      this.retryAt = Date.now() + Math.min(5 * 60_000, 2 ** this.failures * 1_000);
      setStatus({ ...status, state: "error", message: err instanceof Error ? err.message : "Sync failed" });
    } finally {
      this.busy = false;
      if (this.dirty && !this.stopped) {
        this.dirty = false;
        void this.run(true);
      }
    }
  }

  /* ---------- local accessors ---------- */

  private localValue(key: SyncedKey): unknown {
    switch (key) {
      case "profile":
        return toSyncProfile(readKey<Profile>("profile", defaultProfile));
      case "progress":
        return readKey<ProgressMap>("progress", {});
      case "saved":
        return readKey<string[]>("saved", []);
      case "journal":
        return readKey<JournalEntry[]>("journal", []);
    }
  }

  private async fetchRemote(): Promise<RemoteState> {
    const uid = this.userId;
    const [profile, progress, saved, journal] = await Promise.all([
      this.sb.from("profiles").select("display_alias, role, age_band, updated_at").eq("id", uid).maybeSingle<ProfileRow>(),
      this.sb.from("scenario_progress").select("scenario_id, path, completed, endings, saved_paths, started_at, updated_at").eq("user_id", uid).overrideTypes<ProgressRow[], { merge: false }>(),
      this.sb.from("saved_scenarios").select("item_key, created_at").eq("user_id", uid).order("created_at", { ascending: false }).overrideTypes<SavedRow[], { merge: false }>(),
      this.sb.from("journal_entries").select("client_id, scenario_id, prompt, body, entry_date, updated_at").eq("user_id", uid).order("entry_date", { ascending: false }).overrideTypes<JournalRow[], { merge: false }>(),
    ]);
    const error = profile.error ?? progress.error ?? saved.error ?? journal.error;
    if (error) throw new Error(error.message);
    return { profile: profile.data, progress: progress.data ?? [], saved: saved.data ?? [], journal: journal.data ?? [] };
  }

  /**
   * Merge one key. With `remote` null (local change, no pull) the remote is
   * assumed to equal base, so the merge reduces to "push local changes".
   */
  private async syncKey(key: SyncedKey, meta: SyncMeta, remote: RemoteState | null) {
    switch (key) {
      case "profile":
        return this.syncProfile(meta, remote);
      case "progress":
        return this.syncProgress(meta, remote);
      case "saved":
        return this.syncSaved(meta, remote);
      case "journal":
        return this.syncJournal(meta, remote);
    }
  }

  private async syncProfile(meta: SyncMeta, remote: RemoteState | null) {
    const full = readKey<Profile>("profile", defaultProfile);
    const local = toSyncProfile(full);
    const base = meta.base.profile;
    let merged: SyncProfile = local;
    let push = false;

    if (remote) {
      const row = remote.profile;
      if (!row) {
        push = true;
      } else {
        const r = fromProfileRow(row, local.role);
        if (same(local, r)) merged = local;
        else if (!base) {
          // First link on this device: keep this device's choices, fill gaps from the cloud.
          merged = { role: local.role ?? r.role, displayName: local.displayName ?? r.displayName, ageBand: local.ageBand ?? r.ageBand };
        } else if (same(local, base)) merged = r;
        else if (same(r, base)) merged = local;
        else merged = time(row.updated_at) > time(meta.modifiedAt.profile) ? r : local;
        if (meta.roleLocked) merged = { ...merged, role: local.role };
        push = !same(merged, r);
      }
    } else {
      push = !same(local, base);
    }

    if (push) {
      const payload: Record<string, unknown> = {
        id: this.userId,
        display_alias: merged.displayName?.trim().slice(0, 40) || null,
        age_band: merged.ageBand ?? null,
        updated_at: meta.modifiedAt.profile ?? new Date().toISOString(),
      };
      if (merged.role && !meta.roleLocked) payload.role = merged.role;
      const { error } = await this.sb.from("profiles").upsert(payload, { onConflict: "id" });
      if (error) throw new Error(error.message);
    }
    if (!same(merged, local)) {
      writeKey<Profile>("profile", {
        ...full,
        role: merged.role,
        displayName: merged.displayName,
        ageBand: merged.ageBand,
        onboarded: full.onboarded || merged.role !== null,
      });
    }
    meta.base.profile = merged;
  }

  private async syncProgress(meta: SyncMeta, remote: RemoteState | null) {
    const local = new Map(Object.entries(readKey<ProgressMap>("progress", {})));
    const base = meta.base.progress ? new Map(Object.entries(meta.base.progress)) : undefined;
    const remoteMap = remote ? new Map(remote.progress.map((row) => [row.scenario_id, fromProgressRow(row)])) : new Map(base ?? []);
    const { result, upsert, removeRemote } = merge3(remote ? base : (base ?? new Map()), local, remoteMap, (_id, l, r) =>
      time(r.updatedAt) > time(l.updatedAt) ? r : l,
    );

    if (upsert.length) {
      const rows = upsert.map((id) => toProgressRow(this.userId, id, result.get(id)!));
      const { error } = await this.sb.from("scenario_progress").upsert(rows, { onConflict: "user_id,scenario_id" });
      if (error) throw new Error(error.message);
    }
    if (removeRemote.length) {
      const { error } = await this.sb.from("scenario_progress").delete().eq("user_id", this.userId).in("scenario_id", removeRemote);
      if (error) throw new Error(error.message);
    }
    const merged: ProgressMap = Object.fromEntries(result);
    if (!same(merged, Object.fromEntries(local))) writeKey<ProgressMap>("progress", merged);
    meta.base.progress = merged;
  }

  private async syncSaved(meta: SyncMeta, remote: RemoteState | null) {
    const localList = readKey<string[]>("saved", []);
    const asMap = (keys: string[]) => new Map(keys.map((k) => [k, true as const]));
    const base = meta.base.saved ? asMap(meta.base.saved) : undefined;
    const remoteMap = remote ? asMap(remote.saved.map((r) => r.item_key)) : new Map(base ?? []);
    const { result, upsert, removeRemote } = merge3(remote ? base : (base ?? new Map()), asMap(localList), remoteMap, (_id, l) => l);

    if (upsert.length) {
      const rows = upsert.map((item_key) => ({ user_id: this.userId, item_key }));
      const { error } = await this.sb.from("saved_scenarios").upsert(rows, { onConflict: "user_id,item_key", ignoreDuplicates: true });
      if (error) throw new Error(error.message);
    }
    if (removeRemote.length) {
      const { error } = await this.sb.from("saved_scenarios").delete().eq("user_id", this.userId).in("item_key", removeRemote);
      if (error) throw new Error(error.message);
    }
    // Keep this device's order; append bookmarks that arrived from elsewhere.
    const merged = [...localList.filter((k) => result.has(k)), ...[...result.keys()].filter((k) => !localList.includes(k))];
    if (!same(merged, localList)) writeKey<string[]>("saved", merged);
    meta.base.saved = merged;
  }

  private async syncJournal(meta: SyncMeta, remote: RemoteState | null) {
    const localList = readKey<JournalEntry[]>("journal", []);
    const local = new Map(localList.map((e) => [e.id, e]));
    const base = meta.base.journal ? new Map(meta.base.journal.map((e) => [e.id, e])) : undefined;
    const remoteUpdated = new Map(remote?.journal.map((r) => [r.client_id, r.updated_at]) ?? []);
    const remoteMap = remote ? new Map(remote.journal.map((r) => [r.client_id, fromJournalRow(r)])) : new Map(base ?? []);
    const localChangedAt = time(meta.modifiedAt.journal);
    const { result, upsert, removeRemote } = merge3(remote ? base : (base ?? new Map()), local, remoteMap, (id, l, r) =>
      base && time(remoteUpdated.get(id)) > localChangedAt ? r : l,
    );

    if (upsert.length) {
      const updatedAt = meta.modifiedAt.journal ?? new Date().toISOString();
      const rows = upsert.map((id) => toJournalRow(this.userId, result.get(id)!, updatedAt));
      const { error } = await this.sb.from("journal_entries").upsert(rows, { onConflict: "user_id,client_id" });
      if (error) throw new Error(error.message);
    }
    if (removeRemote.length) {
      const { error } = await this.sb.from("journal_entries").delete().eq("user_id", this.userId).in("client_id", removeRemote);
      if (error) throw new Error(error.message);
    }
    const merged = [...result.values()].sort((a, b) => time(b.date) - time(a.date));
    if (!same(merged, localList)) writeKey<JournalEntry[]>("journal", merged);
    meta.base.journal = merged;
  }
}

/* ------------------------------ Mapping ------------------------------ */

function toSyncProfile(p: Profile): SyncProfile {
  const out: SyncProfile = { role: p.role && ROLES.includes(p.role) ? p.role : null };
  const name = p.displayName?.trim();
  if (name) out.displayName = name.slice(0, 40);
  if (p.ageBand && AGE_BANDS.includes(p.ageBand)) out.ageBand = p.ageBand;
  return out;
}

function fromProfileRow(row: ProfileRow, localRole: ProfileRole | null): SyncProfile {
  const out: SyncProfile = { role: row.role === "admin" ? localRole : row.role };
  if (row.display_alias) out.displayName = row.display_alias;
  if (row.age_band) out.ageBand = row.age_band;
  return out;
}

function fromProgressRow(row: ProgressRow): ScenarioProgress {
  return {
    path: Array.isArray(row.path) ? row.path : [],
    completed: !!row.completed,
    endings: row.endings ?? [],
    savedPaths: Array.isArray(row.saved_paths) ? row.saved_paths : [],
    startedAt: iso(row.started_at),
    updatedAt: iso(row.updated_at),
  };
}

function toProgressRow(userId: string, scenarioId: string, p: ScenarioProgress) {
  return {
    user_id: userId,
    scenario_id: scenarioId,
    path: p.path ?? [],
    completed: !!p.completed,
    endings: p.endings ?? [],
    saved_paths: p.savedPaths ?? [],
    started_at: iso(p.startedAt),
    updated_at: iso(p.updatedAt),
  };
}

function fromJournalRow(row: JournalRow): JournalEntry {
  const entry: JournalEntry = { id: row.client_id, date: iso(row.entry_date), prompt: row.prompt, text: row.body };
  if (row.scenario_id) entry.scenarioId = row.scenario_id;
  return entry;
}

function toJournalRow(userId: string, e: JournalEntry, updatedAt: string) {
  return {
    user_id: userId,
    client_id: e.id.slice(0, 64),
    scenario_id: e.scenarioId ?? null,
    prompt: e.prompt ?? "",
    body: e.text ?? "",
    entry_date: iso(e.date),
    updated_at: updatedAt,
  };
}

/* ------------------------------ Public API ------------------------------ */

/**
 * Start syncing for a signed-in user. Returns a stop function.
 * Called by <SyncProvider/>; exported for tests and advanced use.
 */
export function startSync(supabase: SupabaseClient, userId: string): () => void {
  const engine = new SyncEngine(supabase, userId);
  engine.start();
  return () => engine.stop();
}

/** Mark sync as off/signed-out (used by SyncProvider when there is no session). */
export function setSyncSignedOut(configured: boolean) {
  setStatus(configured ? { state: "signed-out" } : OFF);
}

/**
 * Delete this user's synced rows from the cloud (progress, bookmarks,
 * journal, draft submissions) and clear alias/age band. RLS guarantees a
 * user can only ever delete their own rows. The auth account itself can
 * only be removed by a project administrator.
 */
export async function deleteMyCloudData(supabase: SupabaseClient, userId: string): Promise<void> {
  const results = await Promise.all([
    supabase.from("scenario_progress").delete().eq("user_id", userId),
    supabase.from("saved_scenarios").delete().eq("user_id", userId),
    supabase.from("journal_entries").delete().eq("user_id", userId),
    supabase.from("assignment_submissions").delete().eq("student_id", userId).eq("status", "in_progress"),
    supabase.from("profiles").update({ display_alias: null, age_band: null }).eq("id", userId),
  ]);
  const error = results.find((r) => r.error)?.error;
  if (error) throw new Error(error.message);
}
