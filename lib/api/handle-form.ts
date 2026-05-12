// ============================================================================
// Shared form-handler logic for `/api/free-audit` and `/api/contact`.
//
// Extracted into one place because the two routes differ only in:
//   1. The Zod schema they validate against
//   2. The email template builder they call
//   3. The route name (used in correlation logs)
//
// Everything else — IP extraction, JSON parse error handling, honeypot
// silent rejection, rate limit, env-check, send, generic client responses,
// PII-free logging — is identical. Keep it identical by keeping it here.
//
// Security-critical invariants enforced by this module (do not relax without
// re-reading CLAUDE.md §5 and §10):
//   - Generic client-facing error messages; full detail server-side only
//   - No PII (email, phone, message body) in log lines
//   - Rate limit BEFORE expensive validation (cheap reject path)
//   - Honeypot trip returns 200 OK with NO send (silent rejection)
//   - Missing RESEND_API_KEY → 503 graceful, no env-var name leak
//   - Resend client is INSTANTIATED INSIDE the sendEmail call (deferred)
// ============================================================================

import { NextResponse } from "next/server";
import type { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import { sendEmail } from "@/lib/email/resend";
import { flattenZodErrors } from "@/lib/forms/validation";
import { BUSINESS } from "@/lib/business";
import type {
  FormResponse,
  FormSuccessResponse,
  FormGenericErrorResponse,
  FormValidationErrorResponse,
} from "@/lib/forms/schemas";

/** Generic message strings — used uniformly across both routes. */
const GENERIC_RATE_LIMIT_MESSAGE =
  "You're submitting too quickly. Please wait a moment and try again.";
const GENERIC_UNAVAILABLE_MESSAGE =
  "Form temporarily unavailable. Please email us at " +
  BUSINESS.email +
  " or call " +
  BUSINESS.telephoneDisplay +
  ".";
const GENERIC_SERVER_ERROR_MESSAGE =
  "Something went wrong on our end. Please try again or email us at " +
  BUSINESS.email +
  ".";
const GENERIC_BAD_REQUEST_MESSAGE = "Invalid request.";

/**
 * Extract the client IP from request headers. Vercel sets `x-forwarded-for`
 * with a comma-separated list (leftmost is the originating client).
 * `x-real-ip` is a common fallback for non-Vercel hosts.
 *
 * Returns `"unknown"` if neither header is present (e.g. local dev). The
 * rate limiter still works against this bucket, which is intentional — local
 * dev requests share a bucket and rate-limit themselves, which is a useful
 * smoke-test signal.
 */
export function extractClientIp(req: Request): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "unknown";
}

/**
 * Build a short correlation ID for tying together one request's log lines.
 * Uses `crypto.randomUUID()` which is available on the edge + Node runtimes.
 */
