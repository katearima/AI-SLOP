import { createServerClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { getSupabaseConfig } from "./config";

/**
 * Server Supabase client bound to the current request's cookies, or null
 * when Supabase is not configured. Create a new client per request.
 *
 * Usable in Route Handlers and Server Functions (which can write cookies)
 * and in Server Components (which can only read them — writes are ignored
 * there; with cacheComponents enabled, any component calling this must sit
 * inside <Suspense> because it reads cookies()).
 */
export async function getSupabaseServerClient(): Promise<SupabaseClient | null> {
  const config = getSupabaseConfig();
  if (!config) return null;
  const cookieStore = await cookies();
  return createServerClient(config.url, config.anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) cookieStore.set(name, value, options);
        } catch {
          // Called from a Server Component, where cookies are read-only.
          // Safe to ignore: the session is refreshed by the next Route
          // Handler or Server Function that touches auth.
        }
      },
    },
  });
}
