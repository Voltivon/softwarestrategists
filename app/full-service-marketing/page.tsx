// ============================================================================
// /full-service-marketing — Phase 1 Step 8 (Tier 2 pillar). Implements
// `docs/seo-briefs/full-service-marketing.md` per the AI-CEO Phase B dispatch
// (Human-CEO calls locked 2026-05-12).
//
// What's locked:
//   - Plan display names: "Flagship Plan" (NOT "Premium"). Slug /premium-plan
//     unchanged per CLAUDE.md §0 slug freeze.
//   - NO visible dollar amounts anywhere — body, hero, FAQ, JSON-LD desc.
//   - Audit-led CTA → /free-audit.
//   - FLAGSHIP EMPHASIS (per dispatch §0 decision 4 + brief §0): body copy
//     argues Flagship is the natural fit for full-service marketing (custom
//     website + ads + lead capture + CRM + multi-location all map to
//     Flagship-only capabilities). Both plan links still present; copy nudges
//     qualified visitors to Flagship rather than treating Standard/Flagship
//     as symmetric options.
//   - 7 service-delivery categories (Paid ads / Organic content / Social /
//     Web design / Lead capture & booking / Reviews & reputation / Reporting).
//   - 7 Tier 3 ServiceCards rendered as PLAIN TEXT only (no hrefs — Phase 1
//     phase-leak guard via ServiceCard's type-safe no-href prop).
//   - 5 FAQ Q/A pairs (FAQ #3 rewritten to drop visible dollar amounts).
//   - PAA-shaped definition in §2 under 50 words (featured-snippet hook).
//   - Plan-bullet phrasing VERBATIM where §5 references platform features.
//
// Hard constraints (CLAUDE.md §0 + §4 + brief §10):
//   - NAP from lib/business.ts (zero hard-coded phone / email / city).
//   - Single <h1>. GA4 not re-injected.
//   - Service JSON-LD with providerRef + NO offerPrice.
//   - <FAQ> auto-mounts FaqPageJsonLd — do NOT duplicate.
//   - NO <LocalBusinessJsonLd> on this page.
//   - NO <BreadcrumbList>.
//   - No fabricated metrics / testimonials.
//   - 5-city service area visible in body.
//
// Component composition: reuses <FAQ>, <FAQItem>, <Button>, <ServiceCard>,
// <ServiceJsonLd>. Local atoms duplicated (CornerBrackets / SectionNumber /
// Bullet) — same vocabulary as the other six Phase 1 pages.
// ============================================================================

import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { FAQ, type FAQItemData } from "@/components/ui/FAQ";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ServiceJsonLd } from "@/components/seo/ServiceJsonLd";
import { BUSINESS } from "@/lib/business";

// ---------------------------------------------------------------------------
// Page metadata — brief §6 + §9.
// ---------------------------------------------------------------------------

const PAGE_TITLE =
  "Full-Service Marketing · Inland Empire | SoftwareStrategists"; // 60 chars (at cap)
const PAGE_DESCRIPTION =
  "Full-service marketing agency for Inland Empire small businesses — ads, content, social, design, web, and reviews under one roof. Get a free audit."; // 146 chars
const OG_TITLE = "Full-Service Marketing · Inland Empire"; // 38 chars
const OG_DESCRIPTION =
  "Full-service marketing for Inland Empire small businesses — ads, content, social, design, web, and reviews under one platform with one operator. For service businesses across 5 IE cities."; // 188 chars

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/full-service-marketing" },
  robots: { index: true, follow: true },
  openGraph: {
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    url: "/full-service-marketing",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
  },
};

// ---------------------------------------------------------------------------
// 7 service-delivery categories — brief §6 §3.
// ---------------------------------------------------------------------------

type DeliveryCategory = {
  label: string;
  blurb: string;
  platformNote?: string;
};

