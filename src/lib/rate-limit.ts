import { NextResponse } from "next/server";

// In-memory limiter. Each server instance counts separately and restarts clear it, so on a
// multi-instance or serverless host treat it as a basic brake, not a hard guarantee.

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();
const MAX_TRACKED_KEYS = 5000;

export type RateLimitRule = { limit: number; windowMs: number };

export function checkRateLimit(key: string, rule: RateLimitRule, now = Date.now()) {
  if (buckets.size > MAX_TRACKED_KEYS) {
    for (const [storedKey, bucket] of buckets) {
      if (bucket.resetAt <= now) buckets.delete(storedKey);
    }
  }

  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + rule.windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  bucket.count += 1;
  if (bucket.count > rule.limit) {
    return { allowed: false, retryAfterSeconds: Math.ceil((bucket.resetAt - now) / 1000) };
  }
  return { allowed: true, retryAfterSeconds: 0 };
}

export function clientAddress(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || "unknown";
}

/** Returns a 429 response when the caller is over the limit, otherwise null. */
export function rateLimit(request: Request, scope: string, rule: RateLimitRule) {
  const { allowed, retryAfterSeconds } = checkRateLimit(`${scope}:${clientAddress(request)}`, rule);
  if (allowed) return null;

  return NextResponse.json(
    { error: "Too many attempts. Please wait a few minutes and try again." },
    { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } }
  );
}

export const FORM_SUBMISSION_LIMIT: RateLimitRule = { limit: 10, windowMs: 10 * 60 * 1000 };
export const LOGIN_LIMIT: RateLimitRule = { limit: 8, windowMs: 15 * 60 * 1000 };
export const CALCULATOR_LIMIT: RateLimitRule = { limit: 120, windowMs: 60 * 1000 };
