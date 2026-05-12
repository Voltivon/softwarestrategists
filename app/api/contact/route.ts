// ============================================================================
// POST /api/contact — submission target for `<LeadForm variant="contact" />`.
//
// Thin shim over `makeFormHandler` — keeps both routes uniform. See
// `lib/api/handle-form.ts` for the security-critical control flow.
// ============================================================================

import { makeFormHandler, methodNotAllowed } from "@/lib/api/handle-form";
import { ContactSchema } from "@/lib/forms/validation";
import { contactEmail } from "@/lib/email/templates";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = makeFormHandler({
  routeName: "/api/contact",
  schema: ContactSchema,
  buildEmail: contactEmail,
});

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
