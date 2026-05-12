// ============================================================================
// /premium-plan — Phase 1 Step 7 (plans). Implements
// `docs/seo-briefs/premium-plan.md` per the AI-CEO dispatch
// (Human-CEO bullets locked 2026-05-12).
//
// IMPORTANT — 2026-05-12 RENAME + PRICING-VISIBILITY REFACTOR:
//   - Visible display name renamed "Premium" → "Flagship" everywhere on this
//     page (h1, OG/Twitter, body copy, FAQ Q&A, hero rail label). The URL
//     slug stays /premium-plan per CLAUDE.md §0 slug freeze.
//   - All visible dollar amounts removed (no $3,000/mo in h1, hero rail,
//     body copy, OG, Twitter, FAQ).
//   - Service JSON-LD `name` becomes "Flagship Plan" for visible/JSON-LD
//     parity. `offerPrice.value` STAYS 3000 — search engines index the
//     price; site visitors do not see it. Pricing CTA → /free-audit
//     (audit-led pricing path).
//
// What's locked:
//   - Prominent "Everything in the Standard plan, plus:" callout linking to
//     /standard-plan — does NOT re-list the 21 Standard bullets.
//   - 23 incremental Flagship bullets in 5 categories — VERBATIM from
//     brief §6.5. Category eyebrows are NOT h3s (preserves h1+h2-only
//     hierarchy); rendered as styled <span> labels above each bulleted list.
//   - 4 FAQ Q/A pairs from brief §6.5 with "Premium" visible-name rename to
//     "Flagship" (JSON-LD FAQPage strings must match visible copy — the
//     <FAQ> component re-emits the exact strings).
//   - Bidirectional cross-tier link to /standard-plan — repeated in the
//     callout, FAQ #1 final sentence, FAQ #2 final sentence, and final CTA
//     strip (brief §8 "core internal-link motif").
//   - One natural mention each of /ai-automation, /local-seo,
//     /full-service-marketing (per brief §8).
//   - "How it works" notes priority turnaround (2-week setup, not 4).
//
// Hard constraints (CLAUDE.md §0 + §4 + brief §10):
//   - NAP from lib/business.ts (zero hard-coded phone / email / city).
//   - Single <h1>. GA4 not re-injected (lives in app/layout.tsx).
//   - Service JSON-LD with offerPrice (3000) + providerRef (shared
//     LocalBusiness @id) — NO LocalBusiness re-emission on this page.
//   - <FAQ> auto-mounts FaqPageJsonLd — do NOT duplicate.
//   - No fabricated metrics / testimonials / awards (CLAUDE.md §4 honesty).
//   - Visual parity with /standard-plan — same h2 cadence, same CTA layout,
//     same FAQ style. Visitor should feel like they're reading "the Flagship
//     tier of the same product" (brief §10).
//
// Component composition: reuses <FAQ>, <FAQItem>, <Button>,
// <ServiceJsonLd>. Same CornerBrackets + SectionNumber atom vocabulary used
// across /, /contact, /free-audit, /standard-plan.
//
// PricingCard / PricingComparisonTable are intentionally NOT used here —
// see /standard-plan/page.tsx for the rationale (category-grouped product
// spec doesn't fit the flat-bullet sidebar card pattern).
// ============================================================================

import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { FAQ, type FAQItemData } from "@/components/ui/FAQ";
import { ServiceJsonLd } from "@/components/seo/ServiceJsonLd";

// ---------------------------------------------------------------------------
// Page metadata — brief §6 (title/description/canonical) + §9 (OG/Twitter).
// `title.absolute` skips the layout's `%s | SoftwareStrategists` template
// because the brief's title is already brand-suffixed.
// ---------------------------------------------------------------------------

// Pricing-visibility + rename refactor 2026-05-12: "Premium" → "Flagship" in
// all visible surfaces (title, description, OG, Twitter). Dollar amount
// removed. JSON-LD offerPrice still emits 3000 for SEO indexing (search
// engines see it; site visitors do not).
const PAGE_TITLE =
  "Flagship Plan · Custom Website + CRM | SoftwareStrategists"; // 58 chars
const PAGE_DESCRIPTION =
  "Custom website, smart lead capture, self-booking, CRM integrations, multi-location support, and a priority 24-hour SLA for Inland Empire service businesses."; // 156 chars
