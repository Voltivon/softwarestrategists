// ============================================================================
// PricingCard — composition. Used on /standard-plan and /premium-plan
// (Phase 1 Step 7). Server-Component-safe.
//
// Inclusion bullets are passed by the page; per the plan they FLAGGED FOR
// HUMAN CEO REVIEW before publishing (CLAUDE.md §0 + Steps 7-8 plan). This
// component does not validate the bullet list — page-level responsibility.
//
// Token-driven via Tailwind arbitrary-value classes referencing @theme.
// `featured` true adds a neon-accent left edge + "Most Popular" Tag.
// ============================================================================

import * as React from "react";
import { Button } from "./Button";
import { Tag } from "./Tag";

export type PricingCardProps = {
  /** Plan name — e.g. "Standard" or "Premium". */
  name: string;
  /** Display price — e.g. "$1,500". Caller formats the currency. */
  price: string;
  /** Trailing unit — e.g. "/mo" or "/project". */
  priceUnit: string;
  /** One-sentence positioning blurb under the price. */
  description: string;
  /**
   * Inclusion bullets. HUMAN-CEO-REVIEW gate applies at the page level — this
   * component renders the list as-given.
   */
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
  /** Renders a "Most Popular" tag + neon accent edge. */
  featured?: boolean;
  /** Optional eyebrow tag — e.g. "ENTRY LEVEL". */
  eyebrow?: string;
  className?: string;
};

function CheckGlyph() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center justify-center w-4 h-4 mt-0.5 flex-shrink-0 text-[var(--color-accent)]"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path
          d="M2.5 7.5 L5.5 10.5 L11.5 3.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
    </span>
  );
}

export function PricingCard({
  name,
  price,
  priceUnit,
  description,
  bullets,
  ctaLabel,
  ctaHref,
  featured = false,
  eyebrow,
  className,
}: PricingCardProps) {
  const wrap =
    "relative flex flex-col gap-6 p-6 sm:p-8 " +
    "border bg-[var(--color-surface)] text-[var(--color-fg)] " +
    "transition-colors duration-200";
  const edge = featured
    ? "border-[var(--color-accent)] border-l-4 border-l-[var(--color-accent)]"
    : "border-[var(--color-border)]";

  return (
    <article
      className={[wrap, edge, className].filter(Boolean).join(" ")}
      aria-label={`${name} plan`}
    >
      {featured ? (
        <div className="absolute top-4 right-4">
          <Tag variant="accent" size="sm">
            Most popular
          </Tag>
        </div>
      ) : null}

      <header className="flex flex-col gap-3">
        {eyebrow ? <Tag variant="default" size="sm">{eyebrow}</Tag> : null}
        <h3 className="text-[length:var(--text-h3)] font-bold leading-tight">
          {name}
        </h3>
        <div className="flex items-baseline gap-1 flex-wrap">
          <span className="text-[length:var(--text-h2)] font-bold leading-none">
            {price}
          </span>
          <span className="text-base font-semibold text-[var(--color-muted)]">
            {priceUnit}
          </span>
        </div>
        <p className="text-sm text-[var(--color-muted)] leading-relaxed max-w-prose">
          {description}
        </p>
      </header>

      <ul className="flex flex-col gap-3 list-none p-0 m-0">
        {bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-3 text-sm leading-relaxed">
            <CheckGlyph />
            <span className="text-[var(--color-fg)]">{bullet}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-2">
        <Button
          href={ctaHref}
          variant={featured ? "primary" : "secondary"}
          size="lg"
          className="w-full"
        >
          {ctaLabel}
        </Button>
      </div>
    </article>
  );
}