const DELIVERY_CATEGORIES: DeliveryCategory[] = [
  {
    label: "Paid ads",
    blurb:
      "Google Search, Performance Max, Meta (Facebook + Instagram) — tuned for service businesses, not e-commerce. We manage campaigns; the ad spend goes directly to the platforms.",
  },
  {
    label: "Organic content",
    blurb:
      "Blog posts, location pages, FAQ pages, service pages — published on a cadence the dashboard tracks so nothing falls off in month three.",
  },
  {
    label: "Social media",
    blurb:
      "Post scheduling, response queue, Q&A monitoring — all from the same dashboard, so social does not become a separate vendor's tool.",
  },
  {
    label: "Web design & development",
    blurb:
      "Custom website, built, hosted, and maintained by us. Edits land in a queue with a quota meter so the cadence stays visible.",
    platformNote: "Ships as part of the Flagship plan.",
  },
  {
    label: "Lead capture & booking",
    blurb:
      "Smart form widget, self-booking calendar, CRM sync — the leads land in your CRM, not in a vendor portal we own.",
    platformNote: "Ships as part of the Flagship plan.",
  },
  {
    label: "Reviews & reputation",
    blurb:
      "AI-drafted review responses (manager-approved), automated request system, spam flagging — runs whether the rest of the stack is engaged or not.",
  },
  {
    label: "Reporting",
    blurb:
      "Monthly performance PDF, quarterly business review module (Flagship), and a live dashboard you log into anytime — not a slide deck we email once a quarter.",
  },
];

// ---------------------------------------------------------------------------
// 7 Tier 3 service names — VERBATIM from brief §6.5. Plain-text <ServiceCard>s
// (no hrefs — type-safe Phase 1 phase-leak guard).
// ---------------------------------------------------------------------------

type Tier3Service = {
  title: string;
  description: string;
};

const TIER3_SERVICES: Tier3Service[] = [
  {
    title: "Google Ads Management for Service Businesses",
    description:
      "Google Search + Performance Max campaigns built around service-area geography, call tracking, and lead-quality scoring — not pure CTR.",
  },
  {
    title: "Performance Max & Shopping Campaigns",
    description:
      "Performance Max campaigns tuned for service-business creative, with negative-keyword discipline and exclusion lists that protect your ad spend.",
  },
  {
    title: "Meta Ads (Facebook + Instagram)",
    description:
      "Lead-form, traffic, and remarketing campaigns on Meta — built for trades, with offline conversion uploads so cost-per-lead reflects booked jobs.",
  },
  {
    title: "Content Marketing (Blog + Service Pages)",
    description:
      "Long-form blog posts, location pages, and service pages published on a tracked cadence — built to rank for the questions your customers actually search.",
  },
  {
    title: "Social Media Management",
    description:
      "Post scheduling, response queue, photo/video library, Q&A monitoring — all from the dashboard, so social isn&rsquo;t a separate vendor's silo.",
  },
  {
    title: "Custom Website Design & Development",
    description:
      "Custom site built, hosted, and maintained by us with a 10-edits-per-month quota meter, stage-then-publish workflow, and version history.",
  },
  {
    title: "Geo-Targeted Landing Pages",
    description:
      "Per-city landing pages (4 per quarter under Flagship) optimized for local intent and tied directly to your paid-ads campaigns.",
  },
];

// ---------------------------------------------------------------------------
// Plan-bullet phrasing — VERBATIM from /standard-plan + /premium-plan brief
// §6.5 (per dispatch hard constraint: NO paraphrasing). Surfaces in §5
// ("The platform") as proof the full-service stack is real product.
// ---------------------------------------------------------------------------

const STANDARD_PLATFORM_BULLETS: string[] = [
  "Universal lead inbox (calls, GBP messages, forms)",
  "Lead status pipeline",
  "Call tracking with dynamic phone numbers",
  "Post scheduler (8/month)",
  "Monthly performance report (PDF)",
  "Monthly strategy calls + notes",
];

const FLAGSHIP_PLATFORM_BULLETS: string[] = [
  "Custom website (built, hosted, maintained by us)",
  "10 minor website edits/month included",
  "Smart Lead Capture form widget",
  "Self-Booking mode (Calendly-style live calendar)",
  "Calendar sync (Google / Housecall Pro / Jobber / ServiceTitan)",
  "Bi-weekly strategy calls",
  "Priority 24-hour SLA queue",
];

// ---------------------------------------------------------------------------
// FAQ items — VERBATIM from brief §6.5 with FAQ #3 dollar amounts dropped
// (2026-05-12 pricing-visibility decision; meaning + Flagship-emphasis
// preserved).
// ---------------------------------------------------------------------------

