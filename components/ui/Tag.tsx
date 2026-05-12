// ============================================================================
// Tag — atom. Small pill-shaped label used for eyebrows ("AI Automation"),
// section numbers, "Most Popular" badges, etc. Server-Component-safe.
//
// Variants:
//   - default = muted border + muted text (neutral eyebrow)
//   - accent  = neon-green border + neon text (emphatic eyebrow)
//
// Both variants use uppercase tracked microcopy — matches the legacy
// brutalist eyebrow vocabulary (see docs/notes/legacy-design-recon.md).
// Tokens via Tailwind arbitrary-value classes referencing @theme variables.
// ============================================================================

import * as React from "react";

type TagVariant = "default" | "accent";
type TagSize = "sm" | "md";

export type TagProps = {
  variant?: TagVariant;
  size?: TagSize;
  className?: string;
  children: React.ReactNode;
};

const BASE =
  "inline-flex items-center font-semibold uppercase tracking-wider " +
  "border whitespace-nowrap select-none";

const VARIANT: Record<TagVariant, string> = {
  default:
    "border-[var(--color-border)] text-[var(--color-muted)] bg-transparent",
  accent:
    "border-[var(--color-accent)] text-[var(--color-accent)] bg-transparent",
};

const SIZE: Record<TagSize, string> = {
  sm: "text-[0.625rem] px-2 py-0.5",
  md: "text-[0.6875rem] px-2.5 py-1",
};

export function Tag({
  variant = "default",
  size = "md",
  className,
  children,
}: TagProps) {
  const cls = [BASE, VARIANT[variant], SIZE[size], className]
    .filter(Boolean)
    .join(" ");
  return <span className={cls}>{children}</span>;
}
