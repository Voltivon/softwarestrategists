// ============================================================================
// /api/free-audit Route Handler — TDD spec.
//
// Tests authored BEFORE the handler logic per Phase 1 Step 6 plan. Each test
// is one row of the spec table:
//
//   - Valid submission with RESEND_API_KEY set         → 200 ok:true, email sent
//   - Missing RESEND_API_KEY                            → 503 generic
//   - Missing required field (name/email/goals)         → 400 errors map
//   - Invalid email format                              → 400 errors.email
//   - Honeypot trip (`_hp` non-empty)                   → 200 ok:true, NO send
//   - Rate-limit trip                                   → 429 generic
//   - Wrong HTTP method (GET)                           → 405
//   - Malformed JSON body                               → 400 generic
//   - Send-failure path (Resend returns error)          → 500 generic
//
// Mocking strategy:
//   - `@/lib/email/resend` is fully mocked at the module boundary so the
//     handler's "send the email" call is asserted without hitting the
//     Resend API.
//   - `@/lib/rate-limit` is mocked so we can drive the limiter's return
//     value test-by-test.
//   - `RESEND_API_KEY` and `RESEND_TO_EMAIL` env vars are set/cleared per
//     test inside `beforeEach`/`afterEach` so we don't leak between cases.
// ============================================================================

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

// `vi.mock` factories are hoisted to the top of the file, BEFORE any `const`
// declarations. Use `vi.hoisted` to create the mock fns in a hoisted block
// so the factories can reference them safely. Pattern documented at
// https://vitest.dev/api/vi.html#vi-hoisted.
const { mockSendEmail, mockCheckRateLimit } = vi.hoisted(() => ({
  mockSendEmail: vi.fn(),
  mockCheckRateLimit: vi.fn(),
}));

vi.mock("@/lib/email/resend", () => ({
  // The handler does NOT call getResendClient directly; it relies on
  // sendEmail's return shape. We still export a stub for completeness.
  getResendClient: vi.fn(() => ({})),
  sendEmail: mockSendEmail,
}));

vi.mock("@/lib/rate-limit", () => ({
  checkRateLimit: mockCheckRateLimit,
  __resetRateLimitForTests: vi.fn(),
  RATE_LIMIT_MIN_INTERVAL_MS: 30_000,
  RATE_LIMIT_WINDOW_MS: 3_600_000,
  RATE_LIMIT_MAX_PER_WINDOW: 5,
}));

// Import the route AFTER the mocks are registered.
import { POST, GET, PUT, DELETE, PATCH } from "./route";

