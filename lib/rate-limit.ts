// ============================================================================
// In-memory per-IP rate limiter — Phase 1 single-instance Vercel deployment.
//
// AI CEO call (resolved in docs/plans/phase-1-step-6-form-handlers.md):
//   Acceptable for Phase 1. The serverless function may be scaled across
//   multiple instances in production, in which case each instance has its
//   own limiter and the effective per-IP cap multiplies by instance count.
//   Documented in pentest notes; revisit with Upstash/Vercel KV if abuse
//   appears.
//
// Two-window check, BOTH must pass:
//   - ≥ 30 seconds between consecutive submissions per IP
//   - ≤ 5 submissions per IP in the trailing 60 minutes
//
// Storage: `Map<ip, number[]>` where the array holds ms timestamps of
// recent submissions. Pruned lazily on each check (entries older than the
// 1-hour window are dropped). Memory bounded by the number of distinct IPs
// submitting in any 1-hour window.
//
// `checkRateLimit` is the read+commit combined call — if it returns ok,
// the submission timestamp has already been recorded. Don't call it more
// than once per request.
// ============================================================================

export const RATE_LIMIT_MIN_INTERVAL_MS = 30_000; // 30s
export const RATE_LIMIT_WINDOW_MS = 60 * 60_000; // 1 hour
export const RATE_LIMIT_MAX_PER_WINDOW = 5;

/**
 * Storage scoped to the module — Map keyed by IP, value is the list of
 * submission timestamps (ms epoch) within the last `RATE_LIMIT_WINDOW_MS`.
 *
 * Exported only for the test reset helper below. Do not mutate from outside
 * the limiter functions in production code.
 */
const store = new Map<string, number[]>();

export type RateLimitResult =
  | { ok: true }
  | { ok: false; reason: "too-frequent" | "hourly-cap" };

/**
 * Check rate limit AND record the new submission timestamp if allowed.
 *
 * Returns:
 *   - `{ ok: true }` if the IP is within both windows (timestamp recorded)
 *   - `{ ok: false, reason: "too-frequent" }` if last submission < 30s ago
 *   - `{ ok: false, reason: "hourly-cap" }` if ≥ 5 in the last hour
 *
 * `nowMs` parameter exists for deterministic tests; defaults to `Date.now()`.
 */
export function checkRateLimit(
  ip: string,
  nowMs: number = Date.now(),
): RateLimitResult {
  const cutoff = nowMs - RATE_LIMIT_WINDOW_MS;
  const existing = store.get(ip) ?? [];

  // Prune entries older than the 1-hour window. Keeps the array bounded.
  const recent = existing.filter((t) => t > cutoff);

  // Window cap check first — even if last submission was > 30s ago, if the
  // user has already hit 5 in the past hour we reject.
  if (recent.length >= RATE_LIMIT_MAX_PER_WINDOW) {
    // Persist the pruned array even on rejection so we don't leak memory.
    store.set(ip, recent);
    return { ok: false, reason: "hourly-cap" };
  }

  // Inter-submission interval check.
  const last = recent[recent.length - 1];
  if (last !== undefined && nowMs - last < RATE_LIMIT_MIN_INTERVAL_MS) {
    store.set(ip, recent);
    return { ok: false, reason: "too-frequent" };
  }

  // Allowed — record this submission and persist.
  recent.push(nowMs);
  store.set(ip, recent);
  return { ok: true };
}

/**
 * Test-only helper. Clears the in-memory store so test cases start from a
 * known empty state. Not for production use.
 */
export function __resetRateLimitForTests(): void {
  store.clear();
}
