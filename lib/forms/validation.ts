// ============================================================================
// Zod validation schemas — derived from the locked payload contract in
// `lib/forms/schemas.ts`. Phase 1 Step 6 (Backend).
//
// Discipline:
//   - Field length caps come from `schemas.ts` constants, NOT inlined here.
//     If a cap changes, edit `schemas.ts` and both Frontend and Backend stay
//     in sync (single source of truth — see schemas.ts comment block).
//   - Honeypot (`_hp`) is part of the schema (optional/empty) — the handler
//     checks non-empty AFTER successful parse to perform the silent rejection.
//   - Validators use Zod v4's top-level format helpers (`z.email()`, `z.url()`)
//     which extend `ZodString` so `.max(...)` still chains.
//   - All string inputs are length-capped (cap = Frontend's maxLength) and
//     required strings are trimmed-min-1 to reject whitespace-only submits.
//   - Optional string fields permit either undefined OR an empty string so
//     Frontend can send `""` when the user blanked the optional input without
//     tripping `z.url()`/`z.email()` format rules.
//
// XSS posture: Zod does not HTML-escape — it only shape-validates. The
// email-body templating layer (`lib/email/templates.ts`) is responsible for
// escaping every interpolated user value. Defense in depth, per CLAUDE.md §5.
// ============================================================================

import { z } from "zod";
import {
  NAME_MAX,
  EMAIL_MAX,
  COMPANY_MAX,
  WEBSITE_MAX,
  PHONE_MAX,
  GOALS_MAX,
  MESSAGE_MAX,
  HONEYPOT_MAX,
} from "@/lib/forms/schemas";

/**
 * Optional URL — accepts either an empty string (user left it blank) or a
 * well-formed URL. The cap is applied via `.max(WEBSITE_MAX)` on the URL
 * branch; the empty-string branch is intrinsically zero-length.
 *
 * Returns a discriminated union under the hood. Both branches yield `string`
 * so downstream consumers don't need to narrow.
 */
const optionalWebsite = z.union([
  z.literal(""),
  z.url({ message: "Enter a valid URL (https://example.com)" }).max(WEBSITE_MAX, {
    message: `Website must be ${WEBSITE_MAX} characters or fewer`,
  }),
]);

/**
 * Optional phone — light-touch validation. We deliberately do NOT enforce a
 * strict E.164 regex here because users in the US write phone numbers many
 * ways ("(909) 601-1475", "909.601.1475", "9096011475", "+1 909 601 1475").
 * Length cap + a permissive character set is what we check; the inbox owner
 * resolves ambiguity manually.
 */
const optionalPhone = z.union([
  z.literal(""),
  z
    .string()
    .trim()
    .min(7, { message: "Phone number looks too short" })
    .max(PHONE_MAX, { message: `Phone must be ${PHONE_MAX} characters or fewer` })
    .regex(/^[0-9 +().\-]+$/, {
      message: "Phone may contain digits, spaces, +, (), -, . only",
    }),
]);

/**
 * Honeypot — `_hp` field is the bot trap. Schema permits any short string OR
 * undefined; the handler checks for NON-EMPTY post-parse and silent-rejects
 * (200 OK with no email send) so bots get no feedback.
 *
 * Capped at HONEYPOT_MAX to reject pathologically large submissions early.
 */
const honeypot = z.string().max(HONEYPOT_MAX).optional();

/**
 * Free Audit form payload — schema mirrors `FreeAuditPayload` from `schemas.ts`.
 *
 * `name` and `goals` are required + trimmed-min-1 (whitespace-only rejected).
 * `email` uses Zod v4's `z.email()` top-level format helper, capped at
 * EMAIL_MAX (RFC 5321 effective max).
 * `company` and `website` are optional. `company` becomes `""` if blank.
 */
export const FreeAuditSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Name is required" })
    .max(NAME_MAX, { message: `Name must be ${NAME_MAX} characters or fewer` }),
  email: z
    .email({ message: "Enter a valid email address" })
    .max(EMAIL_MAX, { message: `Email must be ${EMAIL_MAX} characters or fewer` }),
  company: z
    .string()
    .max(COMPANY_MAX, {
      message: `Company must be ${COMPANY_MAX} characters or fewer`,
    })
    .optional(),
  website: optionalWebsite.optional(),
  goals: z
    .string()
    .trim()
    .min(1, { message: "Tell us a bit about your goals" })
    .max(GOALS_MAX, { message: `Goals must be ${GOALS_MAX} characters or fewer` }),
  _hp: honeypot,
});

/**
 * Contact form payload — schema mirrors `ContactPayload` from `schemas.ts`.
 *
 * `name`, `email`, and `message` are required. `phone` is optional with a
 * permissive character set (see `optionalPhone` above for rationale).
 */
export const ContactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Name is required" })
    .max(NAME_MAX, { message: `Name must be ${NAME_MAX} characters or fewer` }),
  email: z
    .email({ message: "Enter a valid email address" })
    .max(EMAIL_MAX, { message: `Email must be ${EMAIL_MAX} characters or fewer` }),
  phone: optionalPhone.optional(),
  message: z
    .string()
    .trim()
    .min(1, { message: "Message is required" })
    .max(MESSAGE_MAX, {
      message: `Message must be ${MESSAGE_MAX} characters or fewer`,
    }),
  _hp: honeypot,
});

// ---------------------------------------------------------------------------
// Inferred types — handlers use these as the post-validation payload shape.
// These will be assignable to/from the contract types in `schemas.ts`.
// ---------------------------------------------------------------------------

export type FreeAuditInput = z.infer<typeof FreeAuditSchema>;
export type ContactInput = z.infer<typeof ContactSchema>;

// ---------------------------------------------------------------------------
// Helper — flatten a ZodError into the `Record<string, string>` shape that
// `FormValidationErrorResponse.errors` expects.
//
// Strategy: take the FIRST issue for each top-level field path. Frontend
// renders one error per field, so additional issues for the same field are
// noise.
// ---------------------------------------------------------------------------

/**
 * Friendly fallback messages for the case where a required field is missing
 * entirely. Zod v4's default phrasing for `undefined` on a required string is
 * `"Invalid input: expected string, received undefined"` — accurate but
 * unfriendly for a public marketing form. We map by field name; anything not
 * in the table falls through to Zod's default message.
 */
const REQUIRED_MESSAGES: Record<string, string> = {
  name: "Name is required",
  email: "Enter a valid email address",
  goals: "Tell us a bit about your goals",
  message: "Message is required",
};

export function flattenZodErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    // Top-level field name (we don't have nested fields in this contract).
    const key = typeof issue.path[0] === "string" ? issue.path[0] : "_";
    if (out[key]) continue;

    // Required-field-missing case: Zod v4 reports `invalid_type` with the
    // default message `"Invalid input: expected string, received undefined"`
    // — accurate but unfriendly. Detect via the `received undefined` substring
    // (Zod v4's `input` property on the issue is optional and isn't always
    // attached in object parsing). Substitute our friendly per-field message.
    if (
      issue.code === "invalid_type" &&
      issue.message.includes("received undefined") &&
      REQUIRED_MESSAGES[key]
    ) {
      out[key] = REQUIRED_MESSAGES[key];
    } else {
      out[key] = issue.message;
    }
  }
  return out;
}