const FAQ_ITEMS: FAQItemData[] = [
  {
    question:
      "What's the difference between full-service marketing and hiring specialists?",
    answer:
      "Specialists are usually better at one channel (e.g., a Google Ads-only agency, a content-only freelancer). Full-service is better when you need 3+ channels working together and don't want to manage the integration. The tradeoff is depth vs. coordination — specialists go deeper, full-service goes broader. We're full-service, but we'll tell you when a specialist is the better call.",
  },
  {
    question: "Can you handle just ads, or just content?",
    answer:
      "Yes. Most clients start with one channel (usually local SEO or ads), then add the rest as the platform earns it. The Standard plan covers the local SEO + reputation baseline; the Flagship plan adds the custom website, lead capture, and CRM integrations that most full-service engagements need.",
  },
  {
    question: "How much does full-service marketing cost?",
    // 2026-05-12 pricing-visibility refactor: dollar amounts removed. Answer
    // still names both plans, emphasizes Flagship as the natural fit for
    // full-service, and routes to the audit. No monthly figure printed.
    answer:
      "Our two plans cover most of what full-service marketing needs. The Standard plan handles the live GBP dashboard, lead inbox, review queue, content scheduling, and monthly strategy — usually the right fit when local SEO is the primary channel. The Flagship plan adds the custom website, smart lead capture, self-booking, CRM integrations (Housecall Pro / Jobber / ServiceTitan), multi-location, and a priority 24-hour SLA — usually the right fit for a real full-service engagement. Ad spend is on top of the plan and goes directly to the ad platforms (Google, Meta). Start with a free audit — we'll tell you which plan actually fits.",
  },
  {
    question: "Do you only work with service businesses?",
    answer:
      "Mostly, yes. The platform is built for service businesses — HVAC, plumbing, roofing, electrical, garage door, pest control, landscaping, window cleaning, auto repair — because that's where local SEO + reviews + AI automation deliver the most ROI. We work with non-service businesses too if the fit is right.",
  },
  {
    question: "Will I be tied to a long contract?",
    answer:
      "No. Both plans are month-to-month. We earn the next month by delivering the current one.",
  },
];

// ---------------------------------------------------------------------------
// Local atoms — same vocabulary as the other six Phase 1 pages.
// ---------------------------------------------------------------------------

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

