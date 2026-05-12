// ============================================================================
// PillarPageLayout — wrapper for the three Tier-2 pillar pages:
// /ai-automation, /local-seo, /full-service-marketing. Server-Component-safe.
//
// Composition:
//   <Breadcrumbs />  (no-op in Phase 1 — items.length <= 1 → renders nothing)
//   <hero>
//     <Tag/>          (optional eyebrow — e.g. "AI Automation")
//     <h1>{title}</h1>
//     <p>{dek}</p>
//   </hero>
//   <body>{children}</body>
//
// CTA + FAQ are NOT built into the layout — each pillar page composes those
// explicitly per the SEO brief (each pillar may vary its calls to action and
// FAQ list independently).
//
// Token-driven via PillarPageLayout.module.css — values resolve against the
// @theme block in app/globals.css. Geometric corner brackets and dot-grid
// texture preserve the legacy tech-forward vocabulary (see
// docs/notes/legacy-design-recon.md).
// ============================================================================

import * as React from "react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import styles from "./PillarPageLayout.module.css";

export type PillarPageLayoutProps = {
  /** The page's <h1> — keep ≤ 70 chars per CLAUDE.md §4 SEO checks. */
  title: string;
  /** One-sentence subhead under the H1. */
  dek: string;
  /** Optional eyebrow tag rendered above the H1 — e.g. "AI Automation". */
  tag?: string;
  /**
   * Breadcrumb items, root → leaf. Phase 1 pillar pages are one level deep
   * so this typically renders nothing (Breadcrumbs returns null for ≤1 item).
   * Wired now for Phase 2+ /<pillar>/<service> pages.
   */
  breadcrumbs?: { label: string; href: string }[];
  children: React.ReactNode;
};

export function PillarPageLayout({
  title,
  dek,
  tag,
  breadcrumbs,
  children,
}: PillarPageLayoutProps) {
  return (
    <main className={styles.layout}>
      {breadcrumbs && breadcrumbs.length > 1 ? (
        <div className={styles.crumbs}>
          <Breadcrumbs items={breadcrumbs} />
        </div>
      ) : null}

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          {tag ? <span className={styles.tag}>{tag}</span> : null}
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.dek}>{dek}</p>
        </div>
      </section>

      <div className={styles.body}>{children}</div>
    </main>
  );
}
