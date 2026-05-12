# Phase 1, Step 6 — Form Handlers (Backend)

**Owner:** Backend Agent (dispatched by AI CEO)
**Branch:** `phase-1-foundation` @ `836aab3`
**Predecessor:** Step 5 (UI library — `LeadForm` + `lib/forms/schemas.ts` payload contract)
**Successor:** Step 7 (Tier 1 page implementations, including `/contact` and `/free-audit` which mount the form components)
**Date authored:** 2026-05-11

---

## Objective

Implement the two Route Handlers that receive form submissions from `<LeadForm variant="free-audit" />` and `<LeadForm variant="contact" />`. After this step, both endpoints will:

- Parse and Zod-validate the JSON payload against the contract Frontend locked in Step 5 (`lib/forms/schemas.ts`)
- Reject honeypot trips (200 OK silent, no email sent — bots get no feedback)
- Apply per-IP rate limiting (simple in-memory, ~1 submission per 30 seconds, ~5 per hour)
- Send via Resend if `RESEND_API_KEY` is set; otherwise return graceful 503 with the generic call-us message
- Return generic error messages to the client; log full details server-side only (CLAUDE.md §5)
- Never instantiate the Resend client at module top-level (CLAUDE.md §10 — Websmith carryover)

---

## Out of scope (phase leak risk)

- Database persistence — Phase 1 has no DB. Email-only intake is the deliverable.
- CAPTCHA / hCaptcha / Turnstile — the honeypot + rate limit are the spam defense for Phase 1. If spam volume warrants more, revisit later.
- Authenticated endpoints — no auth surface in Phase 1.
- Admin dashboard / inbox — submissions land in the configured Resend "to" mailbox; that's the inbox.
- File uploads — neither form variant accepts attachments.
- Webhook signature verification — Resend can webhook delivery events later; not in this step.
- Page implementations of `/contact` and `/free-audit` — Step 7.

---

## AI CEO calls

1. **Rate-limit storage: in-memory.** Per the user's original 11-step plan: "simple in-memory rate limit." This is fine for a single-instance Vercel serverless deployment with low submission volume. If Vercel auto-scales the function across multiple instances, each instance has its own limiter — the effective per-IP cap goes up proportionally with the instance count. Acceptable trade-off for Phase 1; revisit if abuse warrants Upstash/Vercel KV.
2. **Rate-limit thresholds:** **1 submission per 30 seconds per IP, OR 5 submissions per hour per IP, whichever hits first.** Honest humans submit a form once. Bots either hammer or back off — both patterns trip a tight per-30s cap.
3. **Resend "from" + "to" addresses:** read from env vars `RESEND_FROM_EMAIL` and `RESEND_TO_EMAIL` (documented in `.env.example` from Step 1). If `RESEND_TO_EMAIL` is missing, fall back to `BUSINESS.email` (`contact@softwarestrategists.com`). If `RESEND_FROM_EMAIL` is missing, fall back to a documented placeholder (e.g., `no-reply@softwarestrategists.com`) and log a server-side warning that the env var should be set in production.
4. **Email format: HTML + plain-text fallback.** Resend handles both; emails should render in any client. HTML body escapes all user input.
5. **Webhook for delivery failure:** out of scope (see Out of scope).
6. **Logging:** server-side `console.error` with the full validation/Zod error, sanitized payload (NO emails or phone numbers in logs — those are PII), and a correlation ID. Vercel's runtime logs are the destination; no external log shipping in Phase 1.

---

## Deliverables (in order)

### 1. `lib/email/resend.ts` — deferred client factory

```typescript
// Returns a Resend client INSTANTIATED INSIDE the function — never at module
// top-level (CLAUDE.md §10 carryover: Websmith bug where top-level
// instantiation hid missing env var until first request).
//
// Returns null if RESEND_API_KEY is missing — callers handle 503 fallback.
export function getResendClient(): Resend | null { ... }

// Helper that wraps client.emails.send() with consistent retry behavior
// and logging. Returns { ok: true } on success or { ok: false, reason: string }
// on failure. Reason is generic; full Resend error logged server-side.
export async function sendEmail(input: { from: string; to: string; subject: string; html: string; text: string }): Promise<{ ok: boolean; reason?: string }> { ... }
```

### 2. `lib/email/templates.ts` — HTML + plain-text email bodies

Two template builders — one per form variant. Each takes a typed payload (imported from `lib/forms/schemas.ts`) and returns `{ subject, html, text }`. **All user input HTML-escaped** before interpolation into HTML bodies (use a tiny inline escape function — no new dependency).

```typescript
export function freeAuditEmail(payload: FreeAuditPayload): { subject: string; html: string; text: string };
export function contactEmail(payload: ContactPayload): { subject: string; html: string; text: string };
```

