type Bucket = { count: number; resetAt: number };

/**
 * In-memory fixed-window rate limiter.
 *
 * Deliberately simple: it protects a single instance against casual form
 * abuse and costs nothing to run. It does NOT survive restarts and is not
 * shared across serverless instances — for production traffic, swap the store
 * for Upstash Redis or Vercel KV. The `checkRateLimit` signature is designed to
 * stay identical when you do (see docs/DEPLOYMENT.md).
 */
const buckets = new Map<string, Bucket>();

/** Stops the map growing without bound on a long-lived server. */
function sweep(now: number) {
  if (buckets.size < 500) return;
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
}

export async function checkRateLimit(
  key: string,
  { max, windowMs }: { max: number; windowMs: number }
): Promise<{ allowed: boolean; remaining: number; resetAt: number }> {
  const now = Date.now();
  sweep(now);

  const existing = buckets.get(key);

  if (!existing || existing.resetAt <= now) {
    const bucket = { count: 1, resetAt: now + windowMs };
    buckets.set(key, bucket);
    return { allowed: true, remaining: max - 1, resetAt: bucket.resetAt };
  }

  existing.count += 1;

  return {
    allowed: existing.count <= max,
    remaining: Math.max(0, max - existing.count),
    resetAt: existing.resetAt,
  };
}
