"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseConfig } from "./config";

let browserClient: SupabaseClient | null | undefined;

/**
 * Browser Supabase client, or null when Supabase is not configured (local
 * mode) or when called during server rendering. Memoised per page load.
 */
export function getSupabaseBrowserClient(): SupabaseClient | null {
  if (typeof window === "undefined") return null;
  if (browserClient !== undefined) return browserClient;
  const config = getSupabaseConfig();
  if (!config) {
    browserClient = null;
    return null;
  }
  try {
    browserClient = createBrowserClient(config.url, config.anonKey);
  } catch {
    browserClient = null;
  }
  return browserClient;
}
