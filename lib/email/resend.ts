// ============================================================================
// Resend client — DEFERRED FACTORY pattern.
//
// CLAUDE.md §10 explicitly prohibits instantiating the Resend client at
// module top-level. The prior Websmith project was burned by this: a
// top-level `new Resend(...)` swallows a missing-env-var error until the
// FIRST request comes in, at which point an opaque 500 surfaces. Deferring
// the instantiation to inside the Route Handler means:
//
//   1. The handler can detect a missing API key BEFORE calling Resend and
//      return a graceful 503 (`Form temporarily unavailable`) without
//      leaking which env var is missing.
//   2. Tests that mock this module via `vi.mock("@/lib/email/resend", ...)`
//      do NOT need to stub `RESEND_API_KEY` to import the module.
//   3. Build-time `import` does not require the API key to be set in the
//      build environment.
//
// Do NOT add `const resend = new Resend(...)` at the top of this file.
// ============================================================================

import { Resend } from "resend";

/**
 * Returns a Resend client instantiated INSIDE the function. Returns `null`
 * when `RESEND_API_KEY` is missing or empty — callers handle the 503 path.
 *
 * Trim defends against an env var set to a whitespace-only string (some
 * deploy UIs strip nothing).
 */
export function getResendClient(): Resend | null {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) return null;
  return new Resend(key);
}

/**
 * Generic email-send result. `reason` is a SHORT internal code — never
 * surface it to the client untouched. Handler maps to a generic message.
 */
export type SendEmailResult =
  | { ok: true; id: string | null }
  | { ok: false; reason: "no-client" | "send-failed" };

/**
 * Send an email through Resend. Logs failures server-side with a correlation
 * ID provided by the caller; returns a SHORT internal-only reason code.
 *
 * No PII (recipient address, subject, body) is included in the log line at
 * INFO level. On error, we log the Resend SDK error object alongside the
 * correlation ID at ERROR level — that's still server-side only (Vercel
 * runtime logs). The client never sees this.
 */
export async function sendEmail(input: {
  from: string;
  to: string;
  subject: string;
  html: string;
  text: string;
  correlationId: string;
}): Promise<SendEmailResult> {
  const client = getResendClient();
  if (!client) {
    // Caller's pre-check should have caught this — log as a hard error so
    // the case shows up in monitoring if it ever happens.
    console.error(
      `[email] correlationId=${input.correlationId} reason=no-client RESEND_API_KEY missing`,
    );
    return { ok: false, reason: "no-client" };
  }

  try {
    const result = await client.emails.send({
      from: input.from,
      to: input.to,
      subject: input.subject,
      html: input.html,
      text: input.text,
    });

    if (result.error) {
      // Resend returns errors structurally rather than throwing. Log the
      // FULL error object server-side; surface a generic reason to the
      // caller. Note: result.error fields may contain Resend SDK detail —
      // not PII from the email body.
      console.error(
        `[email] correlationId=${input.correlationId} reason=send-failed`,
        result.error,
      );
      return { ok: false, reason: "send-failed" };
    }

    // Success — log only the correlation ID and the Resend message ID.
    // No recipient, no subject, no body fragment.
    console.log(
      `[email] correlationId=${input.correlationId} status=sent resendId=${result.data?.id ?? "unknown"}`,
    );
    return { ok: true, id: result.data?.id ?? null };
  } catch (err) {
    // Network or other unexpected throw. Log the full error server-side.
    console.error(
      `[email] correlationId=${input.correlationId} reason=send-failed`,
      err,
    );
    return { ok: false, reason: "send-failed" };
  }
}
