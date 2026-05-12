// ============================================================================
// POST /api/free-audit — submission target for `<LeadForm variant="free-audit" />`.
//
// Thin shim over `makeFormHandler` — keeps both routes uniform. See
// `lib/api/handle-form.ts` for the security-critical control flow.
// ============================================================================

import { makeFormHandler, methodNotAllowed } from "@/lib/api/handle-form";
import { FreeAuditSchema } from "@/lib/forms/validation";
import { freeAuditEmail } from "@/lib/email/templates";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = makeFormHandler({
  routeName: "/api/free-audit",
  schema: FreeAuditSchema,
  buildEmail: freeAuditEmail,
});

// Method gating — every non-POST verb gets a 405 with an `Allow: POST` header.
export async function GET() {
  return methodNotAllowed();
}
export async function PUT() {
  return methodNotAllowed();
}
export async function DELETE() {
  return methodNotAllowed();
}
export async function PATCH() {
  return methodNotAllowed();
}