const OG_TITLE = "Flagship Plan · Custom Website + Lead Capture + CRM"; // 51 chars
const OG_DESCRIPTION =
  "Everything in Standard, plus a custom website, smart lead capture, self-booking, CRM integrations (Housecall Pro / Jobber / ServiceTitan), multi-location, and a priority 24-hour SLA."; // 181 chars

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/premium-plan" },
  robots: { index: true, follow: true },
  openGraph: {
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    url: "/premium-plan",
    type: "website",
    // og:image intentionally omitted — same posture as the other Phase 1
    // pages. TODO Phase 1 polish: ship /og/premium-plan.png with the
    // "Flagship Plan" headline (no dollar amount per pricing-visibility
    // rule 2026-05-12).
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    // twitter:image intentionally omitted — see og:image note above.
  },
};

// ---------------------------------------------------------------------------
// Flagship-incremental bullets — VERBATIM from brief §6.5 (Human-CEO-locked
// 2026-05-12, renamed from "Premium" → "Flagship" on the same date). 23
// bullets in 5 categories, layered on top of the 21 Standard bullets via
// the "Everything in Standard, plus:" callout (do NOT re-list the Standard
// bullets — that's what the cross-tier link is for).
//
// Visual treatment: identical to /standard-plan — eyebrow label per
// category, NOT an h3. 2-column desktop, 1-column mobile.
// ---------------------------------------------------------------------------

type BulletCategory = {
  label: string;
  bullets: string[];
};

const FLAGSHIP_INCREMENTAL_CATEGORIES: BulletCategory[] = [
  {
    label: "Website",
    bullets: [
      "Custom website (built, hosted, maintained by us)",
      "10 minor website edits/month included",
      "Edit request system with quota meter",
      "Stage-then-publish workflow + version history",
      "Geo-targeted landing pages (4/quarter)",
    ],
  },
  {
    label: "Lead Capture & Booking",
    bullets: [
      "Smart Lead Capture form widget",
      "Instant business notifications (SMS / email / push, configurable)",
      "Auto-Reply mode (typical hours + callback promise)",
      "Self-Booking mode (Calendly-style live calendar)",
      "Calendar sync (Google / Housecall Pro / Jobber / ServiceTitan)",
      "Manual availability mode (no calendar required)",
      "“How did you hear about us?” attribution field",
    ],
  },
  {
    label: "Strategy & Service",
    bullets: [
      "Bi-weekly strategy calls",
      "Priority 24-hour SLA queue",
      "Quarterly business review (QBR) module",
      "Dedicated account strategist",
    ],
  },
  {
    label: "Integrations",
    bullets: [
      "Yelp integration (read-only API)",
      "BBB integration (email parsing)",
      "CRM integrations (Housecall Pro / Jobber / ServiceTitan)",
    ],
  },
  {
    label: "Scale & Analytics",
    bullets: [
      "Multi-location support",
      "Revenue attribution loop (3-tier confidence model)",
      "Dashboard view toggle (single number or 3-tier breakdown)",
      "Website health monitoring (uptime, speed, broken links, SSL)",
    ],
  },
];

// ---------------------------------------------------------------------------
// FAQ items — VERBATIM from brief §6.5. Visible copy + FAQPage JSON-LD must
// match exactly. <FAQ> auto-mounts FaqPageJsonLd — do NOT duplicate.
// ---------------------------------------------------------------------------

const FAQ_ITEMS: FAQItemData[] = [
  {
    question: "What makes Flagship different from Standard?",
    answer:
      "Flagship adds the parts of your business that sit upstream and downstream of the dashboard. Standard runs the local-SEO + reputation + content engine. Flagship adds the website itself (built, hosted, and maintained by us with 10 edits a month included), the lead capture and booking layer (smart form widget, auto-reply, self-booking, calendar sync), CRM integrations into Housecall Pro / Jobber / ServiceTitan, multi-location support, and a priority 24-hour SLA. If you need the whole stack — site, leads, bookings, reviews, rankings, all under one roof — Flagship is built for that. (See /standard-plan for the baseline.)",
  },
  {
    question: "Who is the Flagship plan for?",
    answer:
      "Service businesses that want a single roof for the whole funnel. The most common fit is a multi-location field-service operation (HVAC, plumbing, electrical, roofing) running Housecall Pro, Jobber, or ServiceTitan, where the website, booking layer, and CRM all need to talk to each other. Flagship is also a fit for single-location businesses that don't want to manage their own website and want booking + lead-routing built in. If you already have a website you love and just want the local-SEO engine running underneath it, the Standard plan is usually the right place to begin.",
  },
  {
    question: "Can I upgrade from Standard to Flagship later?",
    answer:
      "Yes. Upgrade or downgrade anytime — no upgrade fee, no contract change, no renegotiation. We adjust the monthly invoice based on the new plan starting the next billing cycle. If you upgrade, we kick off the website build and integrations the same week.",
  },
  {
    question: "Is there a contract?",
    answer:
      "No. Flagship is month-to-month, same as Standard. We earn the next month by delivering the current one.",
  },
];

