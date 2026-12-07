import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { clientKey, rateLimit } from "@/lib/rate-limit";

/**
 * Magic-link landing route. Supabase redirects here with either
 *   ?code=…                       (PKCE flow, the @supabase/ssr default), or
 *   ?token_hash=…&type=magiclink  (custom email templates),
 * and we exchange it for a session cookie, then send the user on to `next`.
 *
 * Every failure redirects to /account?auth_error=<code> rather than
 * rendering an error page, so the user always lands somewhere useful.
 */

/** Only same-origin relative paths: blocks open redirects like //evil.com or /\evil.com. */
const safeNext = z
  .string()
  .max(200)
  .regex(/^\/(?![/\\])[\w\-./?=&%#]*$/)
  .catch("/account");

const params = z.object({
  code: z.string().min(1).max(1024).optional(),
  token_hash: z.string().min(1).max(1024).optional(),
  type: z.enum(["magiclink", "email", "signup", "invite", "recovery", "email_change"]).optional(),
  next: safeNext.default("/account"),
  error: z.string().max(200).optional(),
  error_description: z.string().max(500).optional(),
});

function redirectTo(request: NextRequest, path: string, extra?: Record<string, string>) {
  const url = new URL(path, request.nextUrl.origin);
  for (const [k, v] of Object.entries(extra ?? {})) url.searchParams.set(k, v);
  const res = NextResponse.redirect(url);
  // Responses that may set auth cookies must never be cached by a CDN.
  res.headers.set("Cache-Control", "private, no-cache, no-store, must-revalidate, max-age=0");
  return res;
}

export async function GET(request: NextRequest) {
  const limited = rateLimit(clientKey(request.headers, "auth-callback"), { limit: 20, windowMs: 60_000 });
  if (!limited.ok) {
    return new NextResponse("Too many sign-in attempts. Please wait a minute and try again.", {
      status: 429,
      headers: { "Retry-After": String(limited.retryAfter), "Cache-Control": "no-store" },
    });
  }

  const parsed = params.safeParse(Object.fromEntries(request.nextUrl.searchParams));
  if (!parsed.success) return redirectTo(request, "/account", { auth_error: "invalid-link" });
  const { code, token_hash, type, next, error } = parsed.data;

  if (error) return redirectTo(request, "/account", { auth_error: "provider-error" });

  const supabase = await getSupabaseServerClient();
  if (!supabase) return redirectTo(request, "/account", { auth_error: "not-configured" });

  try {
    if (code) {
      const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
      if (exchangeError) return redirectTo(request, "/account", { auth_error: "expired-link" });
      return redirectTo(request, next);
    }
    if (token_hash && type) {
      const { error: verifyError } = await supabase.auth.verifyOtp({ token_hash, type });
      if (verifyError) return redirectTo(request, "/account", { auth_error: "expired-link" });
      return redirectTo(request, next);
    }
  } catch {
    return redirectTo(request, "/account", { auth_error: "server-error" });
  }

  return redirectTo(request, "/account", { auth_error: "missing-code" });
}
