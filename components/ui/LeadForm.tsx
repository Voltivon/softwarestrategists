// ============================================================================
// LeadForm — Server Component shell. Renders the variant-specific Client
// Component (`LeadFormClient`). Kept as a separate Server export so pages can
// import `<LeadForm variant="…">` without leaking a "use client" boundary all
// the way up the tree.
//
// Step 6 coordination (Backend):
//   - Payload contract lives in lib/forms/schemas.ts (single source of truth).
//   - Endpoints: POST /api/free-audit and POST /api/contact.
//   - Until Step 6 lands, submissions 404 → form drops into the fallback panel
//     (call us / email us). See LeadFormClient header.
//
// Pentest notes (CLAUDE.md §5):
//   - Honeypot field + Backend Zod + Backend rate-limit form the defense stack.
//   - CSP `form-action 'self'` already permits same-origin POST.
//   - No env-var reads in this layer; no client-side secret material.
// ============================================================================

import * as React from "react";
import { LeadFormClient } from "./LeadFormClient";

export type LeadFormProps = {
  variant: "free-audit" | "contact";
};

export function LeadForm({ variant }: LeadFormProps) {
  return <LeadFormClient variant={variant} />;
}
