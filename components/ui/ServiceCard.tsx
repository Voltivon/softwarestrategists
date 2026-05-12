// ============================================================================
// ServiceCard — composition. Used on pillar pages (Tier 2) to enumerate Tier 3
// services that will ship in Phase 2+. Server-Component-safe.
//
// CRITICAL: Phase 1 ships WITHOUT an `href` prop. This is intentional and
// type-safe enforcement of the no-phase-leak rule (CLAUDE.md §0):
//   - Pillar pages reference future Tier 3 services as PLAIN TEXT ONLY.
//   - Linking to /<service> from a Phase 1 pillar would create dead links to
//     pages that don't exist yet — bad UX + bad for Google.
//
// When Phase 2 lands, this component grows an optional `href` prop and ships
// alongside the Tier 3 service pages. Until then, the absence of `href` in
// the type IS the phase guard.
// ============================================================================

import * as React from "react";
import { Card } from "./Card";

export type ServiceCardProps = {
  title: string;
  description: string;
  /**
   * Optional accent eyebrow above the title. Useful for grouping ("AI" /
   * "SEO" / "Marketing") on a single mixed-pillar page.
   */
  eyebrow?: string;
  className?: string;
};

export function ServiceCard({
  title,
  description,
  eyebrow,
  className,
}: ServiceCardProps) {
  return (
    <Card as="article" padding="md" className={className}>
      <div className="flex flex-col gap-3">
        {eyebrow ? (
          <span className="text-[0.625rem] font-semibold uppercase tracking-widest text-[var(--color-accent)]">
            {eyebrow}
          </span>
        ) : null}
        <h3 className="text-[length:var(--text-h4)] font-bold leading-tight text-[var(--color-fg)]">
          {title}
        </h3>
        <p className="text-sm text-[var(--color-muted)] leading-relaxed">
          {description}
        </p>
      </div>
    </Card>
  );
}
