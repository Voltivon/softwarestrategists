"use client";

// ============================================================================
// LeadFormClient — Client Component that handles form state, submission, and
// inline validation feedback for both the Free Audit and Contact lead-form
// variants.
//
// CRITICAL — submissions 404 until Step 6:
//   - The POST endpoints (`/api/free-audit`, `/api/contact`) DO NOT EXIST yet.
//   - Step 6 (Backend) wires the Route Handlers that consume the payload
//     contract in `lib/forms/schemas.ts` and validates with Zod.
//   - Until Step 6 lands, every submission gets a 404 and the form drops into
//     the "fallback" state (call us / email us). This is by design — the form
//     visually works for design review; live submissions wait for Backend.
//
// TODO(step-6): /api/free-audit and /api/contact not yet wired; submissions
//               404 by design. Remove this comment after Step 6 deploys.
//
// Validation posture:
//   - HTML5 `required` and `type="email"` are the only client-side validators.
//     Backend's Zod is the authoritative layer per CLAUDE.md §5.
//   - Per-field errors returned by Backend get rendered inline next to the
//     matching input via `aria-describedby`.
//
// Bot defense:
//   - Honeypot `_hp` field rendered off-canvas + `tabindex="-1"` +
//     `aria-hidden="true"`. Humans don't see it; bots auto-fill it.
//   - Backend rejects any submission with non-empty `_hp`.
//
// Same-origin POST + CSP `form-action 'self'` already allow this fetch.
// No new env vars, no external data sources.
// ============================================================================

import * as React from "react";
import { Button } from "./Button";
import {
  COMPANY_MAX,
  CONTACT_ENDPOINT,
  EMAIL_MAX,
  FREE_AUDIT_ENDPOINT,
  GOALS_MAX,
  HONEYPOT_MAX,
  MESSAGE_MAX,
  NAME_MAX,
  PHONE_MAX,
  WEBSITE_MAX,
  type ContactPayload,
  type FormResponse,
  type FreeAuditPayload,
} from "@/lib/forms/schemas";
import { BUSINESS } from "@/lib/business";
import styles from "./LeadForm.module.css";

type Variant = "free-audit" | "contact";

type Props = { variant: Variant };

type FieldErrors = Record<string, string | undefined>;
type Status = "idle" | "submitting" | "success" | "fallback";

