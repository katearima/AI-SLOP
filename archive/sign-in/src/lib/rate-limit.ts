/**
 * Minimal fixed-window rate limiter held in process memory.
 *
 * Good enough to blunt accidental loops and casual abuse on a single server
 * instance. It is NOT shared across instances or serverless invocations and
 * resets on restart — use a shared store (e.g. Redis/Upstash) for real
 * multi-instance protection.
 */

export interface RateLimitResult {
  ok: boolean;
  limit: number;
  remaining: number;
  /** Seconds until the window resets. */
  retryAfter: number;
}

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();
const MAX_BUCKETS = 10_000;

function prune(now: number) {
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
}

export function rateLimit(key: string, { limit, windowMs }: { limit: number; windowMs: number }): RateLimitResult {
  const now = Date.now();
  if (buckets.size > MAX_BUCKETS) prune(now);
  let bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    bucket = { count: 0, resetAt: now + windowMs };
    buckets.set(key, bucket);
  }
  bucket.count += 1;
  const retryAfter = Math.max(0, Math.ceil((bucket.resetAt - now) / 1000));
  return { ok: bucket.count <= limit, limit, remaining: Math.max(0, limit - bucket.count), retryAfter };
}

/** Best-effort client identifier from proxy headers. Never trust it for auth. */
export function clientKey(headers: Headers, scope: string): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || headers.get("x-real-ip")?.trim() || "unknown";
  return `${scope}:${ip}`;
}

/** Test helper. */
export function __resetRateLimits() {
  buckets.clear();
}