Subjects: `"New free-audit request — {name}"` / `"New contact form submission — {name}"`. Name escaped.

### 3. `lib/rate-limit.ts` — in-memory rate limiter

```typescript
// Per-IP rate limiter. Two-window check: ≥30s between submissions AND
// ≤5 submissions per hour. Both must pass.
//
// Stores a small Map<ip, { submissions: number[]; lastAt: number }>.
// Cleaned up lazily on each check — entries with no submissions in the
// last hour are pruned. Memory bounded by active-IP count.
export function checkRateLimit(ip: string): { ok: true } | { ok: false; reason: "too-frequent" | "hourly-cap" };
```

### 4. `lib/forms/validation.ts` — Zod schemas derived from `lib/forms/schemas.ts`

```typescript
import { z } from "zod";
import { NAME_MAX, EMAIL_MAX, ... } from "@/lib/forms/schemas";

export const FreeAuditSchema = z.object({
  name: z.string().trim().min(1).max(NAME_MAX),
  email: z.string().email().max(EMAIL_MAX),
  company: z.string().max(COMPANY_MAX).optional(),
  website: z.string().url().or(z.literal("")).max(WEBSITE_MAX).optional(),
  goals: z.string().trim().min(1).max(GOALS_MAX),
  _hp: z.string().max(HONEYPOT_MAX).optional(),
});

export const ContactSchema = z.object({ ... }); // same shape per the contract
```

Field-level errors mapped to the same field names Frontend's `LeadForm` expects in the `errors` map.

### 5. `app/api/free-audit/route.ts` — POST handler

```typescript
import { NextRequest, NextResponse } from "next/server";
import { FreeAuditSchema } from "@/lib/forms/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { getResendClient, sendEmail } from "@/lib/email/resend";
import { freeAuditEmail } from "@/lib/email/templates";
import type { FormResponse } from "@/lib/forms/schemas";

export async function POST(req: NextRequest): Promise<NextResponse<FormResponse>> {
  // 1. Extract client IP from headers (x-forwarded-for, x-real-ip — Vercel sets these)
  // 2. Rate limit check — return 429 generic if tripped
  // 3. Parse JSON body — return 400 on JSON parse error
  // 4. Zod validate — return 400 with errors map on validation failure
  // 5. Honeypot check — if _hp non-empty, return 200 ok:true (silent rejection)
  // 6. Resend env check — if RESEND_API_KEY missing, return 503 generic
  // 7. Send email — log full Resend response server-side
  // 8. Return 200 ok:true on success, 500 generic on failure
}

// Other HTTP methods: 405 Method Not Allowed
export async function GET() { return new NextResponse("Method Not Allowed", { status: 405 }); }
```

### 6. `app/api/contact/route.ts` — POST handler

Same shape as `/api/free-audit`. Uses `ContactSchema` and `contactEmail`.

### 7. Tests

`app/api/free-audit/route.test.ts` and `app/api/contact/route.test.ts` (vitest, already installed):

- Valid submission → 200 with `ok: true`, email send mocked + asserted
- Missing required field → 400 with `errors.<field>` populated
- Honeypot trip (`_hp: "spam"`) → 200 with `ok: true`, **no email sent** (assert send mock not called)
- Rate limit trip (mock the limiter to return `ok: false`) → 429 with generic message
- Missing `RESEND_API_KEY` (env stub) → 503 with generic message
- Wrong HTTP method → 405

Mock Resend at the module boundary (`vi.mock('@/lib/email/resend', ...)`). Mock the rate limiter similarly.

### 8. `.env.example` update

Already documented placeholders from Step 1. Confirm the exact var names match (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `RESEND_TO_EMAIL`). Update if necessary.

---

## Hard constraints

- **No git commits.** Working tree dirty for AI CEO commit boundary.
- **No `resend` client instantiated at module top-level** (CLAUDE.md §10). Only inside the deferred factory invoked from inside the handler.
- **Zod validation on every input.** No raw user input flows to the email body without being escaped first.
- **Honeypot trip returns 200 OK silently.** Bots get no feedback signal. (Logging the trip server-side is fine.)
- **Generic client-side error messages.** No stack traces, no Zod issue details, no Resend SDK error strings to the client. Server logs get the full detail.
- **No logging of PII** (emails, phone numbers, raw message bodies) in the server logs. Log a correlation ID + the field names that failed validation, not the values.
- **CSRF:** the form is same-origin POST + `Content-Type: application/json` (not a default-CORS-safelisted form encoding), so a CSRF token is not strictly required — but consider a simple `x-csrf-token` check pattern that reads the token from a cookie. **AI CEO call: defer CSRF token to a follow-up** (the same-origin JSON content-type already breaks the simple CSRF attack model). Document this in pentest notes.
- **Rate limit in-memory.** Acceptable for Phase 1 single-instance Vercel deployment. Documented residual risk.
- **Resend dependency:** add `resend` to `package.json` (peer-listed but not yet installed). Run `npm install resend` and verify the install is clean.
- **No phase leak.** Do not implement endpoints for pages that don't exist yet (e.g., no `/api/quote-request`).

