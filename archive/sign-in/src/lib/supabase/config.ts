/**
 * Supabase is an OPTIONAL enhancement. The lab is fully functional without
 * it (local-first, data in localStorage). These helpers never throw: when
 * the environment variables are missing or malformed they return null/false
 * and callers fall back to local mode.
 *
 * NEXT_PUBLIC_ variables are inlined at build time, so each one must be
 * referenced literally (no dynamic process.env[name] lookups).
 */

export interface SupabaseConfig {
  url: string;
  anonKey: string;
}

function validUrl(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const u = new URL(value.trim());
    return u.protocol === "https:" || u.protocol === "http:" ? u.origin : null;
  } catch {
    return null;
  }
}

export function getSupabaseConfig(): SupabaseConfig | null {
  const url = validUrl(process.env.NEXT_PUBLIC_SUPABASE_URL);
  // Newer Supabase projects call the anon key a "publishable" key; accept either.
  const anonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "").trim();
  if (!url || !anonKey) return null;
  return { url, anonKey };
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseConfig() !== null;
}
