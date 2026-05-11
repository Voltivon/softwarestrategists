// ============================================================================
// Header — global site chrome. Rendered once by app/layout.tsx; every page
// inherits it. Server Component shell + a thin Client Component (MobileMenu)
// for the hamburger overlay below the 768px breakpoint.
//
// Legacy reference: see docs/notes/legacy-design-recon.md. TL;DR — sticky,
// grid `auto 1fr auto` (brand / nav / CTA), uppercase tracked nav links,
// rotated diamond brand mark, neon-green CTA chip with arrow glyph. We
// substitute Poppins 600 + uppercase + letter-spacing for the legacy
// JetBrains-Mono nav links (CLAUDE.md §0 — Poppins only).
//
// Nav source: lib/page-registry.ts filtered to `tier <= 2 && shipped`,
// minus the exclusion set (home, privacy/terms, free audit — CTA gets the
// Free Audit slot). This is the first real consumer of the registry beyond
// app/sitemap.ts, so it doubles as a smoke test of the registry contract.
//
// No new dependencies (CLAUDE.md §0 + Step 4 plan). Hamburger glyph is an
// inline SVG; logo mark is an inline SVG. Sticky positioning depends on
// `overflow-x: clip` on <body> (globals.css:49 — Websmith lesson, §10).
// ============================================================================

import Link from "next/link";
import { PAGES } from "@/lib/page-registry";
import { MobileMenu } from "./MobileMenu";
import styles from "./Header.module.css";

// Slugs that DO NOT appear in primary nav. Plan §Hard-constraints.
//   /            — the wordmark is already the home link
//   /privacy-policy, /terms — legal, live in footer only
//   /free-audit  — the CTA button slot
const PRIMARY_NAV_EXCLUDED: ReadonlySet<string> = new Set([
  "/",
  "/privacy-policy",
  "/terms",
  "/free-audit",
]);

const primaryNav = PAGES.filter(
  (p) => p.shipped && p.tier <= 2 && !PRIMARY_NAV_EXCLUDED.has(p.slug),
);

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        {/* Brand — wordmark + diamond mark links home. */}
        <Link href="/" className={styles.brand} aria-label="SoftwareStrategists — home">
          <span aria-hidden="true" className={styles.brandMark} />
          <span className={styles.brandWord}>
            Software<span className={styles.brandAccent}>Strategists</span>
          </span>
        </Link>

        {/* Primary nav — desktop. <640px hides via CSS; MobileMenu takes over. */}
        <nav aria-label="Primary" className={styles.nav}>
          <ul className={styles.navList}>
            {primaryNav.map((page) => (
              <li key={page.slug}>
                <Link href={page.slug} className={styles.navLink}>
                  {page.navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA — desktop. Locked to /free-audit per plan. */}
        <Link href="/free-audit" className={styles.cta}>
          <span>Free audit</span>
          <span aria-hidden="true" className={styles.ctaArrow}>
            →
          </span>
        </Link>

        {/* Hamburger toggle + slide-out panel — mobile only. */}
        <MobileMenu links={primaryNav.map((p) => ({ slug: p.slug, navLabel: p.navLabel }))} />
      </div>
    </header>
  );
}
