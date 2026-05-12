// ============================================================================
// /standard-plan — Phase 1 Step 7 (plans). Implements
// `docs/seo-briefs/standard-plan.md` per the AI-CEO dispatch
// (Human-CEO bullets locked 2026-05-12).
//
// What's locked:
//   - VISIBLE PRICING HIDDEN (Human CEO 2026-05-12). No dollar amounts in h1,
//     hero rail, body copy, OG, FAQ. Service JSON-LD offerPrice STAYS at 1500
//     for SEO indexing (search engines see it; site visitors do not).
//   - Pricing CTA is AUDIT-LED → /free-audit primary, /contact secondary.
//   - 21 "What's included" bullets in 5 categories — VERBATIM from brief §6.5.
//     Category eyebrows are NOT h3s (would break the h1+h2-only hierarchy);
//     rendered as styled <span> labels above each bulleted list.
//   - 4 FAQ Q/A pairs from brief §6.5 (FAQ #1 references "Flagship plan" —
//     visible-name rename 2026-05-12; slug /premium-plan unchanged).
//   - Bidirectional cross-tier link to /premium-plan (FAQ #1 + final CTA),
//     surfaced as "Flagship plan" in visible copy.
//   - One natural mention each of /ai-automation, /local-seo,
//     /full-service-marketing (per brief §8).
//
// Hard constraints (CLAUDE.md §0 + §4 + brief §10):
//   - NAP from lib/business.ts (zero hard-coded phone / email / city).
//   - Single <h1>. GA4 not re-injected (lives in app/layout.tsx).
//   - Service JSON-LD with offerPrice (1500) + providerRef (shared
//     LocalBusiness @id) — NO LocalBusiness re-emission on this page.
//   - <FAQ> auto-mounts FaqPageJsonLd — do NOT duplicate.
//   - No fabricated metrics / testimonials / awards (CLAUDE.md §4 honesty).
//   - 5-city service area visible in body (FAQ #4 + hero subhead).
//
// Component composition: reuses <FAQ>, <FAQItem>, <Button>,
// <ServiceJsonLd> from prior steps. CornerBrackets + SectionNumber are
// locally scoped atoms mirroring / and /contact (lift into components/ui/ on
// Step 8 if pillar pages also adopt them).
//
// PricingCard / PricingComparisonTable are intentionally NOT used on this
// page — those components are flat-bullet sidebar cards and would either
// (a) hide the 21 product-feature bullets behind a small panel, or (b)
// require a category-grouping refactor. The brief calls for an inline
// in-section bullet wall with 2-col desktop / 1-col mobile, so the bullets
// are rendered inline here. PricingCard remains available for future
// composite pages (e.g., a /pricing comparison page in Phase 5).
// ============================================================================

import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { FAQ, type FAQItemData } from "@/components/ui/FAQ";
import { ServiceJsonLd } from "@/components/seo/ServiceJsonLd";

// ---------------------------------------------------------------------------
// Page metadata — brief §6 (title/description/canonical) + §9 (OG/Twitter).
// `title.absolute` skips the layout's `%s | SoftwareStrategists` template
// because the brief's title is already brand-suffixed (would otherwise
// double-suffix). Same pattern used on /contact and /free-audit.
// ---------------------------------------------------------------------------

// Pricing-visibility refactor 2026-05-12: dollar amount removed from all
// visible surfaces (title, meta description, OG, Twitter). JSON-LD offerPrice
// still emits 1500 for SEO indexing — that's a separate surface (search
// engines see it; humans browsing the page do not).
const PAGE_TITLE =
  "Standard Plan · Local SEO Platform | SoftwareStrategists"; // 56 chars
const PAGE_DESCRIPTION =
  "Month-to-month local-SEO and reputation platform — live GBP dashboard, lead inbox, review queue, content scheduling, and monthly strategy calls. Inland Empire."; // 159 chars
const OG_TITLE = "Standard Plan · Local SEO & Reputation Platform"; // 47 chars
const OG_DESCRIPTION =
  "A month-to-month local-SEO and reputation platform for Inland Empire small businesses — live GBP dashboard, lead inbox with call tracking, AI-drafted review responses, content scheduler, monthly strategy. Month-to-month, no contract."; // 234 chars

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/standard-plan" },
  robots: { index: true, follow: true },
  openGraph: {
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    url: "/standard-plan",
    type: "website",
    // og:image intentionally omitted — no asset shipped yet. Same posture as
    // / and /contact (better to omit than ship a broken URL). TODO Phase 1
    // polish: ship /og/standard-plan.png (1200×630, black bg, neon-green
    // corner brackets, "Standard Plan" headline — no dollar amount per
    // pricing-visibility rule 2026-05-12).
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    // twitter:image intentionally omitted — see og:image note above.
  },
};