// ---------------------------------------------------------------------------
// JSON-LD constants
// ---------------------------------------------------------------------------

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.softwarestrategists.com";

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function FullServiceMarketingPage() {
  return (
    <main className="flex-1">
      {/* ===== 1. HERO — VALUE PROP + FREE-AUDIT CTA ================
          Brief §6 §1. Anti-fragmentation framing ("one operator, not five
          vendors") drawn from the Reddit thread density on the SERP. 5-city
          service area in the subhead. */}
      <section
        aria-labelledby="hero-heading"
        className="relative border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-28 lg:py-32"
      >
        <CornerBrackets />
        <div className="relative mx-auto flex max-w-5xl flex-col gap-7">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            Full-Service Marketing · Inland Empire · California
          </p>

          <h1
            id="hero-heading"
            className="text-[length:var(--text-h1)] font-bold leading-[1.05] tracking-tight text-[var(--color-fg)]"
          >
            The Inland Empire&rsquo;s{" "}
            <span className="text-[var(--color-accent)]">Full-Service</span>{" "}
            Marketing Agency
          </h1>

          <h2 className="text-[length:var(--text-h3)] font-semibold leading-tight text-[var(--color-fg)] max-w-3xl">
            Ads, content, social, design, web, reviews — one roof, one
            operator, for Inland Empire small businesses.
          </h2>

          <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
            Full-service marketing means everything in one place: ads that
            convert, content that ships, a website that loads fast, social
            that gets answered, and a reporting dashboard you can actually
            read. For service businesses across{" "}
            {BUSINESS.serviceArea.map((city, idx, arr) => (
              <span key={city}>
                <span className="text-[var(--color-fg)]">{city}</span>
                {idx === arr.length - 2
                  ? ", and "
                  : idx === arr.length - 1
                    ? "."
                    : ", "}
              </span>
            ))}
          </p>

          <ul className="flex flex-col gap-2 list-none p-0 m-0 text-sm text-[var(--color-muted)] sm:text-base">
            {[
              "One operator, not five vendors",
              "Built for service businesses",
              "Transparent pricing",
              "No long-term contracts",
            ].map((row) => (
              <Bullet key={row}>{row}</Bullet>
            ))}
          </ul>

          <div className="mt-2 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
            <Button href="/free-audit" variant="primary" size="lg">
              Start with a free audit
            </Button>
            <Link
              href="/contact"
              className="text-sm font-semibold uppercase tracking-widest text-[var(--color-fg)] no-underline transition-colors hover:text-[var(--color-accent)] focus-visible:text-[var(--color-accent)]"
            >
              Or talk to us first
            </Link>
          </div>

          <div className="mt-2 flex flex-col gap-1 text-sm text-[var(--color-muted)] sm:flex-row sm:items-center sm:gap-3">
            <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">
              Or call
            </span>
            <a
              href={`tel:${BUSINESS.telephone}`}
              className="text-base font-semibold text-[var(--color-fg)] no-underline transition-colors hover:text-[var(--color-accent)] focus-visible:text-[var(--color-accent)]"
            >
              {BUSINESS.telephoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* ===== 2. WHAT FULL-SERVICE ACTUALLY MEANS (PAA #1 ANSWER) ==
          Brief §6 §2. Direct PAA #1 capture — "What is a full-service
          marketing agency?". Featured-snippet-shaped: sentence-1 definition,
          sentence-2 expansion, under 50 words combined. One body-link to
          /local-seo per brief §8. */}
      <section
        aria-labelledby="definition-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-4xl flex-col gap-6">
          <header className="flex flex-col gap-4">
            <SectionNumber n="01." label="Definition" />
            <h2
              id="definition-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)]"
            >
              What full-service marketing actually means.
            </h2>
          </header>

          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
            {/* Featured-snippet hook — 48 words across two sentences. Don't
                rewrite without checking the word count against the snippet
                budget. */}
            <p>
              Full-service marketing means a single agency handles the full
              set of channels — paid ads, organic content, social media,
              design, web, and reputation — instead of you coordinating five
              different vendors. The tradeoff is breadth vs. specialization:
              full-service wins on coordination; specialists win on depth.
            </p>
            <p>
              It is the right fit when at least three channels need to move
              together (e.g., ads + landing page + lead-routing) and when the
              cost of coordinating separate vendors exceeds the depth a
              specialist would add. It is the wrong fit when one channel
              dominates and the rest are nice-to-haves.
            </p>
            <p>
              If local search is the primary channel,{" "}
              <Link
                href="/local-seo"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                local SEO
              </Link>{" "}
              is usually the better starting point — we run it as a standalone
              or as part of full-service.
            </p>
          </div>
        </div>
      </section>

      {/* ===== 3. WHAT WE DELIVER — 7 CATEGORIES ===================
          Brief §6 §3. 7 categories (eyebrow labels, NOT h3s — preserves the
          h1+h2-only hierarchy). Category #4 (Web) and #5 (Lead capture &
          booking) carry "Ships as part of the Flagship plan" footnotes — the
          first visible Flagship-emphasis touch on the page. */}
      <section
        aria-labelledby="categories-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-10">
          <header className="flex flex-col gap-4">
            <SectionNumber n="02." label="What we deliver" />
            <h2
              id="categories-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)] max-w-3xl"
            >
              What full-service marketing includes when we deliver it.
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
              Seven categories. Each maps to a real platform feature or a
              repeatable workflow — not a slide.
            </p>
          </header>

          <ul className="grid list-none grid-cols-1 gap-px p-0 sm:grid-cols-2 bg-[var(--color-border)]">
            {DELIVERY_CATEGORIES.map((cat) => (
              <li
                key={cat.label}
                className="flex flex-col gap-3 bg-[var(--color-bg)] p-6"
              >
                <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  {cat.label}
                </span>
                <p className="text-sm leading-relaxed text-[var(--color-fg)] sm:text-[0.9375rem]">
                  {cat.blurb}
                </p>
                {cat.platformNote ? (
                  <p className="text-xs leading-relaxed text-[var(--color-accent)] uppercase tracking-wide font-semibold">
                    {cat.platformNote}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== 4. TIER 3 SERVICES WE SHIP ===========================
          Brief §6 §4 + §6.5. 7 Tier 3 service names rendered as plain-text
          <ServiceCard>s. NO hrefs — phase-leak guard. */}
      <section
        aria-labelledby="services-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-10">
          <header className="flex flex-col gap-4">
            <SectionNumber n="03." label="Services" />
            <h2
              id="services-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)] max-w-3xl"
            >
              Full-service marketing services we ship across the Inland
              Empire.
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
              Each service ships under the Flagship plan or as an a-la-carte
              addition to Standard. The audit recommends which.
            </p>
          </header>

          <ul className="grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {TIER3_SERVICES.map((svc) => (
              <li key={svc.title}>
                <ServiceCard
                  eyebrow="Marketing"
                  title={svc.title}
                  description={svc.description}
                />
              </li>
            ))}
          </ul>

          <p className="text-sm leading-relaxed text-[var(--color-muted)] max-w-2xl">
            Dedicated pages for each service are on the Phase 2 roadmap. The
            audit is the entry point — we&rsquo;ll tell you which of these
            actually moves your number first.
          </p>
        </div>
      </section>

      {/* ===== 5. THE PLATFORM — FLAGSHIP-EMPHASIZED ================
          Brief §6 §5 + §0 emphasis decision. Plan-bullet phrasing VERBATIM.
          Body copy argues Flagship is the natural fit (custom website +
          ads + lead capture + CRM + multi-location are all Flagship-only
          capabilities). Both plans linked; Flagship gets the editorial
          weight. No visible dollar amounts. */}
      <section
        aria-labelledby="platform-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-10">
          <header className="flex flex-col gap-4">
            <SectionNumber n="04." label="The platform" />
            <h2
              id="platform-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)] max-w-3xl"
            >
              How full-service marketing runs on one platform.
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
              Most full-service engagements line up with the Flagship plan —
              the custom website, lead capture, self-booking, and CRM sync
              that make the full stack work are Flagship-only.
            </p>
          </header>

          <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-2">
            {/* Standard column — present, but framed as the baseline (not
                the natural fit). */}
            <div className="flex flex-col gap-4">
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Standard — the baseline
              </span>
              <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-[0.9375rem]">
                The{" "}
                <Link
                  href="/standard-plan"
                  className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
                >
                  Standard plan
                </Link>{" "}
                covers the local SEO + reputation + content baseline. Useful
                when the primary channel is local search and the other
                full-service channels are nice-to-haves.
              </p>
              <ul className="flex flex-col gap-2.5 list-none p-0 m-0">
                {STANDARD_PLATFORM_BULLETS.map((b) => (
                  <Bullet key={b}>{b}</Bullet>
                ))}
              </ul>
            </div>

            {/* Flagship column — body copy argues this is the natural fit.
                Neon-accent left border draws the eye here first (visual
                emphasis paired with the editorial nudge). */}
            <div className="flex flex-col gap-4 border-l-4 border-[var(--color-accent)] pl-6">
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Flagship — the natural fit for full-service
              </span>
              <p className="text-sm leading-relaxed text-[var(--color-fg)] sm:text-[0.9375rem]">
                Custom website, smart lead capture, self-booking, calendar
                sync, CRM integrations (Housecall Pro / Jobber / ServiceTitan),
                multi-location, and a priority 24-hour SLA — the parts of
                full-service marketing that sit upstream and downstream of the
                local-SEO + reputation engine. See{" "}
                <Link
                  href="/premium-plan"
                  className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
                >
                  the Flagship plan
                </Link>{" "}
                for the full spec.
              </p>
              <ul className="flex flex-col gap-2.5 list-none p-0 m-0">
                {FLAGSHIP_PLATFORM_BULLETS.map((b) => (
                  <Bullet key={b}>{b}</Bullet>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 6. WHY US — INLAND EMPIRE MOAT =======================
          Brief §6 §6. 3 differentiators + cross-pillar weave to
          /ai-automation and /local-seo + /about. */}
      <section
        aria-labelledby="moat-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row lg:gap-16">
          <header className="flex flex-col gap-4 lg:max-w-md lg:flex-shrink-0">
            <SectionNumber n="05." label="Why us" />
            <h2
              id="moat-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)]"
            >
              Why an Inland Empire full-service marketing agency, not Los
              Angeles or Boston.
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-muted)]">
              If AI automation is your highest-leverage channel, see{" "}
              <Link
                href="/ai-automation"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                AI automation
              </Link>
              . If local search is the primary need,{" "}
              <Link
                href="/local-seo"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                local SEO
              </Link>{" "}
              is the focused alternative.{" "}
              <Link
                href="/about"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                Learn how we work
              </Link>
              .
            </p>
          </header>

          <ul className="grid flex-1 list-none grid-cols-1 gap-px p-0 bg-[var(--color-border)]">
            <li className="flex flex-col gap-3 bg-[var(--color-bg)] p-6">
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Local market knowledge
              </span>
              <p className="text-sm leading-relaxed text-[var(--color-fg)] sm:text-[0.9375rem]">
                We understand Inland Empire seasonal patterns,
                ZIP-code-by-ZIP-code competitive dynamics, and the specific
                service-business trades (HVAC, plumbing, roofing, electrical)
                that dominate this market — because we are here, scanning our
                own GBP weekly from a 5×5 grid.
              </p>
            </li>
            <li className="flex flex-col gap-3 bg-[var(--color-bg)] p-6">
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                One platform, one operator
              </span>
              <p className="text-sm leading-relaxed text-[var(--color-fg)] sm:text-[0.9375rem]">
                Ads, content, social, web, reviews — all from one dashboard.
                Most agencies bolt these together from separate vendor tools
                and pass you the integration tax. We don&rsquo;t.
              </p>
            </li>
            <li className="flex flex-col gap-3 bg-[var(--color-bg)] p-6">
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Anti-LA framing
              </span>
              <p className="text-sm leading-relaxed text-[var(--color-fg)] sm:text-[0.9375rem]">
                A Los Angeles or Orange County agency 60 miles away
                can&rsquo;t tell you which Redlands competitor just opened a
                second truck in Yucaipa. We can.
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* ===== 7. FAQ ===============================================
          Brief §6 §7 + §6.5. 5 Q/A pairs (FAQ #3 dollar amounts dropped;
          Flagship-emphasis retained). <FAQ> auto-mounts FaqPageJsonLd. */}
      <section
        aria-labelledby="faq-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-4xl flex-col gap-8">
          <header className="flex flex-col gap-4">
            <SectionNumber n="06." label="FAQ" />
            <h2
              id="faq-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)]"
            >
              Full-service marketing, common questions.
            </h2>
          </header>
          <FAQ items={FAQ_ITEMS} />
        </div>
      </section>

      {/* ===== 8. FINAL CTA =========================================
          Brief §6 §8. Audit-led close. */}
      <section
        aria-label="Get started"
        className="relative px-6 py-24 sm:px-10 sm:py-32"
      >
        <CornerBrackets />
        <div className="relative mx-auto flex max-w-4xl flex-col items-start gap-6 text-left">
          <SectionNumber n="07." label="Get started" />
          <p className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)] max-w-3xl">
            Ready for the full stack under one roof? Start with a free audit.
          </p>
          <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
            We&rsquo;ll look at your channels — ads, content, social, web,
            reviews — and tell you which ones need to move first, and whether
            full-service or a focused engagement is the right call.
          </p>

          <div className="mt-2 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
            <Button href="/free-audit" variant="primary" size="lg">
              Get a free audit
            </Button>
            <Link
              href="/contact"
              className="text-sm font-semibold uppercase tracking-widest text-[var(--color-fg)] no-underline transition-colors hover:text-[var(--color-accent)] focus-visible:text-[var(--color-accent)]"
            >
              Contact us
            </Link>
          </div>

          <div className="mt-2 flex flex-col gap-1 text-sm text-[var(--color-muted)] sm:flex-row sm:items-center sm:gap-3">
            <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">
              Or call
            </span>
            <a
              href={`tel:${BUSINESS.telephone}`}
              className="text-base font-semibold text-[var(--color-fg)] no-underline transition-colors hover:text-[var(--color-accent)] focus-visible:text-[var(--color-accent)]"
            >
              {BUSINESS.telephoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* Service JSON-LD — required on this page per brief §7. References the
          shared LocalBusiness `@id` via `providerRef`. NO offerPrice — pillar
          teases pricing; plan pages keep the figure.

          serviceType: "Marketing" (canonical schema.org term). name:
          "Full-Service Marketing" (matches the page's visible identity).

          NO <LocalBusinessJsonLd> here. */}
      <ServiceJsonLd
        id={`${SITE_URL}/full-service-marketing#service`}
        name="Full-Service Marketing"
        serviceType="Marketing"
        description="Full-service marketing for Inland Empire small businesses — ads, content, social, design, web, and reviews — under one platform with one operator. Built for service businesses across Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland."
        url={`${SITE_URL}/full-service-marketing`}
        providerRef={`${SITE_URL}/#localbusiness`}
      />
    </main>
  );
}
