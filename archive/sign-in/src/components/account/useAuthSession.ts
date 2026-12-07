"use client";

import { useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export interface AuthUser {
  id: string;
  email: string | null;
}

export interface AuthSessionState {
  configured: boolean;
  supabase: SupabaseClient | null;
  user: AuthUser | null;
  /** True until the first auth event arrives (configured mode only). */
  loading: boolean;
}

/**
 * Current Supabase user for client components. In local mode it returns
 * { configured: false, user: null, loading: false } and never touches the network.
 */
export function useAuthSession(): AuthSessionState {
  const configured = isSupabaseConfigured();
  const [state, setState] = useState<{ user: AuthUser | null; loading: boolean }>({ user: null, loading: configured });

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setState({
        user: session ? { id: session.user.id, email: session.user.email ?? null } : null,
        loading: false,
      });
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return { configured, supabase: configured ? getSupabaseBrowserClient() : null, user: state.user, loading: state.loading };
}
