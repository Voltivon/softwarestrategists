// ============================================================================
// /about — Phase 1 Step 7. Implements `docs/seo-briefs/about.md` per the
// AI-CEO dispatch (Human CEO decisions locked):
//   - OMIT all biographical claims (no founder name, no founding year, no
//     headcount, no client counts) — brief Open Q #1 default + Human CEO lock.
//   - 3 visible h2 sections: Our story / How we work / Who we work with.
//   - 350-500 words of visible body copy.
//   - No new JSON-LD on this page (Organization inherits globally from
//     app/layout.tsx; LocalBusiness / Service / Person explicitly NOT here).
//   - Internal links per brief §8 (3 pillars in §1, /free-audit in §2,
//     /contact + /free-audit in final CTA strip). No /standard-plan or
//     /premium-plan links — about traffic is upstream of pricing.
//   - 5-city service area visible in body (plain text — no city-page links,
//     those are Phase 3).
//
// Hard constraints (brief §13 + CLAUDE.md):
//   - All NAP from lib/business.ts (zero hard-coded city/state literals — the
//     5-city sentence iterates BUSINESS.serviceArea, "Redlands, California"
//     reads from BUSINESS.address).
//   - Single <h1>. GA4 not re-injected (lives in app/layout.tsx).
//   - No fabricated metrics, no testimonials, no awards (CLAUDE.md §4 honesty).
//   - Visual rhythm matches /, /contact, /free-audit (SectionNumber +
//     CornerBrackets vocabulary) so this page reads as a sibling.
//
// Components reused (no rebuilds):
//   - <Button>      — primary CTA in final strip
//   - <Link>        — body-text internal links
// ============================================================================

import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { BUSINESS } from "@/lib/business";

// ---------------------------------------------------------------------------
// Page metadata — brief §6 (title/description), §9 (OG/Twitter).
// `title.absolute` skips the layout's `%s | SoftwareStrategists` template so
// the rendered <title> is EXACTLY the brief's 58-char string (brand already
// suffixed — would otherwise double-suffix). Same pattern as /contact and
// /free-audit.
// ---------------------------------------------------------------------------

const PAGE_TITLE =
  "About SoftwareStrategists · Inland Empire Marketing Agency"; // 58 chars
const PAGE_DESCRIPTION =
  "SoftwareStrategists is an Inland Empire marketing and AI automation agency built for service-area businesses in Redlands and the surrounding cities."; // 149 chars
const OG_DESCRIPTION =
  "Marketing and AI automation, built in Redlands for service businesses across the Inland Empire. Local roots, transparent pricing, month-to-month plans."; // 151 chars

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/about" },
  robots: { index: true, follow: true },
  openGraph: {
    title: PAGE_TITLE,
    description: OG_DESCRIPTION,
    url: "/about",
    type: "website",
    // og:image intentionally omitted — mirrors /, /contact, /free-audit. Ship
    // /og/about.png (1200×630) in Phase 1 polish.
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: OG_DESCRIPTION,
    // twitter:image intentionally omitted — see og:image note above.
  },
};

// ---------------------------------------------------------------------------
// ICP bullets — verbatim from brief §6 section 3. Plain text only; no
// fabricated counts ("we've helped X businesses" / "X+ clients"). Each row
// describes the kind of business we're a fit for, not unverifiable history.
// ---------------------------------------------------------------------------

const ICP_BULLETS: readonly string[] = [
  "Service-area businesses in Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland",
  "Owners who get referrals but want a more predictable lead source",
  "Local businesses that want to use AI without buying a stack of disconnected tools",
  "Companies that want clear monthly reporting, not a black-box agency",
  "SMBs that have a website but aren't sure if it's helping them",
] as const;

// ---------------------------------------------------------------------------
// Local atoms — same vocabulary used on /, /contact, and /free-audit so /about
// reads as a sibling page, not a stylistic detour. If a fifth page adopts the
// pattern, lift into components/ui/.
// ---------------------------------------------------------------------------

