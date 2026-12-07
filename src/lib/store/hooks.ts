"use client";

import { useCallback } from "react";
import { useStored } from "./local";
import type { Path } from "../engine";
import type { Role } from "../types";

export type ProfileRole = Role | "guest";
export type AgeBand = "under-13" | "13-17" | "18-plus";

export interface Profile {
  role: ProfileRole | null;
  displayName?: string;
  ageBand?: AgeBand;
  onboarded: boolean;
}

export const defaultProfile: Profile = { role: null, onboarded: false };

export function useProfile() {
  return useStored<Profile>("profile", defaultProfile);
}

/* ------------------------------ Progress ------------------------------ */

export interface ScenarioProgress {
  path: Path;
  completed: boolean;
  endings: string[];
  savedPaths: { id: string; name: string; path: Path; ending: string; savedAt: string }[];
  startedAt: string;
  updatedAt: string;
}

export type ProgressMap = Record<string, ScenarioProgress>;

export function useProgress() {
  return useStored<ProgressMap>("progress", {});
}

export function useScenarioProgress(id: string) {
  const [all, setAll, hydrated] = useProgress();
  const progress = all[id];
  const update = useCallback(
    (fn: (p: ScenarioProgress | undefined) => ScenarioProgress) => setAll((prev) => ({ ...prev, [id]: fn(prev[id]) })),
    [id, setAll],
  );
  const reset = useCallback(
    () =>
      setAll((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      }),
    [id, setAll],
  );
  return { progress, update, reset, hydrated };
}

/* ------------------------------ Bookmarks ------------------------------ */

export function useSaved() {
  const [saved, setSaved, hydrated] = useStored<string[]>("saved", []);
  const toggle = useCallback(
    (key: string) => setSaved((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [key, ...prev])),
    [setSaved],
  );
  return { saved, toggle, isSaved: (key: string) => saved.includes(key), hydrated };
}

/* ------------------------------ Journal ------------------------------ */

export interface JournalEntry {
  id: string;
  date: string;
  scenarioId?: string;
  prompt: string;
  text: string;
}

export function useJournal() {
  return useStored<JournalEntry[]>("journal", []);
}

/* ------------------------------ Quizzes ------------------------------ */

export function useQuizResults() {
  return useStored<Record<string, { score: number; total: number; date: string }>>("quiz", {});
}

/* ------------------------------ Forecasts ------------------------------ */

export interface MyEstimate {
  date: string;
  value: number;
  note: string;
}
export function useMyForecasts() {
  return useStored<Record<string, MyEstimate[]>>("my-forecasts", {});
}

/* ------------------------------ Classrooms ------------------------------ */

export interface Assignment {
  id: string;
  scenarioId: string;
  title: string;
  due?: string;
  mode: "individual" | "group";
  groups?: { name: string; perspective: string }[];
  instructions?: string;
  createdAt: string;
}

export interface Classroom {
  id: string;
  name: string;
  code: string;
  level: "middle-school" | "high-school" | "university" | "adult";
  createdAt: string;
  /** Pseudonymous aliases only. No emails or real names are required. */
  students: { id: string; alias: string; joinedAt: string }[];
  assignments: Assignment[];
}

export function useClassrooms() {
  return useStored<Classroom[]>("classrooms", []);
}

export interface Membership {
  code: string;
  classroomName: string;
  alias: string;
  joinedAt: string;
}
export function useMemberships() {
  return useStored<Membership[]>("memberships", []);
}

/* ------------------------------ Research ------------------------------ */

export interface ResearchNote {
  id: string;
  title: string;
  body: string;
  tags: string[];
  scenarioId?: string;
  createdAt: string;
  updatedAt: string;
}
export interface Hypothesis {
  id: string;
  statement: string;
  status: "open" | "supported" | "challenged" | "inconclusive";
  evidence: string;
  createdAt: string;
}
export interface Annotation {
  id: string;
  scenarioId: string;
  nodeId: string;
  text: string;
  createdAt: string;
}

export function useResearchNotes() {
  return useStored<ResearchNote[]>("research-notes", []);
}
export function useHypotheses() {
  return useStored<Hypothesis[]>("hypotheses", []);
}
export function useAnnotations() {
  return useStored<Annotation[]>("annotations", []);
}

/* ------------------------------ Helpers ------------------------------ */

export function uid(prefix = "") {
  const rand = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID().slice(0, 8) : Math.random().toString(36).slice(2, 10);
  return `${prefix}${rand}`;
}

/** Human-friendly classroom code without ambiguous characters (no 0/O/1/I). */
export function classroomCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
}
