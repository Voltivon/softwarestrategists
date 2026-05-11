// ============================================================================
// Footer — global site chrome. Rendered once by app/layout.tsx; every page
// inherits it. Server Component (no client interactivity).
//
// Legacy reference: docs/notes/legacy-design-recon.md. Visual rhythm matches
// legacy 4-column footer (brand | pages | services | get-in-touch) but with
// a fuller NAP block (city/state line, 5-city service-area list, GBP link)
// per CLAUDE.md §0 + Phase 1 Step 4 plan §Deliverable-4.
//
// CRITICAL: zero hard-coded NAP strings. Phone / email / city / region /
// service-area / GBP URL ALL source from lib/business.ts. The Step 4
// verification gate greps for the locked phone and email literals; both must
// appear ONLY in lib/business.ts. See CLAUDE.md §0 for the locked values.
//
// LocalBusiness JSON-LD is NOT emitted here — that's reserved for
// /contact's page-level mount (per page-registry.ts:78). Organization
// JSON-LD ships site-wide via app/layout.tsx, not the Footer.
//
// Cookie consent: placeholder comment only per AI CEO call #1 in the plan.
// No UI ships until a consent management decision lands in Step 7+.
// ============================================================================

import Link from "next/link";
import { BUSINESS } from "@/lib/business";
import { PAGES } from "@/lib/page-registry";
import styles from "./Footer.module.css";

// Footer nav links — same Tier 1-2 shipped registry slice the Header uses,
// minus Free Audit (gets its own visual emphasis) but PLUS Home. Privacy
// and Terms live in their own Legal column.
const FOOTER_NAV_EXCLUDED: ReadonlySet<string> = new Set([
  "/privacy-policy",
  "/terms",
  "/free-audit",
]);

const footerNav = PAGES.filter(
  (p) => p.shipped && p.tier <= 2 && !FOOTER_NAV_EXCLUDED.has(p.slug),
);

const legalNav = PAGES.filter(
  (p) => p.shipped && (p.slug === "/privacy-policy" || p.slug === "/terms"),
);

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          {/* Column 1 — brand + NAP */}
          <div className={styles.col}>
            <Link
              href="/"
              className={styles.brand}
              aria-label={`${BUSINESS.name} — home`}
            >
              <span aria-hidden="true" className={styles.brandMark} />
              <span className={styles.brandWord}>
                Software
                <span className={styles.brandAccent}>Strategists</span>
              </span>
            </Link>

            <p className={styles.tagline}>
              Marketing &amp; AI automation for service businesses across the
              Inland Empire.
            </p>

            <address className={styles.nap}>
              <span className={styles.napLine}>
                {BUSINESS.address.addressLocality},{" "}
                {BUSINESS.address.addressRegion}
              </span>
              <a
                href={`tel:${BUSINESS.telephone}`}
                className={styles.napLink}
              >
                {BUSINESS.telephoneDisplay}
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className={styles.napLink}
              >
                {BUSINESS.email}
              </a>
            </address>
          </div>

          {/* Column 2 — primary nav (registry-driven) */}
          <div className={styles.col}>
            <h2 className={styles.colHeading}>Site</h2>
            <ul className={styles.linkList}>
              {footerNav.map((page) => (
                <li key={page.slug}>
                  <Link href={page.slug} className={styles.link}>
                    {page.navLabel}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/free-audit" className={styles.linkAccent}>
                  Free audit
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 — service area */}
          <div className={styles.col}>
            <h2 className={styles.colHeading}>Service area</h2>
            <ul className={styles.linkList}>
              {BUSINESS.serviceArea.map((city) => (
                <li key={city} className={styles.cityRow}>
                  {city}
                </li>
              ))}
            </ul>
            <a
              href={BUSINESS.gbpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.gbpLink}
            >
              View Google profile{" "}
              <span aria-hidden="true" className={styles.extArrow}>
                ↗
              </span>
            </a>
          </div>

          {/* Column 4 — legal */}
          <div className={styles.col}>
            <h2 className={styles.colHeading}>Legal</h2>
            <ul className={styles.linkList}>
              {legalNav.map((page) => (
                <li key={page.slug}>
                  <Link href={page.slug} className={styles.link}>
                    {page.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
            {/* TODO(consent): cookie notice goes here. Deferred to Step 7+
                pending CMP decision (AI CEO call #1 in Step 4 plan). */}
          </div>
        </div>

        <div className={styles.bottom}>
          <span>
            © {year} {BUSINESS.name}. All rights reserved.
          </span>
          <span className={styles.bottomMeta}>
            Built in the Inland Empire
          </span>
        </div>
      </div>
    </footer>
  );
}