// Tiny helper — build a `Request` instance the way Next's Route Handler
// receives it. Body is JSON-stringified.
function makeRequest(body: unknown, opts: { headers?: Record<string, string> } = {}) {
  return new Request("http://localhost/api/free-audit", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-forwarded-for": "203.0.113.1",
      ...(opts.headers ?? {}),
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const validPayload = {
  name: "Jane Doe",
  email: "jane@example.com",
  goals: "Improve organic traffic and lead capture.",
};

describe("POST /api/free-audit", () => {
  beforeEach(() => {
    mockSendEmail.mockReset();
    mockCheckRateLimit.mockReset();
    // Default: rate limit allows the request.
    mockCheckRateLimit.mockReturnValue({ ok: true });
    // Default: Resend send succeeds.
    mockSendEmail.mockResolvedValue({ ok: true, id: "resend-abc-123" });

    process.env.RESEND_API_KEY = "re_test_key";
    process.env.RESEND_FROM_EMAIL = "no-reply@softwarestrategists.com";
    process.env.RESEND_TO_EMAIL = "contact@softwarestrategists.com";
  });

  afterEach(() => {
    delete process.env.RESEND_API_KEY;
    delete process.env.RESEND_FROM_EMAIL;
    delete process.env.RESEND_TO_EMAIL;
  });

  it("returns 200 ok:true on a valid submission and calls sendEmail once", async () => {
    const res = await POST(makeRequest(validPayload));
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(mockSendEmail).toHaveBeenCalledTimes(1);

    // Assert the email was sent to the configured `to` address, FROM the
    // configured `from` address, with a non-empty subject and both bodies.
    const sendArgs = mockSendEmail.mock.calls[0][0];
    expect(sendArgs.to).toBe("contact@softwarestrategists.com");
    expect(sendArgs.from).toBe("no-reply@softwarestrategists.com");
    expect(sendArgs.subject).toContain("Jane Doe");
    expect(sendArgs.html).toContain("jane@example.com");
    expect(sendArgs.text).toContain("jane@example.com");
    // Correlation ID must be a non-empty string.
    expect(typeof sendArgs.correlationId).toBe("string");
    expect(sendArgs.correlationId.length).toBeGreaterThan(0);
  });

  it("HTML-escapes user input in the email subject and body", async () => {
    const hostile = {
      name: "<script>alert(1)</script>",
      email: "x@example.com",
      goals: "<img src=x onerror=alert(2)>",
    };
    await POST(makeRequest(hostile));
    const sendArgs = mockSendEmail.mock.calls[0][0];
    // Raw `<script>` must NOT appear in the HTML body — only the escaped form.
    expect(sendArgs.html).not.toContain("<script>");
    expect(sendArgs.html).toContain("&lt;script&gt;");
    expect(sendArgs.html).not.toContain("<img src=x");
    expect(sendArgs.html).toContain("&lt;img src=x");
  });

  it("returns 503 with a generic message when RESEND_API_KEY is missing", async () => {
    delete process.env.RESEND_API_KEY;
    const res = await POST(makeRequest(validPayload));
    expect(res.status).toBe(503);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(typeof json.message).toBe("string");
    expect(json.message.length).toBeGreaterThan(0);
    expect(mockSendEmail).not.toHaveBeenCalled();
  });

  it("returns 400 with errors map when required fields are missing", async () => {
    const res = await POST(makeRequest({}));
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(json.errors).toBeDefined();
    expect(json.errors.name).toBeTruthy();
    expect(json.errors.email).toBeTruthy();
    expect(json.errors.goals).toBeTruthy();
    expect(mockSendEmail).not.toHaveBeenCalled();
  });

  it("returns 400 with errors.email when the email is invalid", async () => {
    const res = await POST(
      makeRequest({ ...validPayload, email: "not-an-email" }),
    );
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.errors.email).toBeTruthy();
    expect(mockSendEmail).not.toHaveBeenCalled();
  });

  it("returns 400 when name exceeds the cap (length-limit enforcement)", async () => {
    const res = await POST(
      makeRequest({ ...validPayload, name: "x".repeat(200) }),
    );
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.errors.name).toBeTruthy();
  });

  it("silently accepts a honeypot trip (200 ok:true) WITHOUT calling sendEmail", async () => {
    const res = await POST(
      makeRequest({ ...validPayload, _hp: "i am a bot" }),
    );
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    // The whole point of the silent rejection is no signal to the bot.
    expect(mockSendEmail).not.toHaveBeenCalled();
  });

  it("returns 429 with a generic message when the rate limit trips (too-frequent)", async () => {
    mockCheckRateLimit.mockReturnValueOnce({ ok: false, reason: "too-frequent" });
    const res = await POST(makeRequest(validPayload));
    expect(res.status).toBe(429);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(typeof json.message).toBe("string");
    expect(mockSendEmail).not.toHaveBeenCalled();
  });

  it("returns 429 when the hourly cap is hit", async () => {
    mockCheckRateLimit.mockReturnValueOnce({ ok: false, reason: "hourly-cap" });
    const res = await POST(makeRequest(validPayload));
    expect(res.status).toBe(429);
    expect(mockSendEmail).not.toHaveBeenCalled();
  });

  it("returns 400 on malformed JSON body", async () => {
    const res = await POST(makeRequest("{not json"));
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(mockSendEmail).not.toHaveBeenCalled();
  });

  it("returns 500 with a generic message when sendEmail fails", async () => {
    mockSendEmail.mockResolvedValueOnce({ ok: false, reason: "send-failed" });
    const res = await POST(makeRequest(validPayload));
    expect(res.status).toBe(500);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(typeof json.message).toBe("string");
    // The internal `send-failed` reason must NOT leak to the client.
    expect(json.message).not.toContain("send-failed");
  });

  it("does NOT leak Zod issue internals in error responses", async () => {
    const res = await POST(makeRequest({ name: "" }));
    const body = await res.text();
    // Zod's internal codes shouldn't appear in client-facing JSON.
    expect(body).not.toContain("invalid_type");
    expect(body).not.toContain("ZodError");
  });
});

describe("Method gating on /api/free-audit", () => {
  it("GET returns 405", async () => {
    const res = await GET();
    expect(res.status).toBe(405);
  });
  it("PUT returns 405", async () => {
    const res = await PUT();
    expect(res.status).toBe(405);
  });
  it("DELETE returns 405", async () => {
    const res = await DELETE();
    expect(res.status).toBe(405);
  });
  it("PATCH returns 405", async () => {
    const res = await PATCH();
    expect(res.status).toBe(405);
  });
});