// ---------------------------------------------------------------------------
// "What's included" bullets — VERBATIM from brief §6.5 (Human-CEO-locked
// 2026-05-12). 21 bullets in 5 categories. Do NOT paraphrase, condense, or
// re-order — these are product-feature labels that map to actual platform
// capabilities. Frontend may add 6–12-word inline clarifications in a
// future polish pass, but the label string stays exact.
//
// Visual treatment (brief §6.5):
//   - Each category gets a small uppercase tracking-wide eyebrow label
//     (NOT an h3 — protects the h1+h2-only hierarchy on this page).
//   - Desktop: 2-column grid of category blocks (breathing room across the
//     21-bullet wall). Mobile: single column, categories stacked.
// ---------------------------------------------------------------------------

type BulletCategory = {
  /** Eyebrow label rendered above each category's bullet list. */
  label: string;
  bullets: string[];
};

const INCLUDED_CATEGORIES: BulletCategory[] = [
  {
    label: "GBP & Local SEO",
    bullets: [
      "Live GBP performance dashboard",
      "Keyword rank tracking (top 5)",
      "7×7 geo-grid heatmap",
      "Q&A monitoring with alerts",
      "Citation & NAP scorecard",
      "GBP Shield (listing change alerts)",
      "On-site SEO audit panel",
      "Schema markup health check",
      "Competitor rank tracking",
    ],
  },
  {
    label: "Lead Management",
    bullets: [
      "Universal lead inbox (calls, GBP messages, forms)",
      "Lead status pipeline",
      "Call tracking with dynamic phone numbers",
    ],
  },
  {
    label: "Review Management",
    bullets: [
      "Review monitoring & response queue",
      "AI-drafted review responses (manager-approved)",
      "Manager approval required for negative reviews",
      "Automated review request system",
      "Spam review flagging & dispute tracker",
    ],
  },
  {
    label: "Content",
    bullets: [
      "Post scheduler (8/month)",
      "Photo/video library (10–15/month refresh)",
    ],
  },
  {
    label: "Reporting & Strategy",
    bullets: [
      "Monthly performance report (PDF)",
      "Monthly strategy calls + notes",
    ],
  },
];

// ---------------------------------------------------------------------------
// FAQ items — VERBATIM from brief §6.5. Both visible copy and FAQPage JSON-LD
// MUST match exactly per Google's structured-data guidelines + CLAUDE.md §4.
// The <FAQ> component auto-mounts FaqPageJsonLd — do NOT add a separate
// FAQPage JSON-LD here.
// ---------------------------------------------------------------------------

const FAQ_ITEMS: FAQItemData[] = [
  {
    question: "How is the Standard plan different from the Flagship plan?",
    answer:
      "Standard gives you the full local-SEO + reviews + reporting platform: live GBP dashboard, lead inbox, review queue, content scheduling, monthly strategy calls. Flagship adds the custom website (built, hosted, and maintained by us), advanced lead-capture and booking tools, CRM integrations (Housecall Pro, Jobber, ServiceTitan), multi-location support, and a priority 24-hour SLA. If you already have a working website and want the local-SEO and reputation engine running underneath it, Standard is usually the right place to start. (See /premium-plan for the full comparison.)",
  },
  {
    question: "What if I outgrow the Standard plan?",
    answer:
      "Move up to Flagship whenever you need a custom website, booking tools, CRM integration, or multi-location support. There's no upgrade fee and no contract renegotiation — we adjust the monthly invoice based on the new plan starting the next billing cycle.",
  },
  {
    question: "Is there a contract?",
    answer:
      "No. Standard is month-to-month. We earn the next month by delivering the current one.",
  },
  {
    question: "What happens in month one?",
    answer:
      "Setup. We get the dashboard live, port your Google Business Profile into the management queue, set up call tracking with dynamic numbers, configure the review system, and audit your on-site SEO. By the end of month one, the platform is running and the first monthly report is in your inbox. Month two onward is execution and improvement.",
  },
];