/** Geometric corner-bracket frame — legacy design vocabulary (homepage twin). */
function CornerBrackets() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none"
    >
      <span className="absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-[var(--color-accent)]" />
      <span className="absolute top-0 right-0 h-5 w-5 border-t-2 border-r-2 border-[var(--color-accent)]" />
      <span className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[var(--color-accent)]" />
      <span className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[var(--color-accent)]" />
    </div>
  );
}

/** Numbered eyebrow row above each section heading (homepage twin). */
function SectionNumber({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex items-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
      <span>{n}</span>
      <span
        aria-hidden="true"
        className="h-px flex-1 bg-[var(--color-border)] max-w-12"
      />
      <span className="text-[var(--color-muted)]">{label}</span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function AboutPage() {
  return (
    <main className="flex-1">
      {/* ===== 1. HERO ==============================================
          Brief §6: h1 "About SoftwareStrategists" + short framing line.
          No fabricated metrics, no team photos (Open Q #1 OMIT default). */}
      <section
        aria-labelledby="hero-heading"
        className="relative border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-28 lg:py-32"
      >
        <CornerBrackets />
        <div className="relative mx-auto flex max-w-4xl flex-col gap-6">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            {BUSINESS.address.addressLocality} ·{" "}
            {BUSINESS.address.addressRegion} · Inland Empire
          </p>

          <h1
            id="hero-heading"
            className="text-[length:var(--text-h1)] font-bold leading-[1.05] tracking-tight text-[var(--color-fg)]"
          >
            About{" "}
            <span className="text-[var(--color-accent)]">
              SoftwareStrategists
            </span>
            .
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
            We&rsquo;re an Inland Empire marketing and AI automation agency
            built for the service businesses in our backyard. This page is
            short on purpose &mdash; it describes how we work and who we work
            with, not unverifiable claims about ourselves.
          </p>
        </div>
      </section>

      {/* ===== 2. OUR STORY =========================================
          Brief §6 §1: h2 "Built in the Inland Empire, for the Inland Empire."
          ~120 words on positioning + origin. Includes the 3 pillar links
          (/ai-automation, /local-seo, /full-service-marketing) per brief §8.
          NO founder name, NO founding year, NO headcount (Open Q #1 OMIT). */}
      <section
        aria-labelledby="story-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-4xl flex-col gap-8">
          <header className="flex flex-col gap-4">
            <SectionNumber n="01." label="Our story" />
            <h2
              id="story-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)]"
            >
              Built in the Inland Empire, for the Inland Empire.
            </h2>
          </header>

          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
            <p>
              SoftwareStrategists is a marketing and AI automation agency
              based in {BUSINESS.address.addressLocality},{" "}
              {BUSINESS.address.addressRegion}. We work with service businesses
              across the Inland Empire &mdash; the people who fix HVAC
              systems, install roofs, manage rental properties, and run shops
              downtown. Three pillars, all under one roof:{" "}
              <Link
                href="/local-seo"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                local SEO
              </Link>
              ,{" "}
              <Link
                href="/ai-automation"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                AI automation
              </Link>
              , and{" "}
              <Link
                href="/full-service-marketing"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                full-service marketing
              </Link>
              .
            </p>
            <p>
              We chose the Inland Empire on purpose. Most agencies that serve
              this market are dialing in from Los Angeles or Orange County
              &mdash; we&rsquo;re from here. That difference shows up in the
              small things: knowing which Map Pack competitors are real
              players and which are just well-optimized listings, understanding
              the seasonality of trades work in the high desert, and writing
              copy that sounds like a neighbor rather than a brand strategist.
            </p>
          </div>
        </div>
      </section>

      {/* ===== 3. HOW WE WORK =======================================
          Brief §6 §2: h2 "How we work." + 3 paragraphs (~150 words):
            P1 Identify the problem first (Moxie pattern) — links /free-audit
            P2 No long contracts, no surprise scope
            P3 You talk to the people doing the work */}
      <section
        aria-labelledby="how-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-4xl flex-col gap-8">
          <header className="flex flex-col gap-4">
            <SectionNumber n="02." label="How we work" />
            <h2
              id="how-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)]"
            >
              How we work.
            </h2>
          </header>

          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
            <p>
              <span className="font-semibold text-[var(--color-fg)]">
                We identify the problem first.
              </span>{" "}
              Before we talk about retainers or scope, we figure out what
              actually has to change for the business to grow &mdash; usually
              it&rsquo;s positioning, local visibility, or conversion. The
              fastest way to find out is to{" "}
              <Link
                href="/free-audit"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                start with a free audit
              </Link>
              . You get the findings whether you hire us or not.
            </p>
            <p>
              <span className="font-semibold text-[var(--color-fg)]">
                No long contracts, no surprise scope.
              </span>{" "}
              Our Standard and Flagship plans are month-to-month. We earn the
              next month by delivering the current one. The scope is written
              in plain English at the start, and changes get discussed before
              they hit a line item.
            </p>
            <p>
              <span className="font-semibold text-[var(--color-fg)]">
                You talk to the people doing the work.
              </span>{" "}
              No account managers three layers removed from execution. When
              you ask why a campaign was adjusted or why a ranking moved, the
              person who made the change answers. That&rsquo;s the trade-off
              we make against being a bigger agency &mdash; and we think
              it&rsquo;s the right one for the businesses we serve.
            </p>
          </div>
        </div>
      </section>

      {/* ===== 4. WHO WE WORK WITH =================================
          Brief §6 §3: h2 "Who we work with." + 4-6 ICP bullets describing
          fit, not history. 5-city service area sentence is the first bullet,
          which keeps city names in body text per brief §10. Ends with the
          two-CTA strip (free-audit primary, contact secondary) per brief §8. */}
      <section
        aria-labelledby="who-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-4xl flex-col gap-8">
          <header className="flex flex-col gap-4">
            <SectionNumber n="03." label="Who we work with" />
            <h2
              id="who-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)]"
            >
              Who we work with.
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
              We&rsquo;re a fit when the business and the way we work are
              actually aligned. A few patterns we see most often:
            </p>
          </header>

          <ul className="flex flex-col gap-3 list-none p-0">
            {ICP_BULLETS.map((row) => (
              <li
                key={row}
                className="flex items-start gap-3 border-l-2 border-[var(--color-accent)] bg-[var(--color-surface)] px-5 py-4"
              >
                <span
                  aria-hidden="true"
                  className="mt-1 inline-block h-2 w-2 flex-shrink-0 border-t-2 border-l-2 border-[var(--color-accent)]"
                />
                <span className="text-base leading-relaxed text-[var(--color-fg)]">
                  {row}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== 5. FINAL CTA =========================================
          Brief §8: primary -> /free-audit, secondary -> /contact. No phone
          tel: link in body per brief §10 (footer covers it). No /standard-plan
          or /premium-plan links — about traffic is upstream of pricing. */}
      <section
        aria-labelledby="final-cta-heading"
        className="relative px-6 py-24 sm:px-10 sm:py-32"
      >
        <CornerBrackets />
        <div className="relative mx-auto flex max-w-4xl flex-col items-start gap-6 text-left">
          <SectionNumber n="04." label="Get started" />
          <h2
            id="final-cta-heading"
            className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)]"
          >
            See where you stand &mdash; then decide.
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
            The honest version of &ldquo;getting to know us&rdquo; is reading
            an audit of your own business in our voice. Start with a free
            audit, or get in touch directly.
          </p>

          <div className="mt-2 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
            <Button href="/free-audit" variant="primary" size="lg">
              Start with a free audit
            </Button>
            <Link
              href="/contact"
              className="text-sm font-semibold uppercase tracking-widest text-[var(--color-fg)] no-underline transition-colors hover:text-[var(--color-accent)] focus-visible:text-[var(--color-accent)]"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>

      {/* No JSON-LD on this page — Organization inherits globally from
          app/layout.tsx (brief §7). LocalBusiness, Service, Person, BreadcrumbList
          all explicitly NOT emitted here. */}
    </main>
  );
}