---

## Skills required (Backend)

- `superpowers:test-driven-development` — write the test cases BEFORE the handler logic. The test cases ARE the spec.
- `superpowers:systematic-debugging` — only if you hit an unexpected failure path (e.g., Resend SDK behavior differs from docs).
- `superpowers:verification-before-completion` — mandatory.

---

## Verification gate (all must pass before reporting complete)

1. `npm install resend` clean — paste output. Confirm `package.json` and `package-lock.json` both updated; no peer-dep warnings escalated to errors.
2. `npm run build` clean — confirm both `/api/free-audit` and `/api/contact` appear as routes in the build report (likely as `ƒ (Dynamic)`).
3. `npm run lint` clean.
4. `npx tsc --noEmit` clean.
5. `npm test` — all existing 11 tests + new tests pass. **Paste the full test summary** so it's auditable.
6. Manual `curl` smoke test against `npm run dev`:
   ```bash
   # Valid submission
   curl -X POST http://localhost:<port>/api/free-audit \
     -H "Content-Type: application/json" \
     -d '{"name":"Test","email":"test@example.com","goals":"testing"}'
   # Expected without RESEND_API_KEY set: 503 generic message
   # Expected with RESEND_API_KEY set: 200 ok:true (and a real email sent)
   ```
7. Manual `curl` invalid-submission smoke:
   ```bash
   curl -X POST http://localhost:<port>/api/free-audit \
     -H "Content-Type: application/json" \
     -d '{}'
   # Expected: 400 with errors map
   ```
8. Manual `curl` honeypot trip:
   ```bash
   curl -X POST http://localhost:<port>/api/free-audit \
     -H "Content-Type: application/json" \
     -d '{"name":"Bot","email":"bot@x.com","goals":"spam","_hp":"i am a bot"}'
   # Expected: 200 ok:true, NO email sent (check Resend dashboard or log)
   ```
9. `grep -rn "new Resend" --include="*.ts" --include="*.tsx" .` — should find ZERO top-level instantiations. Only the deferred-factory pattern.
10. Single-source-of-truth grep still holds for NAP.

---

## Pentest notes (Backend documents in hand-off)

- **Attack surface added:** two same-origin POST endpoints accepting JSON.
- **Mitigations:**
  - Zod validation on every field (typed, length-capped, format-checked)
  - Honeypot rejection (silent)
  - Per-IP rate limiting (30s + 5/hour)
  - HTML-escaped user input in email templates (no XSS in the email inbox)
  - Generic client-side errors (no info leak)
  - Server-side error logging with correlation IDs, no PII
  - Resend client deferred (no top-level instantiation)
  - 503 on missing `RESEND_API_KEY` (graceful failure, no info leak)
  - 405 on wrong HTTP method
- **Residual risks:**
  - In-memory rate limit doesn't survive multi-instance scale-out. Acceptable for Phase 1; revisit if abuse appears.
  - CSRF token deferred. Same-origin JSON-content-type partially mitigates. Document as a follow-up if a payment / authenticated form ever lands.
  - No DDoS protection at the endpoint layer — relying on Vercel's edge for that.
- **OWASP Top-10 pass:**
  - A01 (broken access control): N/A (public endpoint by design)
  - A02 (cryptographic failures): N/A (no sensitive data stored)
  - A03 (injection): Zod blocks shape injection; HTML-escape blocks email-body XSS
  - A04 (insecure design): rate-limit + honeypot + Resend = defense in depth
  - A05 (security misconfiguration): env vars handled, no debug leaks
  - A06 (vulnerable components): `resend` is new dep — Backend reports its version
  - A07 (auth failures): N/A
  - A08 (data integrity failures): N/A
  - A09 (logging failures): structured logs with correlation ID, no PII
  - A10 (SSRF): no user-controlled URLs hit by the server

---

## Hand-back to AI CEO

When done, reply with:
1. `git status --short`
2. List of new / modified files (grouped by directory)
3. Verification report (each gate above with actual output pasted, including the curl smoke tests)
4. **The `resend` package version installed** + any peer-dep warnings
5. Deviations from this plan with reasons
6. **Pentest notes** as the dedicated section per CLAUDE.md §5 — explain residual risks
7. Suggestion: proceed to Step 7 (Tier 1 pages) or pause
