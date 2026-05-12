// ============================================================================
// Shared payload contract between Frontend's <LeadForm> and Backend's Route
// Handlers (`/api/free-audit`, `/api/contact`). Authored in Phase 1 Step 5
// (Frontend) and consumed verbatim by Step 6 (Backend) to derive Zod schemas.
//
// The constants here are the SINGLE SOURCE OF TRUTH for the field caps:
//   - Frontend's <LeadForm> applies them as `maxLength` attributes
//   - Backend's Zod validators apply them as `.max(N)` constraints
// One file, one cap each. If a cap needs to move, edit it here and both
// layers stay in sync.
//
// XSS posture (Frontend): payloads are POSTed as `Content-Type: application/json`
// — no DOM-side concat or innerHTML on submission. Backend (Step 6) MUST:
//   - run all fields through Zod validation
//   - never echo raw user input into HTML email bodies without escaping
//   - reject any submission where `_hp` is non-empty (honeypot bots)
// ============================================================================

// ---------------------------------------------------------------------------
// Field length caps — locked here for both layers. Values picked to be
// generous-but-bounded: long enough to accept legitimate input, short enough
// to limit log noise and bot abuse.
// ---------------------------------------------------------------------------

export const NAME_MAX = 80;
export const EMAIL_MAX = 254; // RFC 5321 effective max
export const COMPANY_MAX = 80;
export const WEBSITE_MAX = 200;
export const PHONE_MAX = 32;
export const GOALS_MAX = 1000;
export const MESSAGE_MAX = 2000;
export const HONEYPOT_MAX = 100;

// ---------------------------------------------------------------------------
// Payload shapes — Backend imports these in Step 6 and writes a Zod schema
// against each. Keep these as TYPE-only (no runtime values that aren't const
// caps) so the contract surface stays minimal.
// ---------------------------------------------------------------------------

/**
 * POST /api/free-audit — submission from the Free Audit lead form on /free-audit
 * (and the inline variant on /).
 *
 * Backend Zod constraints (Step 6):
 *   - name:    string, 1..NAME_MAX, trimmed
 *   - email:   string, RFC 5322 valid, 1..EMAIL_MAX
 *   - company: string, 0..COMPANY_MAX, optional
 *   - website: string, URL-shaped or empty, 0..WEBSITE_MAX, optional
 *   - goals:   string, 1..GOALS_MAX, trimmed
 *   - _hp:     string, MUST be empty/undefined — honeypot bot trap
 */
export type FreeAuditPayload = {
  name: string;
  email: string;
  company?: string;
  website?: string;
  goals: string;
  /**
   * Honeypot — humans never see/fill this; bots do. Backend rejects any
   * submission where `_hp` is non-empty.
   */
  _hp?: string;
};

/**
 * POST /api/contact — submission from the Contact lead form on /contact.
 *
 * Backend Zod constraints (Step 6):
 *   - name:    string, 1..NAME_MAX, trimmed
 *   - email:   string, RFC 5322 valid, 1..EMAIL_MAX
 *   - phone:   string, 0..PHONE_MAX, optional, fuzzy E.164-ish (Backend handles)
 *   - message: string, 1..MESSAGE_MAX, trimmed
 *   - _hp:     string, MUST be empty/undefined — honeypot bot trap
 */
export type ContactPayload = {
  name: string;
  email: string;
  phone?: string;
  message: string;
  _hp?: string;
};

// ---------------------------------------------------------------------------
// Response shapes — Backend echoes these. Frontend's <LeadForm> matches on
// `ok` to swap to the success state, and renders `errors[field]` inline next
// to each input on 400 validation failures.
// ---------------------------------------------------------------------------

/** Success response shape. */
export type FormSuccessResponse = {
  ok: true;
  /** Optional friendly message; UI may render its own instead. */
  message?: string;
};

/** Validation-error response shape (HTTP 400). */
export type FormValidationErrorResponse = {
  ok: false;
  /** Field → human-readable error message. Keys match payload field names. */
  errors: Record<string, string>;
};

/** Generic-error response shape (HTTP 5xx, rate limit, honeypot trip). */
export type FormGenericErrorResponse = {
  ok: false;
  /** Generic message — Frontend shows a fallback "call us / email us" CTA. */
  message: string;
};

export type FormResponse =
  | FormSuccessResponse
  | FormValidationErrorResponse
  | FormGenericErrorResponse;

// ---------------------------------------------------------------------------
// Endpoint constants — Frontend uses these as the `fetch` URL. Locked here so
// Backend's route file path and Frontend's POST URL never drift.
// ---------------------------------------------------------------------------

export const FREE_AUDIT_ENDPOINT = "/api/free-audit";
export const CONTACT_ENDPOINT = "/api/contact";