// ---------------------------------------------------------------------------
// Local atoms — duplicated from /standard-plan to keep the page hierarchies
// self-contained. Lift into components/ui/ on Step 8 if a pillar page wants
// the same brackets / eyebrow.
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

/** Single bullet row — same neon-bracket glyph as /standard-plan + /free-audit. */
function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-sm leading-relaxed text-[var(--color-fg)] sm:text-[0.9375rem]">
      <span
        aria-hidden="true"
        className="mt-1.5 inline-block h-2 w-2 flex-shrink-0 border-t-2 border-l-2 border-[var(--color-accent)]"
      />
      <span>{children}</span>
    </li>
  );
}

/** Category block — eyebrow + bulleted list, NOT an h3. */
function CategoryBlock({ category }: { category: BulletCategory }) {
  return (
    <div className="flex flex-col gap-4">
      <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
        {category.label}
      </span>
      <ul className="flex flex-col gap-2.5 list-none p-0 m-0">
        {category.bullets.map((bullet) => (
          <Bullet key={bullet}>{bullet}</Bullet>
        ))}
      </ul>
    </div>
  );
}

// ---------------------------------------------------------------------------
// JSON-LD constants — pulled into module scope so they're computed once at
// build time. SITE_URL flips with NEXT_PUBLIC_SITE_URL per CLAUDE.md §0
// preview ↔ production cutover.
// ---------------------------------------------------------------------------

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.softwarestrategists.com";

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function PremiumPlanPage() {
  return (
    <main className="flex-1">
      {/* ===== 1. HERO — VALUE PROP (NO VISIBLE PRICING) ==============
          Brief §6 §1, refactored 2026-05-12: "Premium" → "Flagship" rename
          + dollar amount removed from all visible surfaces. JSON-LD
          offerPrice still emits 3000 for SEO indexing — see <ServiceJsonLd>
          at the bottom of the page. h1 + h2 + value prop + 3 natural pillar
          mentions (/ai-automation, /local-seo, /full-service-marketing per
          brief §8). Primary CTA → /free-audit (audit-led pricing path);
          secondary text link → /contact. The right rail is now an audit-led
          prompt, not a price card. */}
      <section
        aria-labelledby="hero-heading"
        className="relative border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-28 lg:py-32"
      >
        <CornerBrackets />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
              Inland Empire · Month-to-month · 24-hour SLA
            </p>

            <h1
              id="hero-heading"
              className="text-[length:var(--text-h1)] font-bold leading-[1.05] tracking-tight text-[var(--color-fg)]"
            >
              Flagship Plan
            </h1>

            <h2 className="text-[length:var(--text-h3)] font-semibold leading-tight text-[var(--color-fg)] max-w-2xl">
              Faster growth, more content, more coverage.
            </h2>

            <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
              Everything in Standard, with a custom website, smart lead
              capture, self-booking, CRM integrations, multi-location support,
              and a priority 24-hour SLA. Built for service businesses pushing
              past the baseline — paired with our{" "}
              <Link
                href="/local-seo"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                local SEO
              </Link>{" "}
              engine and the{" "}
              <Link
                href="/ai-automation"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                AI automation
              </Link>{" "}
              workflows that ride underneath the dashboard.
            </p>

            <p className="max-w-2xl text-sm leading-relaxed text-[var(--color-muted)]">
              Looking for our agency capabilities end-to-end? See{" "}
              <Link
                href="/full-service-marketing"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                full-service marketing
              </Link>
              . Looking for the baseline? See the{" "}
              <Link
                href="/standard-plan"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                Standard plan
              </Link>
              .
            </p>

            <div className="mt-2 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
              <Button href="/free-audit" variant="primary" size="lg">
                Get a free audit
              </Button>
              <Link
                href="/contact"
                className="text-sm font-semibold uppercase tracking-widest text-[var(--color-fg)] no-underline transition-colors hover:text-[var(--color-accent)] focus-visible:text-[var(--color-accent)]"
              >
                Or talk to us first
              </Link>
            </div>
          </div>

          {/* Audit-led rail — replaces the price card per the 2026-05-12
              pricing-visibility refactor. Composition mirrors the prior
              price rail (neon-accent left border + bullet list) so the
              page rhythm holds and visual parity with the Standard hero is
              preserved. */}
          <aside
            aria-label="Is Flagship the right fit?"
            className="flex flex-col gap-4 border border-[var(--color-accent)] border-l-4 bg-[var(--color-surface)] p-6 sm:p-8 lg:self-start"
          >
            <span className="text-[0.625rem] font-semibold uppercase tracking-widest text-[var(--color-accent)]">
              Not sure if Flagship fits?
            </span>
            <p className="text-[length:var(--text-h4)] font-bold leading-tight text-[var(--color-fg)]">
              Get a free audit — we&rsquo;ll propose the right plan.
            </p>
            <p className="text-sm leading-relaxed text-[var(--color-muted)]">
              We&rsquo;ll look at your site, your booking flow, and how leads
              move through your CRM today — then recommend whether Flagship is
              the right tier or whether Standard already covers the ground.
            </p>
            <ul className="mt-2 flex flex-col gap-2 list-none p-0 m-0">
              {[
                "Custom website + hosting",
                "Self-booking + calendar sync",
                "CRM integrations",
                "Priority 24-hour SLA",
              ].map((row) => (
                <li
                  key={row}
                  className="flex items-start gap-3 text-sm text-[var(--color-fg)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 inline-block h-2 w-2 flex-shrink-0 border-t-2 border-l-2 border-[var(--color-accent)]"
                  />
                  <span>{row}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3">
              <Button href="/free-audit" variant="primary" size="md">
                Get a free audit
              </Button>
            </div>
          </aside>
        </div>
      </section>

      {/* ===== 2. WHAT'S INCLUDED — EVERYTHING IN STANDARD, PLUS: ====
          Brief §6 §2 + §6.5. Prominent callout linking to /standard-plan so
          we don't re-list the 21 baseline bullets. 23 incremental Flagship
          bullets in 5 categories below. Same 2-col-desktop / 1-col-mobile
          grid pattern as /standard-plan. The 2026-05-12 refactor strips the
          dollar amount from the callout copy (was "$1,500/mo"). */}
      <section
        aria-labelledby="included-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-12">
          <header className="flex flex-col gap-4">
            <SectionNumber n="01." label="What's included" />
            <h2
              id="included-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)] max-w-3xl"
            >
              What&rsquo;s included in the Flagship plan.
            </h2>
          </header>

          {/* Carry-over callout — links to /standard-plan as the primary
              cross-tier signal. Brief §6.5: "Lead with a prominent callout."
              Visual treatment: neon-accent left border + larger type so it
              reads as a structural anchor, not a sidebar. */}
          <div className="relative border border-[var(--color-border)] border-l-4 border-l-[var(--color-accent)] bg-[var(--color-surface)] p-6 sm:p-8">
            <p className="text-base leading-relaxed text-[var(--color-fg)] sm:text-lg">
              <span className="font-bold">
                Everything in the{" "}
                <Link
                  href="/standard-plan"
                  className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
                >
                  Standard plan
                </Link>
                , plus:
              </span>{" "}
              <span className="text-[var(--color-muted)]">
                the full local-SEO + reputation + content platform carries
                into Flagship — live GBP dashboard, lead inbox, review queue,
                content scheduler, monthly reporting. Flagship layers the
                website, lead-capture, booking, CRM integrations, and
                priority service on top.
              </span>
            </p>
          </div>

          {/* 2-col on desktop (≥1024px), 1-col on mobile. Each category is
              independently scannable; bullets keep their verbatim labels. */}
          <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-2">
            {FLAGSHIP_INCREMENTAL_CATEGORIES.map((cat) => (
              <CategoryBlock key={cat.label} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== 3. HOW IT WORKS ========================================
          Brief §6 §3. 3 steps — same structure as /standard-plan with one
          differentiation note: Flagship clients get priority turnaround
          (2-week setup, not 4). */}
      <section
        aria-labelledby="how-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-10">
          <header className="flex flex-col gap-4">
            <SectionNumber n="02." label="How it works" />
            <h2
              id="how-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)] max-w-3xl"
            >
              How it works.
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
              Flagship clients get priority turnaround — most month-one setup
              completes in two weeks, not four.
            </p>
          </header>

          <ol className="grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Free audit first",
                body:
                  "We tell you whether Flagship is the right fit — sometimes Standard is enough, and we'll say so.",
              },
              {
                step: "02",
                title: "Weeks 1–2: setup",
                body:
                  "We build the website, configure lead capture and self-booking, integrate your CRM, port your GBP, and ship the first content.",
              },
              {
                step: "03",
                title: "Week 3 onward",
                body:
                  "Execution under a priority 24-hour SLA. Bi-weekly strategy calls, monthly reports, and a quarterly business review keep the work visible.",
              },
            ].map((s) => (
              <li
                key={s.step}
                className="flex flex-col gap-3 border border-[var(--color-border)] p-6"
              >
                <span className="text-[0.625rem] font-semibold uppercase tracking-widest text-[var(--color-accent)]">
                  Step {s.step}
                </span>
                <h3 className="text-[length:var(--text-h4)] font-bold leading-tight text-[var(--color-fg)]">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                  {s.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== 4. FAQ ================================================
          Brief §6 §4 + §6.5. 4 Q/A pairs verbatim. FAQs #1 + #2 both end
          with the cross-tier link to /standard-plan (core internal-link
          motif per brief §8). <FAQ> auto-mounts FaqPageJsonLd — do NOT add
          a separate FAQPage JSON-LD here. */}
      <section
        aria-labelledby="faq-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-4xl flex-col gap-8">
          <header className="flex flex-col gap-4">
            <SectionNumber n="03." label="FAQ" />
            <h2
              id="faq-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)]"
            >
              Flagship plan, common questions.
            </h2>
          </header>
          <FAQ items={FAQ_ITEMS} />
        </div>
      </section>

      {/* ===== 5. FINAL CTA STRIP =====================================
          Brief §6 §5 + §8. Primary → /free-audit. Secondary → /standard-plan
          (bidirectional cross-tier link motif). Not a separate h2. */}
      <section
        aria-label="Get started"
        className="relative px-6 py-24 sm:px-10 sm:py-28"
      >
        <CornerBrackets />
        <div className="relative mx-auto flex max-w-4xl flex-col items-start gap-6 text-left">
          <SectionNumber n="04." label="Get started" />
          <p className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)] max-w-3xl">
            Ready for the full stack? Start with a free audit — we&rsquo;ll
            tell you whether Flagship is the right fit.
          </p>
          <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
            If Flagship isn&rsquo;t right yet, we&rsquo;ll say so. Sometimes
            the Standard plan is enough — the audit tells us which.
          </p>

          <div className="mt-2 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
            <Button href="/free-audit" variant="primary" size="lg">
              Get a free audit
            </Button>
            <Link
              href="/standard-plan"
              className="text-sm font-semibold uppercase tracking-widest text-[var(--color-fg)] no-underline transition-colors hover:text-[var(--color-accent)] focus-visible:text-[var(--color-accent)]"
            >
              Looking for the baseline? See the Standard plan →
            </Link>
          </div>
        </div>
      </section>

      {/* Service JSON-LD — required on this page per brief §7. References the
          shared LocalBusiness `@id` via `providerRef` so Google consolidates
          this Service under the same entity emitted on / and /contact.
          `offerPrice: { value: 3000, currency: "USD" }` → builder emits Offer
          + nested UnitPriceSpecification with `unitText: "MONTHLY"` (pinned
          by json-ld-builders.test.ts).

          IMPORTANT — 2026-05-12 refactor:
            - `name` is "Flagship Plan" (matches the new visible display
              name; visible-name + JSON-LD-name parity is required by
              Google's structured-data guidelines).
            - The URL `@id` and `url` continue to use the unchanged slug
              `/premium-plan` (slug freeze per CLAUDE.md §0).
            - `offerPrice` is RETAINED at 3000. The dollar amount is HIDDEN
              from visible page surfaces (h1, hero, rail, OG, FAQ) but
              PRESERVED here so search engines continue to index the price.
              Visitors don't see $3,000; Google does.
            - `description` rewritten to drop the legacy "premium-tier"
              language and dollar amount.

          NO <LocalBusinessJsonLd> on this page — referenced by @id here. */}
      <ServiceJsonLd
        id={`${SITE_URL}/premium-plan#service`}
        name="Flagship Plan"
        serviceType="Marketing Retainer"
        description="A flagship-tier monthly platform for growing Inland Empire service businesses — everything in the Standard plan plus a custom-built website (hosted and maintained by us), smart lead capture and self-booking, CRM integrations (Housecall Pro, Jobber, ServiceTitan), multi-location support, and a priority 24-hour SLA."
        url={`${SITE_URL}/premium-plan`}
        providerRef={`${SITE_URL}/#localbusiness`}
        offerPrice={{ value: 3000, currency: "USD" }}
      />
    </main>
  );
}