function newCorrelationId(): string {
  return globalThis.crypto?.randomUUID?.() ?? `cid-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Generic JSON response builders — keep the shape consistent.
 */
function jsonSuccess(): NextResponse<FormSuccessResponse> {
  return NextResponse.json({ ok: true }, { status: 200 });
}

function jsonValidationError(
  errors: Record<string, string>,
): NextResponse<FormValidationErrorResponse> {
  return NextResponse.json({ ok: false, errors }, { status: 400 });
}

function jsonGenericError(
  status: number,
  message: string,
): NextResponse<FormGenericErrorResponse> {
  return NextResponse.json({ ok: false, message }, { status });
}

/**
 * The shared handler factory. Pass a per-route schema and template builder;
 * get back a function with the standard `(req: Request) => Promise<Response>`
 * signature that Next.js Route Handlers expect.
 *
 * `routeName` is used in log lines for filterability — `/api/free-audit` vs
 * `/api/contact`. Not surfaced to clients.
 */
export function makeFormHandler<TSchema extends z.ZodTypeAny>(opts: {
  routeName: string;
  schema: TSchema;
  buildEmail: (payload: z.infer<TSchema>) => {
    subject: string;
    html: string;
    text: string;
  };
}): (req: Request) => Promise<NextResponse<FormResponse>> {
  return async function POST(req: Request): Promise<NextResponse<FormResponse>> {
    const correlationId = newCorrelationId();
    const ip = extractClientIp(req);

    // 1. Rate limit FIRST — cheapest reject path. Don't pay for JSON parse
    // or Zod validation when the IP is already over the cap.
    const rl = checkRateLimit(ip);
    if (!rl.ok) {
      console.warn(
        `[${opts.routeName}] correlationId=${correlationId} status=429 reason=${rl.reason}`,
      );
      return jsonGenericError(429, GENERIC_RATE_LIMIT_MESSAGE);
    }

    // 2. Parse the body — wrap in try/catch per CLAUDE.md §5 known-issue
    // checklist (no raw JSON.parse on user input).
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      console.warn(
        `[${opts.routeName}] correlationId=${correlationId} status=400 reason=json-parse-error`,
      );
      return jsonGenericError(400, GENERIC_BAD_REQUEST_MESSAGE);
    }

    // 3. Validate against the route's Zod schema.
    const parsed = opts.schema.safeParse(body);
    if (!parsed.success) {
      // Log only the field names that failed — never the values. The values
      // can contain PII (email, phone, message body).
      const errors = flattenZodErrors(parsed.error);
      console.warn(
        `[${opts.routeName}] correlationId=${correlationId} status=400 reason=validation invalidFields=${Object.keys(errors).join(",")}`,
      );
      return jsonValidationError(errors);
    }

    const payload = parsed.data as z.infer<TSchema> & { _hp?: string };

    // 4. Honeypot trip — SILENT rejection. Return success-shape so bots get
    // no signal. Log the trip server-side.
    if (typeof payload._hp === "string" && payload._hp.length > 0) {
      console.warn(
        `[${opts.routeName}] correlationId=${correlationId} status=200 reason=honeypot-trip ip=${ip}`,
      );
      return jsonSuccess();
    }

    // 5. Env check — require RESEND_API_KEY before attempting a send. The
    // 503 message is generic; do not name the env var to the client.
    if (!process.env.RESEND_API_KEY?.trim()) {
      console.error(
        `[${opts.routeName}] correlationId=${correlationId} status=503 reason=resend-key-missing`,
      );
      return jsonGenericError(503, GENERIC_UNAVAILABLE_MESSAGE);
    }

    // 6. Resolve from / to addresses. Fall back per AI CEO call #3 in the
    // plan — log a warning when the optional env vars are missing.
    const fromAddress = process.env.RESEND_FROM_EMAIL?.trim();
    const toAddress = process.env.RESEND_TO_EMAIL?.trim() || BUSINESS.email;
    if (!fromAddress) {
      console.warn(
        `[${opts.routeName}] correlationId=${correlationId} warning=RESEND_FROM_EMAIL-missing falling-back-to-placeholder`,
      );
    }
    const effectiveFrom = fromAddress || "no-reply@softwarestrategists.com";

    // 7. Build the email body and send. The template builder is responsible
    // for HTML-escaping every interpolated user value (see templates.ts).
    const { subject, html, text } = opts.buildEmail(payload);

    const result = await sendEmail({
      from: effectiveFrom,
      to: toAddress,
      subject,
      html,
      text,
      correlationId,
    });

    if (!result.ok) {
      // sendEmail has already logged the full Resend SDK error with the
      // correlation ID. Surface a generic 500 to the client.
      return jsonGenericError(500, GENERIC_SERVER_ERROR_MESSAGE);
    }

    console.log(
      `[${opts.routeName}] correlationId=${correlationId} status=200 reason=sent`,
    );
    return jsonSuccess();
  };
}

/** Shared 405 response for non-POST methods. */
export function methodNotAllowed(): NextResponse {
  return new NextResponse("Method Not Allowed", {
    status: 405,
    headers: { Allow: "POST" },
  });
}