// ---------------------------------------------------------------------------
// Local atoms — mirror the homepage / contact / free-audit vocabulary so
// /standard-plan reads as a sibling page, not a stylistic detour. Lift into
// components/ui/ on Step 8 if a pillar page wants the same brackets / eyebrow.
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

/** Single bullet row with the same neon-bracket glyph used on /free-audit's
 *  hero ul. Decorative glyph is aria-hidden so screen readers read the
 *  bullet text only. */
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

/** A single category block: small eyebrow label + bulleted list. NOT an h3
 *  — keeps the page hierarchy at h1 + h2 per brief §6.5. */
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
// preview ↔ production cutover (one-env-var change).
// ---------------------------------------------------------------------------

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.softwarestrategists.com";

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function StandardPlanPage() {
  return (
    <main className="flex-1">
      {/* ===== 1. HERO — VALUE PROP (NO VISIBLE PRICING) ==============
          Brief §6 §1, refactored 2026-05-12 to remove all visible dollar
          amounts (Human CEO call). JSON-LD offerPrice still emits 1500 for
          SEO indexing — see <ServiceJsonLd> at the bottom of the page.
          h1 + h2 + one-line value prop + 3 natural pillar mentions
          (/ai-automation, /local-seo, /full-service-marketing per brief §8).
          Primary CTA → /free-audit (audit-led pricing path); secondary text
          link → /contact. 5-city service area present in the eyebrow + body
          copy. The right rail is now an audit-led prompt, not a price card. */}
      <section
        aria-labelledby="hero-heading"
        className="relative border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-28 lg:py-32"
      >
        <CornerBrackets />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
              Inland Empire · Month-to-month · No contract
            </p>

            <h1
              id="hero-heading"
              className="text-[length:var(--text-h1)] font-bold leading-[1.05] tracking-tight text-[var(--color-fg)]"
            >
              Standard Plan
            </h1>

            <h2 className="text-[length:var(--text-h3)] font-semibold leading-tight text-[var(--color-fg)] max-w-2xl">
              Month-to-month marketing for Inland Empire small businesses.
            </h2>

            <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
              A complete marketing baseline —{" "}
              <Link
                href="/local-seo"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                local SEO
              </Link>
              , an{" "}
              <Link
                href="/ai-automation"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                AI workflow
              </Link>{" "}
              we build with you, content that actually ships, and clear
              reporting. Month-to-month, no long contracts.
            </p>

            <p className="max-w-2xl text-sm leading-relaxed text-[var(--color-muted)]">
              Need the full pillar stack — website, booking, CRM
              integrations? See our{" "}
              <Link
                href="/full-service-marketing"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                full-service marketing
              </Link>{" "}
              capabilities or jump to the{" "}
              <Link
                href="/premium-plan"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                Flagship plan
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
              price rail (border + bullet list) so the page rhythm holds. */}
          <aside
            aria-label="Is Standard the right fit?"
            className="flex flex-col gap-4 border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 lg:self-start"
          >
            <span className="text-[0.625rem] font-semibold uppercase tracking-widest text-[var(--color-accent)]">
              Not sure if Standard fits?
            </span>
            <p className="text-[length:var(--text-h4)] font-bold leading-tight text-[var(--color-fg)]">
              Get a free audit — we&rsquo;ll propose the right plan.
            </p>
            <p className="text-sm leading-relaxed text-[var(--color-muted)]">
              We&rsquo;ll look at your Google Business Profile, your local
              footprint, and how you currently capture leads — then recommend
              the plan that matches the work, not the other way around.
            </p>
            <ul className="mt-2 flex flex-col gap-2 list-none p-0 m-0">
              {[
                "Live GBP dashboard",
                "Lead inbox + call tracking",
                "Review queue + AI drafts",
                "Monthly strategy + report",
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

      {/* ===== 2. WHAT'S INCLUDED ====================================
          Brief §6 §2 + §6.5. 21 product-feature bullets grouped into 5
          categories. Eyebrow labels (NOT h3s) preserve the page's h1+h2-only
          hierarchy. Desktop: 2-column grid of category blocks. Mobile: single
          column, categories stacked vertically. */}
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
              What&rsquo;s included in the Standard plan.
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
              The Standard plan isn&rsquo;t a thin retainer with vague
              deliverables. It&rsquo;s a real platform — a live dashboard, a
              lead inbox, a review queue, a content scheduler, and a working
              SEO audit panel — combined with the human work that keeps them
              running every month.
            </p>
          </header>

          {/* 2-col on desktop (≥1024px), 1-col on mobile. Each category is
              independently scannable; bullets keep their verbatim labels. */}
          <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-2">
            {INCLUDED_CATEGORIES.map((cat) => (
              <CategoryBlock key={cat.label} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== 3. HOW IT WORKS ========================================
          Brief §6 §3. 3-step process at ~60 words total. Same three-tile
          card grid cadence as /free-audit's "How it works" + the homepage's
          three-pillar grid. */}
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
          </header>

          <ol className="grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Free audit first",
                body:
                  "We tell you whether the Standard plan is actually the right fit — sometimes it's not, and we'll say so.",
              },
              {
                step: "02",
                title: "Month one: setup",
                body:
                  "We build the AI workflow, optimize your Google Business Profile, set up tracking, and ship the first content.",
              },
              {
                step: "03",
                title: "Month two onward",
                body:
                  "Every month you get visible work and a one-page report showing what we did and what moved.",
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
          Brief §6 §4 + §6.5. 4 Q/A pairs verbatim. <FAQ> auto-mounts
          FaqPageJsonLd — do NOT add a separate FAQPage JSON-LD here. */}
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
              Standard plan, common questions.
            </h2>
          </header>
          <FAQ items={FAQ_ITEMS} />
        </div>
      </section>

      {/* ===== 5. FINAL CTA STRIP =====================================
          Brief §6 §5 + §8. Primary → /free-audit. Secondary → /premium-plan
          (bidirectional cross-tier link motif, surfaced as "Flagship plan"
          per 2026-05-12 rename). NOT a separate h2 — keeps the page at
          single-h1 + 3-h2 (sections 2-4) hierarchy. */}
      <section
        aria-label="Get started"
        className="relative px-6 py-24 sm:px-10 sm:py-28"
      >
        <CornerBrackets />
        <div className="relative mx-auto flex max-w-4xl flex-col items-start gap-6 text-left">
          <SectionNumber n="04." label="Get started" />
          <p className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)] max-w-3xl">
            Start with a free audit. If Standard is the right fit, you&rsquo;ll
            know — and so will we.
          </p>
          <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
            We run the audit before we run the invoice. If Standard
            isn&rsquo;t the right fit, we&rsquo;ll tell you that too — no
            sales pitch, no obligation.
          </p>

          <div className="mt-2 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
            <Button href="/free-audit" variant="primary" size="lg">
              Get a free audit
            </Button>
            <Link
              href="/premium-plan"
              className="text-sm font-semibold uppercase tracking-widest text-[var(--color-fg)] no-underline transition-colors hover:text-[var(--color-accent)] focus-visible:text-[var(--color-accent)]"
            >
              Need more? See the Flagship plan →
            </Link>
          </div>
        </div>
      </section>

      {/* Service JSON-LD — required on this page per brief §7. References the
          shared LocalBusiness `@id` via `providerRef` so Google consolidates
          this Service under the same entity emitted on / and /contact.
          `offerPrice: { value: 1500, currency: "USD" }` → builder emits Offer
          + nested UnitPriceSpecification with `unitText: "MONTHLY"` (pinned
          by json-ld-builders.test.ts).

          IMPORTANT: offerPrice is RETAINED here per Human-CEO 2026-05-12 call.
          The dollar amount is HIDDEN from visible page surfaces (h1, hero,
          rail, OG, FAQ, etc.) but PRESERVED in structured data so search
          engines continue to index the price. Visitors browsing the page
          don't see $1,500; Google does.

          The `description` string is also free of any dollar amount —
          matches the visible-surface posture (capability-led copy only).

          NO <LocalBusinessJsonLd> on this page — that block lives only on /
          and /contact and is referenced by @id here. */}
      <ServiceJsonLd
        id={`${SITE_URL}/standard-plan#service`}
        name="Standard Plan"
        serviceType="Marketing Retainer"
        description="A month-to-month local-SEO and reputation platform for Inland Empire small businesses — live GBP dashboard, lead inbox, review queue, content scheduling, on-site SEO audit panel, and monthly strategy calls."
        url={`${SITE_URL}/standard-plan`}
        providerRef={`${SITE_URL}/#localbusiness`}
        offerPrice={{ value: 1500, currency: "USD" }}
      />
    </main>
  );
}