export function LeadFormClient({ variant }: Props) {
  const [status, setStatus] = React.useState<Status>("idle");
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const formRef = React.useRef<HTMLFormElement>(null);

  const endpoint =
    variant === "free-audit" ? FREE_AUDIT_ENDPOINT : CONTACT_ENDPOINT;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setErrors({});
    setStatus("submitting");

    const form = e.currentTarget;
    const fd = new FormData(form);

    // Construct the typed payload. FormData entries are FormDataEntryValue
    // (string | File) — coerce to string and trim for hygiene.
    const text = (k: string) => (fd.get(k) ?? "").toString().trim();

    const payload =
      variant === "free-audit"
        ? ({
            name: text("name"),
            email: text("email"),
            company: text("company") || undefined,
            website: text("website") || undefined,
            goals: text("goals"),
            _hp: text("_hp") || undefined,
          } satisfies FreeAuditPayload)
        : ({
            name: text("name"),
            email: text("email"),
            phone: text("phone") || undefined,
            message: text("message"),
            _hp: text("_hp") || undefined,
          } satisfies ContactPayload);

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      // Try to parse JSON; if Backend returns HTML (e.g. 404 page) we fall
      // through to the generic fallback panel.
      let body: FormResponse | null = null;
      try {
        body = (await res.json()) as FormResponse;
      } catch {
        body = null;
      }

      if (res.ok && body && body.ok === true) {
        setStatus("success");
        form.reset();
        return;
      }

      if (
        res.status === 400 &&
        body &&
        body.ok === false &&
        "errors" in body
      ) {
        setErrors(body.errors);
        setStatus("idle");
        return;
      }

      // 5xx, 404, 429, network — drop to the friendly fallback.
      setStatus("fallback");
    } catch {
      setStatus("fallback");
    }
  }

  if (status === "success") {
    return (
      <div className={styles.successPanel} role="status" aria-live="polite">
        <h3 className={styles.successTitle}>Thanks — message received.</h3>
        <p className={styles.successBody}>
          We&rsquo;ll be in touch within one business day. In the meantime,
          feel free to call us at{" "}
          <a href={`tel:${BUSINESS.telephone}`}>
            {BUSINESS.telephoneDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <>
      {status === "fallback" ? (
        <div className={styles.fallbackPanel} role="alert">
          The form is temporarily unavailable. Please reach us by phone at{" "}
          <a href={`tel:${BUSINESS.telephone}`}>{BUSINESS.telephoneDisplay}</a>{" "}
          or email{" "}
          <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>.
        </div>
      ) : null}

      <form ref={formRef} className={styles.form} onSubmit={onSubmit} noValidate>
        {/* Honeypot — hidden field for bot detection. */}
        <div className={styles.honeypot} aria-hidden="true">
          <label>
            Do not fill in this field.
            <input
              type="text"
              name="_hp"
              tabIndex={-1}
              autoComplete="off"
              maxLength={HONEYPOT_MAX}
            />
          </label>
        </div>

        <div className={styles.row2}>
          <Field
            id="lf-name"
            label="Your name"
            name="name"
            type="text"
            required
            autoComplete="name"
            maxLength={NAME_MAX}
            error={errors.name}
          />
          <Field
            id="lf-email"
            label="Email"
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={EMAIL_MAX}
            error={errors.email}
          />
        </div>

        {variant === "free-audit" ? (
          <div className={styles.row2}>
            <Field
              id="lf-company"
              label="Company"
              name="company"
              type="text"
              autoComplete="organization"
              maxLength={COMPANY_MAX}
              error={errors.company}
            />
            <Field
              id="lf-website"
              label="Website"
              name="website"
              type="url"
              autoComplete="url"
              maxLength={WEBSITE_MAX}
              placeholder="https://"
              error={errors.website}
            />
          </div>
        ) : (
          <Field
            id="lf-phone"
            label="Phone (optional)"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={PHONE_MAX}
            error={errors.phone}
          />
        )}

        {variant === "free-audit" ? (
          <TextareaField
            id="lf-goals"
            label="What are you hoping to improve?"
            name="goals"
            required
            maxLength={GOALS_MAX}
            placeholder="Roughly what does the business do, and what one thing are you trying to grow?"
            error={errors.goals}
          />
        ) : (
          <TextareaField
            id="lf-message"
            label="Message"
            name="message"
            required
            maxLength={MESSAGE_MAX}
            placeholder="Tell us a little about what you&rsquo;re working on."
            error={errors.message}
          />
        )}

        <div className={styles.submitRow}>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? (
              <>
                <span className={styles.spinner} aria-hidden="true" />
                Sending...
              </>
            ) : variant === "free-audit" ? (
              // Step 7 dispatch (Frontend) locks this exact label — the page
              // body advertises "Send my free audit request" near the form.
              "Send my free audit request"
            ) : (
              "Send message"
            )}
          </Button>
          <p className={styles.helper}>
            We reply within one business day. No spam, ever.
          </p>
        </div>
      </form>
    </>
  );
}

// ---------------------------------------------------------------------------
// Internal field primitives — keep the JSX above readable.
// ---------------------------------------------------------------------------

type FieldProps = {
  id: string;
  label: string;
  name: string;
  type: "text" | "email" | "tel" | "url";
  required?: boolean;
  autoComplete?: string;
  maxLength?: number;
  placeholder?: string;
  error?: string;
};

function Field({
  id,
  label,
  name,
  type,
  required,
  autoComplete,
  maxLength,
  placeholder,
  error,
}: FieldProps) {
  const errId = error ? `${id}-err` : undefined;
  return (
    <label htmlFor={id} className={styles.label}>
      <span>
        {label}
        {required ? <span className={styles.required}>*</span> : null}
      </span>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        maxLength={maxLength}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={errId}
        className={`${styles.input} ${error ? styles.inputError : ""}`}
      />
      {error ? (
        <span id={errId} className={styles.errorMessage} role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}

type TextareaFieldProps = {
  id: string;
  label: string;
  name: string;
  required?: boolean;
  maxLength?: number;
  placeholder?: string;
  error?: string;
};

function TextareaField({
  id,
  label,
  name,
  required,
  maxLength,
  placeholder,
  error,
}: TextareaFieldProps) {
  const errId = error ? `${id}-err` : undefined;
  return (
    <label htmlFor={id} className={styles.label}>
      <span>
        {label}
        {required ? <span className={styles.required}>*</span> : null}
      </span>
      <textarea
        id={id}
        name={name}
        required={required}
        maxLength={maxLength}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={errId}
        className={`${styles.textarea} ${error ? styles.inputError : ""}`}
        rows={5}
      />
      {error ? (
        <span id={errId} className={styles.errorMessage} role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}
