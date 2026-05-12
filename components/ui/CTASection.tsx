// ============================================================================
// CTASection — composition. Used at the bottom of pillar pages and the home
// page (Phase 1 Steps 7-8). Headline + optional subhead + primary Button.
// Server-Component-safe.
//
// Two variants:
//   - "boxed" — bordered card, neon-accent left edge, used as a standalone block
//   - "flush" — no border, just generous vertical spacing, blends into a section
//
// Tokens via Tailwind arbitrary-value classes. Headline uses the h2 ramp so
// the CTA visually sits at the same hierarchy as a section heading.
// ============================================================================

import * as React from "react";
import { Button } from "./Button";

type CTAVariant = "boxed" | "flush";

export type CTASectionProps = {
  headline: string;
  subhead?: string;
  ctaLabel: string;
  ctaHref: string;
  variant?: CTAVariant;
  className?: string;
  /** Optional `id` so a page-level anchor can scroll to the CTA section. */
  id?: string;
};

export function CTASection({
  headline,
  subhead,
  ctaLabel,
  ctaHref,
  variant = "boxed",
  className,
  id,
}: CTASectionProps) {
  const wrapClasses =
    variant === "boxed"
      ? "border border-[var(--color-border)] border-l-4 border-l-[var(--color-accent)] " +
        "bg-[var(--color-surface)] p-6 sm:p-10"
      : "py-12 sm:py-16";

  return (
    <section
      id={id}
      className={[wrapClasses, className].filter(Boolean).join(" ")}
    >
      <div className="flex flex-col gap-4 sm:gap-5 max-w-prose">
        <h2 className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)]">
          {headline}
        </h2>
        {subhead ? (
          <p className="text-base sm:text-lg text-[var(--color-muted)] leading-relaxed">
            {subhead}
          </p>
        ) : null}
        <div className="mt-2">
          <Button href={ctaHref} variant="primary" size="lg">
            {ctaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
