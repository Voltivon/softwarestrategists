// ============================================================================
// Zod validation schema unit tests — TDD lockfile against the payload contract
// in `lib/forms/schemas.ts`.
// ============================================================================

import { describe, it, expect } from "vitest";
import {
  FreeAuditSchema,
  ContactSchema,
  flattenZodErrors,
} from "./validation";
import { NAME_MAX, EMAIL_MAX, GOALS_MAX, MESSAGE_MAX } from "./schemas";

describe("FreeAuditSchema", () => {
  const valid = {
    name: "Jane Doe",
    email: "jane@example.com",
    goals: "Improve organic traffic.",
  };

  it("accepts a minimal valid payload", () => {
    const out = FreeAuditSchema.safeParse(valid);
    expect(out.success).toBe(true);
  });

  it("accepts a payload with all optional fields populated", () => {
    const out = FreeAuditSchema.safeParse({
      ...valid,
      company: "Acme Inc",
      website: "https://acme.example.com",
    });
    expect(out.success).toBe(true);
  });

  it("accepts an empty-string website (user blanked the optional field)", () => {
    const out = FreeAuditSchema.safeParse({ ...valid, website: "" });
    expect(out.success).toBe(true);
  });

  it("rejects an invalid email format", () => {
    const out = FreeAuditSchema.safeParse({ ...valid, email: "not-an-email" });
    expect(out.success).toBe(false);
  });

  it("rejects a name that exceeds NAME_MAX", () => {
    const out = FreeAuditSchema.safeParse({
      ...valid,
      name: "x".repeat(NAME_MAX + 1),
    });
    expect(out.success).toBe(false);
  });

  it("rejects an email that exceeds EMAIL_MAX", () => {
    const long = "a".repeat(EMAIL_MAX) + "@example.com";
    const out = FreeAuditSchema.safeParse({ ...valid, email: long });
    expect(out.success).toBe(false);
  });

  it("rejects goals that exceed GOALS_MAX", () => {
    const out = FreeAuditSchema.safeParse({
      ...valid,
      goals: "x".repeat(GOALS_MAX + 1),
    });
    expect(out.success).toBe(false);
  });

  it("rejects whitespace-only name", () => {
    const out = FreeAuditSchema.safeParse({ ...valid, name: "    " });
    expect(out.success).toBe(false);
  });

  it("rejects an invalid website URL", () => {
    const out = FreeAuditSchema.safeParse({ ...valid, website: "not a url" });
    expect(out.success).toBe(false);
  });

  it("tolerates a populated _hp (honeypot logic handled by the handler)", () => {
    // Schema does not gate on `_hp`; it accepts any short string. The
    // route handler performs the silent rejection AFTER successful parse.
    const out = FreeAuditSchema.safeParse({ ...valid, _hp: "spam" });
    expect(out.success).toBe(true);
  });
});

describe("ContactSchema", () => {
  const valid = {
    name: "John Smith",
    email: "john@example.com",
    message: "Interested in your services.",
  };

  it("accepts a minimal valid payload", () => {
    expect(ContactSchema.safeParse(valid).success).toBe(true);
  });

  it("accepts an empty-string phone", () => {
    expect(ContactSchema.safeParse({ ...valid, phone: "" }).success).toBe(true);
  });

  it("accepts a permissive phone format", () => {
    expect(
      ContactSchema.safeParse({ ...valid, phone: "(909) 601-1475" }).success,
    ).toBe(true);
    expect(
      ContactSchema.safeParse({ ...valid, phone: "+1-909-601-1475" }).success,
    ).toBe(true);
  });

  it("rejects phone with letters", () => {
    expect(
      ContactSchema.safeParse({ ...valid, phone: "909-CALL-NOW" }).success,
    ).toBe(false);
  });

  it("rejects a message that exceeds MESSAGE_MAX", () => {
    const out = ContactSchema.safeParse({
      ...valid,
      message: "x".repeat(MESSAGE_MAX + 1),
    });
    expect(out.success).toBe(false);
  });
});

describe("flattenZodErrors", () => {
  it("returns one error per top-level field", () => {
    const result = FreeAuditSchema.safeParse({
      name: "",
      email: "not-an-email",
      goals: "",
    });
    expect(result.success).toBe(false);
    if (result.success) return;
    const flat = flattenZodErrors(result.error);
    expect(typeof flat.name).toBe("string");
    expect(typeof flat.email).toBe("string");
    expect(typeof flat.goals).toBe("string");
  });

  it("substitutes friendly messages when required fields are entirely missing", () => {
    // Empty object — every required field reports `invalid_type` with
    // input=undefined. Friendly mapping should kick in for name + goals
    // and the email check.
    const result = FreeAuditSchema.safeParse({});
    expect(result.success).toBe(false);
    if (result.success) return;
    const flat = flattenZodErrors(result.error);
    expect(flat.name).toBe("Name is required");
    expect(flat.goals).toBe("Tell us a bit about your goals");
    // email maps to the same enter-valid-email message (works for both
    // missing-entirely and badly-formatted cases).
    expect(flat.email).toBe("Enter a valid email address");
  });

  it("does NOT leak Zod's verbose default `expected string, received undefined` phrasing", () => {
    const result = FreeAuditSchema.safeParse({});
    if (result.success) return;
    const flat = flattenZodErrors(result.error);
    for (const msg of Object.values(flat)) {
      expect(msg).not.toContain("expected string");
      expect(msg).not.toContain("received undefined");
    }
  });
});
