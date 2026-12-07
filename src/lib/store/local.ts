"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Tiny reactive store backed by localStorage. This is the default persistence
 * layer so the app works with no accounts and no API keys. When Supabase is
 * configured, src/lib/store/sync.ts mirrors these keys to the database.
 */

const PREFIX = "arl:";
const listeners = new Map<string, Set<() => void>>();
const cache = new Map<string, unknown>();

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  if (cache.has(key)) return cache.get(key) as T;
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    const value = raw ? (JSON.parse(raw) as T) : fallback;
    cache.set(key, value);
    return value;
  } catch {
    cache.set(key, fallback);
    return fallback;
  }
}

export function writeKey<T>(key: string, value: T) {
  cache.set(key, value);
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    /* storage full or disabled — keep in memory */
  }
  listeners.get(key)?.forEach((l) => l());
}

export function readKey<T>(key: string, fallback: T): T {
  return read(key, fallback);
}

export function removeKey(key: string) {
  cache.delete(key);
  try {
    window.localStorage.removeItem(PREFIX + key);
  } catch {}
  listeners.get(key)?.forEach((l) => l());
}

function subscribe(key: string, cb: () => void) {
  if (!listeners.has(key)) listeners.set(key, new Set());
  listeners.get(key)!.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === PREFIX + key) {
      cache.delete(key);
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.get(key)?.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

/**
 * React hook. Server render and first client render use `fallback` so
 * hydration matches; stored values appear right after hydration.
 */
export function useStored<T>(key: string, fallback: T): [T, (v: T | ((prev: T) => T)) => void, boolean] {
  const value = useSyncExternalStore(
    (cb) => subscribe(key, cb),
    () => read(key, fallback),
    () => fallback,
  );
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const set = useCallback(
    (v: T | ((prev: T) => T)) => {
      const prev = read(key, fallback);
      const next = typeof v === "function" ? (v as (p: T) => T)(prev) : v;
      writeKey(key, next);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  );
  return [value, set, hydrated];
}

export function exportAll(): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (let i = 0; i < window.localStorage.length; i++) {
    const k = window.localStorage.key(i);
    if (k?.startsWith(PREFIX)) {
      try {
        out[k.slice(PREFIX.length)] = JSON.parse(window.localStorage.getItem(k)!);
      } catch {}
    }
  }
  return out;
}

export function clearAll() {
  const keys: string[] = [];
  for (let i = 0; i < window.localStorage.length; i++) {
    const k = window.localStorage.key(i);
    if (k?.startsWith(PREFIX)) keys.push(k);
  }
  keys.forEach((k) => window.localStorage.removeItem(k));
  cache.clear();
  listeners.forEach((set) => set.forEach((l) => l()));
}
