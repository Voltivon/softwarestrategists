// ============================================================================
// Email body templates — HTML + plain-text variants for the two form variants.
//
// SECURITY POSTURE
// ----------------
// Every user-supplied value is HTML-escaped before interpolation into the
// HTML template. Even though the inbox is our own, an attacker who injects
// `<script>` or `<img onerror=...>` could:
//   1. Render hostile content in our admin's mail client
//   2. Trigger image-tracking pixels if rendered
//   3. Exfiltrate via crafted form-action URLs in HTML emails
//
// Plain-text bodies do NOT need escaping (they aren't rendered as markup),
// but newlines are normalised to `\n` so Resend doesn't double-encode them.
//
// No third-party HTML-escape library — `escapeHtml` is a tight inline
// implementation. Zero attack surface beyond what we wrote.
// ============================================================================

import type {
  FreeAuditPayload,
  ContactPayload,
} from "@/lib/forms/schemas";

/**
 * Escape the five characters that have meaning in HTML / HTML attribute
 * contexts. This is the OWASP-recommended minimal escape set for HTML body
 * text (the broader set including `/` is for attribute values; we don't
 * interpolate user input into attribute positions in these templates).
 */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Normalize whitespace in plain-text bodies so Resend doesn't strip blank
 * lines and so CRLF/LF differences across platforms produce the same email.
 */
function normalizeText(value: string): string {
  return value.replace(/\r\n/g, "\n");
}

/** Shared rendered-email shape — passed straight to `sendEmail`. */
export type RenderedEmail = {
  subject: string;
  html: string;
  text: string;
};

// ---------------------------------------------------------------------------
// Free Audit template
// ---------------------------------------------------------------------------

export function freeAuditEmail(payload: FreeAuditPayload): RenderedEmail {
  const safe = {
    name: escapeHtml(payload.name),
    email: escapeHtml(payload.email),
    company: escapeHtml(payload.company ?? ""),
    website: escapeHtml(payload.website ?? ""),
    goals: escapeHtml(payload.goals).replace(/\n/g, "<br>"),
  };

  // Subjects show the escaped name. Resend's subject field is plain text in
  // the SMTP header — escaping is belt-and-braces for any inbox that renders
  // HTML in folder previews.
  const subject = `New free-audit request — ${safe.name}`;

  const html = `<!doctype html>
<html><body style="font-family:system-ui,-apple-system,sans-serif;color:#000;background:#fff;line-height:1.5;">
  <h1 style="font-size:20px;margin:0 0 16px;">New free-audit request</h1>
  <table cellpadding="6" style="border-collapse:collapse;">
    <tr><td><strong>Name</strong></td><td>${safe.name}</td></tr>
    <tr><td><strong>Email</strong></td><td>${safe.email}</td></tr>
    <tr><td><strong>Company</strong></td><td>${safe.company || "&mdash;"}</td></tr>
    <tr><td><strong>Website</strong></td><td>${safe.website || "&mdash;"}</td></tr>
    <tr><td valign="top"><strong>Goals</strong></td><td>${safe.goals}</td></tr>
  </table>
</body></html>`;

  const text = normalizeText(
    [
      "New free-audit request",
      "",
      `Name:    ${payload.name}`,
      `Email:   ${payload.email}`,
      `Company: ${payload.company || "-"}`,
      `Website: ${payload.website || "-"}`,
      "",
      "Goals:",
      payload.goals,
    ].join("\n"),
  );

  return { subject, html, text };
}

// ---------------------------------------------------------------------------
// Contact template
// ---------------------------------------------------------------------------

export function contactEmail(payload: ContactPayload): RenderedEmail {
  const safe = {
    name: escapeHtml(payload.name),
    email: escapeHtml(payload.email),
    phone: escapeHtml(payload.phone ?? ""),
    message: escapeHtml(payload.message).replace(/\n/g, "<br>"),
  };

  const subject = `New contact form submission — ${safe.name}`;

  const html = `<!doctype html>
<html><body style="font-family:system-ui,-apple-system,sans-serif;color:#000;background:#fff;line-height:1.5;">
  <h1 style="font-size:20px;margin:0 0 16px;">New contact form submission</h1>
  <table cellpadding="6" style="border-collapse:collapse;">
    <tr><td><strong>Name</strong></td><td>${safe.name}</td></tr>
    <tr><td><strong>Email</strong></td><td>${safe.email}</td></tr>
    <tr><td><strong>Phone</strong></td><td>${safe.phone || "&mdash;"}</td></tr>
    <tr><td valign="top"><strong>Message</strong></td><td>${safe.message}</td></tr>
  </table>
</body></html>`;

  const text = normalizeText(
    [
      "New contact form submission",
      "",
      `Name:  ${payload.name}`,
      `Email: ${payload.email}`,
      `Phone: ${payload.phone || "-"}`,
      "",
      "Message:",
      payload.message,
    ].join("\n"),
  );

  return { subject, html, text };
}

// Internal export for tests — verifies the escape function in isolation.
export const __testing = { escapeHtml };
