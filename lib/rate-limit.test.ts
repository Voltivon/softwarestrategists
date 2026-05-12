// ============================================================================
// In-memory rate limiter — unit tests. Deterministic via the `nowMs` parameter.
// ============================================================================

import { describe, it, expect, beforeEach } from "vitest";
import {
  checkRateLimit,
  __resetRateLimitForTests,
  RATE_LIMIT_MIN_INTERVAL_MS,
  RATE_LIMIT_WINDOW_MS,
  RATE_LIMIT_MAX_PER_WINDOW,
} from "./rate-limit";

describe("checkRateLimit", () => {
  beforeEach(() => {
    __resetRateLimitForTests();
  });

  it("allows the first submission from a new IP", () => {
    expect(checkRateLimit("1.1.1.1", 1_000_000)).toEqual({ ok: true });
  });

  it("rejects a second submission within the min-interval window", () => {
    checkRateLimit("1.1.1.1", 1_000_000);
    expect(
      checkRateLimit("1.1.1.1", 1_000_000 + RATE_LIMIT_MIN_INTERVAL_MS - 1),
    ).toEqual({ ok: false, reason: "too-frequent" });
  });

  it("allows a second submission once the min-interval has elapsed", () => {
    checkRateLimit("1.1.1.1", 1_000_000);
    expect(
      checkRateLimit("1.1.1.1", 1_000_000 + RATE_LIMIT_MIN_INTERVAL_MS),
    ).toEqual({ ok: true });
  });

  it("rejects the (N+1)th submission within the hourly window with reason hourly-cap", () => {
    // Space submissions 1 minute apart so the min-interval doesn't trip.
    let t = 1_000_000;
    for (let i = 0; i < RATE_LIMIT_MAX_PER_WINDOW; i++) {
      expect(checkRateLimit("2.2.2.2", t)).toEqual({ ok: true });
      t += 60_000;
    }
    expect(checkRateLimit("2.2.2.2", t)).toEqual({
      ok: false,
      reason: "hourly-cap",
    });
  });

  it("allows submissions again after entries fall outside the hourly window", () => {
    let t = 1_000_000;
    for (let i = 0; i < RATE_LIMIT_MAX_PER_WINDOW; i++) {
      checkRateLimit("3.3.3.3", t);
      t += 60_000;
    }
    // Jump past the full window — all prior entries pruned.
    const future = t + RATE_LIMIT_WINDOW_MS + 1;
    expect(checkRateLimit("3.3.3.3", future)).toEqual({ ok: true });
  });

  it("isolates buckets by IP", () => {
    checkRateLimit("4.4.4.4", 1_000_000);
    // Different IP — should still be allowed on the same instant.
    expect(checkRateLimit("5.5.5.5", 1_000_000)).toEqual({ ok: true });
  });
});
