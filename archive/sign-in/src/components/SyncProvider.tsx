"use client";

import { useEffect } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { setSyncSignedOut, startSync } from "@/lib/store/sync";

/**
 * Mount once in the root layout. Renders nothing.
 *
 * - Supabase not configured: does nothing at all (local mode).
 * - Configured but signed out: does nothing except report "signed-out".
 * - Signed in: mirrors profile, progress, bookmarks and journal to Supabase
 *   (see src/lib/store/sync.ts).
 */
export function SyncProvider() {
  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    let stop: (() => void) | undefined;
    let currentUser: string | null = null;
    let disposed = false;

    const apply = (userId: string | null) => {
      if (disposed || userId === currentUser) return;
      stop?.();
      stop = undefined;
      currentUser = userId;
      if (userId) stop = startSync(supabase, userId);
      else setSyncSignedOut(true);
    };

    // supabase-js warns against awaiting other client calls inside this
    // callback (it holds an auth lock), so defer the work.
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      const userId = session?.user.id ?? null;
      setTimeout(() => apply(userId), 0);
    });

    return () => {
      disposed = true;
      data.subscription.unsubscribe();
      stop?.();
    };
  }, []);

  return null;
}
