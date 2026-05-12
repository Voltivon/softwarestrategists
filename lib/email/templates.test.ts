// ============================================================================
// Email template unit tests — focuses on the security-critical HTML-escape
// behaviour and the structural shape of subject / html / text bodies.
// ============================================================================

import { describe, it, expect } from "vitest";
import {
  freeAuditEmail,
  contactEmail,
  __testing,
} from "./templates";

describe("escapeHtml (internal)", () => {
  it("escapes the five OWASP-minimal HTML metacharacters", () => {
    expect(__testing.escapeHtml('<script>"&\'')).toBe(
      "&lt;script&gt;&quot;&amp;&#39;",
    );
  });

  it("escapes ampersands first so already-escaped entities are double-escaped (safe default)", () => {
    expect(__testing.escapeHtml("&amp;")).toBe("&amp;amp;");
  });
});

describe("freeAuditEmail", () => {
  it("includes the name in the subject and both bodies", () => {
    const rendered = freeAuditEmail({
      name: "Jane Doe",
      email: "jane@example.com",
      goals: "Test goals.",
    });
    expect(rendered.subject).toContain("Jane Doe");
    expect(rendered.html).toContain("Jane Doe");
    expect(rendered.text).toContain("Jane Doe");
  });

  it("HTML-escapes user input in the HTML body", () => {
    const rendered = freeAuditEmail({
      name: "<script>alert(1)</script>",
      email: "x@example.com",
      goals: "<img src=x onerror=alert(2)>",
    });
    expect(rendered.html).not.toContain("<script>");
    expect(rendered.html).toContain("&lt;script&gt;");
    expect(rendered.html).not.toContain("<img src=x onerror");
    expect(rendered.html).toContain("&lt;img src=x onerror");
  });

  it("renders the plain-text body without HTML markup", () => {
    const rendered = freeAuditEmail({
      name: "Jane",
      email: "jane@example.com",
      goals: "Goals here.",
    });
    expect(rendered.text).not.toContain("<html");
    expect(rendered.text).not.toContain("<body");
    expect(rendered.text).toContain("Goals here.");
  });

  it("renders em-dash placeholders for blank optional fields", () => {
    const rendered = freeAuditEmail({
      name: "Jane",
      email: "jane@example.com",
      goals: "Goals.",
    });
    expect(rendered.html).toContain("&mdash;");
  });
});

describe("contactEmail", () => {
  it("includes the name in the subject and both bodies", () => {
    const rendered = contactEmail({
      name: "John Smith",
      email: "john@example.com",
      message: "Hi there.",
    });
    expect(rendered.subject).toContain("John Smith");
    expect(rendered.html).toContain("John Smith");
    expect(rendered.text).toContain("John Smith");
  });

  it("HTML-escapes hostile message content", () => {
    const rendered = contactEmail({
      name: "X",
      email: "x@example.com",
      message: "<script>steal()</script>",
    });
    expect(rendered.html).not.toContain("<script>steal");
    expect(rendered.html).toContain("&lt;script&gt;steal()&lt;/script&gt;");
  });

  it("converts newlines to <br> in the HTML message body", () => {
    const rendered = contactEmail({
      name: "X",
      email: "x@example.com",
      message: "line one\nline two",
    });
    expect(rendered.html).toContain("line one<br>line two");
    // Plain text keeps the literal newline.
    expect(rendered.text).toContain("line one\nline two");
  });
});
