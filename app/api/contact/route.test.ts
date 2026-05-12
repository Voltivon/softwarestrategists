// ============================================================================
// /api/contact Route Handler — TDD spec.
//
// Same shape as /api/free-audit's test file but exercises the Contact form
// payload contract (name, email, phone optional, message). The handler
// implementations should share helpers under the hood; the tests assert
// behaviour independently.
// ============================================================================

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

// See free-audit/route.test.ts for the hoisting rationale.
const { mockSendEmail, mockCheckRateLimit } = vi.hoisted(() => ({
  mockSendEmail: vi.fn(),
  mockCheckRateLimit: vi.fn(),
}));

vi.mock("@/lib/email/resend", () => ({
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

import { POST, GET, PUT, DELETE, PATCH } from "./route";

function makeRequest(body: unknown, opts: { headers?: Record<string, string> } = {}) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-forwarded-for": "203.0.113.2",
      ...(opts.headers ?? {}),
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const validPayload = {
  name: "John Smith",
  email: "john@example.com",
  message: "Interested in your premium plan — please call.",
};

describe("POST /api/contact", () => {
  beforeEach(() => {
    mockSendEmail.mockReset();
    mockCheckRateLimit.mockReset();
    mockCheckRateLimit.mockReturnValue({ ok: true });
    mockSendEmail.mockResolvedValue({ ok: true, id: "resend-xyz-789" });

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

    const sendArgs = mockSendEmail.mock.calls[0][0];
    expect(sendArgs.to).toBe("contact@softwarestrategists.com");
    expect(sendArgs.from).toBe("no-reply@softwarestrategists.com");
    expect(sendArgs.subject).toContain("John Smith");
    expect(sendArgs.html).toContain("john@example.com");
    expect(sendArgs.text).toContain("john@example.com");
  });

  it("accepts an optional phone in a permissive format", async () => {
    const res = await POST(
      makeRequest({ ...validPayload, phone: "(909) 601-1475" }),
    );
    expect(res.status).toBe(200);
    const sendArgs = mockSendEmail.mock.calls[0][0];
    expect(sendArgs.html).toContain("(909) 601-1475");
  });

  it("rejects phone with non-permitted characters", async () => {
    const res = await POST(
      makeRequest({ ...validPayload, phone: "909-CALL-NOW" }),
    );
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.errors.phone).toBeTruthy();
  });

  it("returns 400 when message exceeds the cap", async () => {
    const res = await POST(
      makeRequest({ ...validPayload, message: "x".repeat(3000) }),
    );
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.errors.message).toBeTruthy();
  });

  it("HTML-escapes user input in the email subject and body", async () => {
    const hostile = {
      name: "<b>name</b>",
      email: "x@example.com",
      message: "<script>steal()</script>",
    };
    await POST(makeRequest(hostile));
    const sendArgs = mockSendEmail.mock.calls[0][0];
    expect(sendArgs.html).not.toContain("<script>steal()");
    expect(sendArgs.html).toContain("&lt;script&gt;");
    expect(sendArgs.html).not.toContain("<b>name</b>");
    expect(sendArgs.html).toContain("&lt;b&gt;name&lt;/b&gt;");
  });

  it("returns 503 with a generic message when RESEND_API_KEY is missing", async () => {
    delete process.env.RESEND_API_KEY;
    const res = await POST(makeRequest(validPayload));
    expect(res.status).toBe(503);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(typeof json.message).toBe("string");
    expect(mockSendEmail).not.toHaveBeenCalled();
  });

  it("returns 400 with errors map when required fields are missing", async () => {
    const res = await POST(makeRequest({}));
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.errors.name).toBeTruthy();
    expect(json.errors.email).toBeTruthy();
    expect(json.errors.message).toBeTruthy();
    expect(mockSendEmail).not.toHaveBeenCalled();
  });

  it("silently accepts a honeypot trip (200 ok:true) WITHOUT calling sendEmail", async () => {
    const res = await POST(
      makeRequest({ ...validPayload, _hp: "spam" }),
    );
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(mockSendEmail).not.toHaveBeenCalled();
  });

  it("returns 429 with a generic message when the rate limit trips", async () => {
    mockCheckRateLimit.mockReturnValueOnce({ ok: false, reason: "too-frequent" });
    const res = await POST(makeRequest(validPayload));
    expect(res.status).toBe(429);
    expect(mockSendEmail).not.toHaveBeenCalled();
  });

  it("returns 400 on malformed JSON body", async () => {
    const res = await POST(makeRequest("{not json"));
    expect(res.status).toBe(400);
    expect(mockSendEmail).not.toHaveBeenCalled();
  });

  it("returns 500 with a generic message when sendEmail fails", async () => {
    mockSendEmail.mockResolvedValueOnce({ ok: false, reason: "send-failed" });
    const res = await POST(makeRequest(validPayload));
    expect(res.status).toBe(500);
    const json = await res.json();
    expect(json.message).not.toContain("send-failed");
  });
});

describe("Method gating on /api/contact", () => {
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
