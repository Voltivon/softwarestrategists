// ============================================================================
// /local-seo — Phase 1 Step 8 (Tier 2 pillar). Implements
// `docs/seo-briefs/local-seo.md` per the AI-CEO Phase B dispatch
// (Human-CEO calls locked 2026-05-12).
//
// What's locked:
//   - Plan display names: "Flagship Plan" (NOT "Premium"). Slug /premium-plan
//     unchanged per CLAUDE.md §0 slug freeze.
//   - NO visible dollar amounts — body, hero, FAQ, JSON-LD description.
//   - Audit-led CTA → /free-audit (special weight here: /free-audit's KD-14
//     win pairs directly with this pillar's KD-37 primary).
//   - 5 audit/optimize categories: GBP health / NAP citations / on-page local
//     SEO / review profile / local rankings tracking — mirrors /free-audit's
//     7-bullet AI-Overview category breakdown for topical-authority signal.
//   - 7 Tier 3 ServiceCards rendered as PLAIN TEXT only (no hrefs — Phase 1
//     phase-leak guard via ServiceCard's type-safe no-href prop).
//   - 6 FAQ Q/A pairs (per brief §6.5; FAQ #5 rewritten 2026-05-12 to drop
//     visible dollar amounts).
//   - Plan-bullet phrasing VERBATIM (the 9 Standard A bullets render exactly
//     as on /standard-plan — no paraphrasing per dispatch hard constraint).
//
// Hard constraints (CLAUDE.md §0 + §4 + brief §10):
//   - NAP from lib/business.ts (zero hard-coded phone / email / city).
//   - Single <h1>. GA4 not re-injected (lives in app/layout.tsx).
//   - Service JSON-LD with providerRef (shared LocalBusiness @id) + NO
//     offerPrice — pillar teases pricing; plan pages keep the figure.
//   - <FAQ> auto-mounts FaqPageJsonLd — do NOT duplicate.
//   - NO <LocalBusinessJsonLd> on this page (referenced by @id only).
//   - NO <BreadcrumbList> (omit on pillar; emit on Phase 2 Tier 3 children).
//   - No fabricated metrics — Local Falcon scan key is documented in the
//     brief, never visible on this page as a hard number.
//   - 5-city service area visible in body (hero subhead + FAQ #3).
//
// Component composition: reuses <FAQ>, <FAQItem>, <Button>, <ServiceCard>,
// <ServiceJsonLd>. CornerBrackets / SectionNumber / Bullet atoms duplicated
// (consistent with /, /contact, /free-audit, /standard-plan, /premium-plan,
// /ai-automation).
// ============================================================================

import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { FAQ, type FAQItemData } from "@/components/ui/FAQ";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ServiceJsonLd } from "@/components/seo/ServiceJsonLd";
import { BUSINESS } from "@/lib/business";

// ---------------------------------------------------------------------------
// Page metadata — brief §6 (title/description) + §9 (OG/Twitter).
// Title revised to 54 chars (brief's original "Redlands & Inland Empire" was
// 65 chars — over the cap). Redlands anchor moves to h1 + body + OG desc.
// ---------------------------------------------------------------------------

const PAGE_TITLE =
  "Local SEO Agency · Inland Empire | SoftwareStrategists"; // 54 chars
const PAGE_DESCRIPTION =
  "Local SEO agency for Redlands and the Inland Empire — Google Business Profile, citations, on-page, reviews, and geo-grid tracking. Get a free local SEO audit."; // 158 chars
const OG_TITLE = "Local SEO Agency · Redlands & Inland Empire"; // 44 chars
const OG_DESCRIPTION =
  "Local SEO for Redlands and the Inland Empire — Google Business Profile, citations, reviews, geo-grid tracking, and on-page SEO. Free audit first. Honest timelines. One platform, one operator."; // 191 chars

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/local-seo" },
  robots: { index: true, follow: true },
  openGraph: {
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    url: "/local-seo",
    type: "website",
    // og:image intentionally omitted — same posture as the other Phase 1
    // pages. TODO Phase 1 polish: ship /og/local-seo.png (1200×630).
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
  },
};

// ---------------------------------------------------------------------------
// 5 audit / optimize categories — brief §6 §3. Mirror the /free-audit
// AI-Overview category breakdown to maximize topical-authority signal for
// the Local SEO cluster. Eyebrow labels (NOT h3s) preserve the h1+h2-only
// hierarchy.
// ---------------------------------------------------------------------------

type AuditCategory = {
  label: string;
  blurb: string;
  /** Which platform feature delivers the category. */
  platformNote: string;
};

const AUDIT_CATEGORIES: AuditCategory[] = [
  {
    label: "Google Business Profile health",
    blurb:
      "Completeness, category accuracy, attributes, hours, photos, verification, and a monthly post cadence — your highest-leverage local-SEO surface.",
    platformNote:
      "Standard plan ships the live GBP performance dashboard, Q&A monitoring with alerts, and GBP Shield listing change alerts.",
  },
  {
    label: "Citation consistency (NAP)",
    blurb:
      "Your business name, address, and phone, matching exactly across the top directories — small inconsistencies cost Map Pack rank.",
    platformNote:
      "Standard plan ships the citation & NAP scorecard so the discrepancies are visible before they hurt you.",
  },
  {
    label: "On-page local SEO",
    blurb:
      "Title tags, meta descriptions, location pages, internal links, and local schema markup — the fundamentals that earn organic visibility under the Map Pack.",
    platformNote:
      "Standard plan ships the on-site SEO audit panel and the schema markup health check.",
  },
  {
    label: "Review profile",
    blurb:
      "Review count, velocity, response rate, and spam flagging — the prominence signal that decides whether you enter the Pack at all.",
    platformNote:
      "Standard plan ships AI-drafted review responses (manager-approved), the automated review request system, and the spam review flagging & dispute tracker.",
  },
  {
    label: "Local rankings tracking",
    blurb:
      "A 5-keyword baseline, a 7×7 geo-grid heatmap, and top-3 competitor tracking — so you can see whether rank is moving and where.",
    platformNote:
      "Standard plan ships keyword rank tracking (top 5), the 7×7 geo-grid heatmap, and competitor rank tracking.",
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
    title: "Google Business Profile Optimization",
    description:
      "Full GBP audit + ongoing optimization: categories, attributes, hours, photos, posts, Q&A monitoring, and listing change alerts.",
  },
  {
    title: "Citation & NAP Cleanup",
    description:
      "Your name, address, and phone made consistent across the top directories — discrepancies fixed before they cost you Map Pack rank.",
  },
  {
    title: "Geo-Grid Rank Tracking",
    description:
      "A 7×7 geo-grid heatmap of your top 5 keywords across your service area — tracked weekly, with the top-3 competitors mapped alongside.",
  },
  {
    title: "Local Schema Markup",
    description:
      "LocalBusiness, Service, and FAQPage schema deployed and monitored so search engines (and Google&rsquo;s AI Overview) parse your pages cleanly.",
  },
  {
    title: "On-Page Local SEO Audit",
    description:
      "Title tags, meta descriptions, internal links, and location-page hierarchy reviewed against the Inland Empire competitive set.",
  },
  {
    title: "Google Business Profile Shield Monitoring",
    description:
      "Real-time alerts when something changes on your GBP — categories, hours, suggested edits, photo removals — so suspensions don&rsquo;t catch you sleeping.",
  },
  {
    title: "Service-Area City Pages",
    description:
      "Per-city landing pages for Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland — built to rank for &ldquo;<city> + <service>&rdquo; queries.",
  },
];

// ---------------------------------------------------------------------------
// Plan-bullet phrasing — VERBATIM from /standard-plan brief §6.5 (Category A,
// 9 bullets). Dispatch hard constraint: NO paraphrasing. These appear in §5
// ("The platform") as proof the Local SEO platform is real product, not
// vaporware.
// ---------------------------------------------------------------------------

const STANDARD_PLATFORM_BULLETS: string[] = [
  "Live GBP performance dashboard",
  "Keyword rank tracking (top 5)",
  "7×7 geo-grid heatmap",
  "Q&A monitoring with alerts",
  "Citation & NAP scorecard",
  "GBP Shield (listing change alerts)",
  "On-site SEO audit panel",
  "Schema markup health check",
  "Competitor rank tracking",
];

// ---------------------------------------------------------------------------
// FAQ items — VERBATIM from brief §6.5 with FAQ #5 dollar amounts dropped
// per 2026-05-12 pricing-visibility decision. Meaning preserved.
// <FAQ> auto-mounts FaqPageJsonLd — do NOT duplicate.
// ---------------------------------------------------------------------------

const FAQ_ITEMS: FAQItemData[] = [
  {
    question: "How long until I see local SEO results?",
    answer:
      "Map Pack rankings (the top 3 local results on Google) typically move within 60-90 days of starting, assuming your Google Business Profile is verified and we have access to make changes. Organic ranking gains take 3-6 months. We don't promise faster than that because anyone who does is overstating what's actually possible.",
  },
  {
    question: "Can you guarantee I'll rank in the local 3-pack?",
    answer:
      "No, and we'll push back if any agency promises that. Google's local algorithm weights proximity, relevance, and prominence — proximity is fixed to your address, relevance is what we optimize (GBP, citations, on-page, schema), and prominence builds over time (reviews, links, mentions). We can defensibly improve all three; we can't guarantee a specific rank.",
  },
  {
    question: "Do you only work with Redlands businesses?",
    answer:
      "We serve businesses across Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland directly, plus surrounding Inland Empire communities. Most clients are within a 30-minute drive of Redlands. We work with select California-wide service businesses too, especially multi-location operations — get in touch and we'll let you know.",
  },
  {
    question: "What's the difference between local SEO and regular SEO?",
    answer:
      "Regular SEO targets organic search results — the standard 10 blue links. Local SEO targets the Map Pack (top 3 with the map) and “near me” queries. They use overlapping but different tactics: regular SEO is more about backlinks and content depth; local SEO is more about Google Business Profile, citations, reviews, and on-page location signals. Most service businesses need local SEO first.",
  },
  {
    question: "Do you offer local SEO packages?",
    // 2026-05-12 pricing-visibility refactor: dollar amounts removed. The
    // answer still names both plans and routes to the free audit, but no
    // longer prints the monthly figure.
    answer:
      "Yes. Local SEO is the core of our Standard plan — that includes the live GBP dashboard, keyword rank tracking, 7×7 geo-grid heatmap, citation & NAP scorecard, on-site SEO audit panel, schema markup health check, competitor rank tracking, GBP Shield, and Q&A monitoring. The Flagship plan adds the custom website, lead capture + self-booking, and CRM integrations. Start with a free audit and we'll recommend the plan that fits.",
  },
  {
    question: "How do you actually measure local SEO results?",
    answer:
      "Three signals: (1) Map Pack rank for your top 5 keywords, tracked weekly; (2) average grid rank (AGR) from a 7×7 geo-grid heatmap across your service area — this shows whether you rank from one ZIP or from all of them; (3) call volume and lead volume from GBP, tracked through the dashboard. We can't claim we moved a metric we don't measure — the dashboard is how we hold ourselves to that.",
  },
];

// ---------------------------------------------------------------------------
// Local atoms — mirror the homepage / contact / free-audit / standard-plan /
// premium-plan / ai-automation vocabulary. (Lift into components/ui/ in a
// future cleanup pass.)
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

export default function LocalSEOPage() {
  return (
    <main className="flex-1">
      {/* ===== 1. HERO — VALUE PROP + FREE-AUDIT CTA ================
          Brief §6 §1. Hero subhead h2 names all 5 cities (PASF +
          geo-anchored secondary keyword coverage). Primary CTA → /free-audit
          (special weight: /free-audit already wins KD-14 for "free local
          seo audit"). Tappable phone in the rail. */}
      <section
        aria-labelledby="hero-heading"
        className="relative border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-28 lg:py-32"
      >
        <CornerBrackets />
        <div className="relative mx-auto flex max-w-5xl flex-col gap-7">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            Local SEO · Redlands · Inland Empire
          </p>

          <h1
            id="hero-heading"
            className="text-[length:var(--text-h1)] font-bold leading-[1.05] tracking-tight text-[var(--color-fg)]"
          >
            <span className="text-[var(--color-accent)]">Local SEO</span> Agency
            for Redlands &amp; the Inland Empire
          </h1>

          <h2 className="text-[length:var(--text-h3)] font-semibold leading-tight text-[var(--color-fg)] max-w-3xl">
            Map Pack rankings, reviews, and citations — for{" "}
            {BUSINESS.serviceArea.map((city, idx, arr) => (
              <span key={city}>
                {city}
                {idx === arr.length - 2
                  ? ", and "
                  : idx === arr.length - 1
                    ? "."
                    : ", "}
              </span>
            ))}
          </h2>

          <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
            Local SEO that runs on a live dashboard. We optimize your Google
            Business Profile, fix your citations, track your geo-grid rankings
            every week, and answer your reviews — all from one platform you
            can see anytime.
          </p>

          <ul className="flex flex-col gap-2 list-none p-0 m-0 text-sm text-[var(--color-muted)] sm:text-base">
            {[
              "Free local SEO audit",
              "Transparent pricing",
              "Built for service businesses",
              "One platform, one operator",
            ].map((row) => (
              <Bullet key={row}>{row}</Bullet>
            ))}
          </ul>

          <div className="mt-2 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
            <Button href="/free-audit" variant="primary" size="lg">
              Start with a free local SEO audit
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

      {/* ===== 2. WHAT LOCAL SEO ACTUALLY MOVES =====================
          Brief §6 §2. Plain-English definition in operator terms. Honest
          timeline framing (60-90 days Map Pack / 3-6 months organic). One
          internal-link mention to /ai-automation per brief §8. */}
      <section
        aria-labelledby="definition-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-4xl flex-col gap-6">
          <header className="flex flex-col gap-4">
            <SectionNumber n="01." label="What it moves" />
            <h2
              id="definition-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)]"
            >
              What local SEO actually moves.
            </h2>
          </header>

          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
            <p>
              Local SEO moves five things that decide whether a service
              business gets the next call: Map Pack rank, Google Business
              Profile visibility, review velocity, citation consistency, and
              call volume from &ldquo;near me&rdquo; searches. Everything else
              in local SEO is a means to one of those five ends.
            </p>
            <p>
              For local small businesses, that means the work happens largely
              on your Google Business Profile, your reviews, and on-page
              signals tuned to your service area — not the abstract
              link-building campaigns that work for national SEO.
            </p>
            <p>
              Local SEO moves slowly — most clients see Map Pack rank changes
              in 60-90 days and organic ranking changes in 3-6 months. We say
              that upfront because most agencies don&rsquo;t.
            </p>
            <p>
              Most local SEO runs alongside{" "}
              <Link
                href="/ai-automation"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                AI automation
              </Link>{" "}
              on the same platform — one operator instead of two vendors.
            </p>
          </div>
        </div>
      </section>

      {/* ===== 3. WHAT WE AUDIT AND OPTIMIZE ========================
          Brief §6 §3. 5 categories (eyebrow labels, NOT h3s — protects the
          h1+h2-only hierarchy). Each gets plain English + the platform
          feature that delivers it. */}
      <section
        aria-labelledby="categories-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-10">
          <header className="flex flex-col gap-4">
            <SectionNumber n="02." label="Scope" />
            <h2
              id="categories-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)] max-w-3xl"
            >
              What we audit and optimize.
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
              Five categories cover every Local SEO engagement we run. The
              free audit reports back on all five before we propose anything.
            </p>
          </header>

          <ul className="grid list-none grid-cols-1 gap-px p-0 sm:grid-cols-2 bg-[var(--color-border)]">
            {AUDIT_CATEGORIES.map((cat) => (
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
                <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                  {cat.platformNote}
                </p>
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
              Local SEO services we ship across the Inland Empire.
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
              Each service maps directly to a platform feature you can see in
              the dashboard — not an abstract deliverable on a slide.
            </p>
          </header>

          <ul className="grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {TIER3_SERVICES.map((svc) => (
              <li key={svc.title}>
                <ServiceCard
                  eyebrow="Local SEO"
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

      {/* ===== 5. THE PLATFORM — WHAT YOU CAN SEE ===================
          Brief §6 §5. 9 Standard plan Category A bullets VERBATIM (per
          dispatch hard constraint — no paraphrasing). One link to each plan
          page. No visible dollar amounts. */}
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
              The local SEO platform you can see.
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
              Every Local SEO capability we ship runs through a dashboard you
              log into. No black-box monthly &ldquo;we did SEO&rdquo; report.
            </p>
          </header>

          <div className="flex flex-col gap-6">
            <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
              Local SEO capabilities (Standard plan)
            </span>
            <ul className="grid grid-cols-1 gap-2.5 list-none p-0 m-0 sm:grid-cols-2">
              {STANDARD_PLATFORM_BULLETS.map((b) => (
                <Bullet key={b}>{b}</Bullet>
              ))}
            </ul>

            <div className="flex flex-col gap-3 pt-4 border-t border-[var(--color-border)]">
              <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-[0.9375rem]">
                These capabilities ship as part of the{" "}
                <Link
                  href="/standard-plan"
                  className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
                >
                  Standard plan
                </Link>
                .
              </p>
              <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-[0.9375rem]">
                For multi-location operations and integrated CRM (Housecall
                Pro, Jobber, ServiceTitan), see{" "}
                <Link
                  href="/premium-plan"
                  className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
                >
                  the Flagship plan
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 6. WHY US — INLAND EMPIRE MOAT =======================
          Brief §6 §6. 3 differentiators + cross-pillar weave to
          /ai-automation and /full-service-marketing + /about. */}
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
              Why a local Inland Empire SEO agency, not a national platform.
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-muted)]">
              Most of our local SEO work pairs naturally with{" "}
              <Link
                href="/ai-automation"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                AI automation
              </Link>
              . For the full marketing stack (ads + content + website), see{" "}
              <Link
                href="/full-service-marketing"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                full-service marketing
              </Link>
              .{" "}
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
                We track the actual Inland Empire competitive landscape — who
                is ranking in Redlands, San Bernardino, and Highland — because
                we are scanning our own GBP from a 5×5 Local Falcon grid every
                week.
              </p>
            </li>
            <li className="flex flex-col gap-3 bg-[var(--color-bg)] p-6">
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                One roof
              </span>
              <p className="text-sm leading-relaxed text-[var(--color-fg)] sm:text-[0.9375rem]">
                Local SEO, AI automation, reviews, content, and the website
                (Flagship) all run from one platform with one operator. Most
                national local SEO platforms sit on top of a marketing stack
                you assemble yourself.
              </p>
            </li>
            <li className="flex flex-col gap-3 bg-[var(--color-bg)] p-6">
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Honest scope
              </span>
              <p className="text-sm leading-relaxed text-[var(--color-fg)] sm:text-[0.9375rem]">
                Map Pack rank takes 60-90 days. Organic ranking takes 3-6
                months. We say that upfront because the SERP is full of vague
                &ldquo;fast results&rdquo; promises.
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* ===== 7. FAQ ===============================================
          Brief §6 §7 + §6.5. 6 Q/A pairs (FAQ #5 dollar amounts dropped
          per 2026-05-12 pricing-visibility decision). <FAQ> auto-mounts
          FaqPageJsonLd — do NOT duplicate. */}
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
              Local SEO, common questions.
            </h2>
          </header>
          <FAQ items={FAQ_ITEMS} />
        </div>
      </section>

      {/* ===== 8. FINAL CTA =========================================
          Brief §6 §8. Audit-led close — special weight here, /free-audit's
          KD-14 win pairs directly with this pillar's KD-37 primary. */}
      <section
        aria-label="Get started"
        className="relative px-6 py-24 sm:px-10 sm:py-32"
      >
        <CornerBrackets />
        <div className="relative mx-auto flex max-w-4xl flex-col items-start gap-6 text-left">
          <SectionNumber n="07." label="Get started" />
          <p className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)] max-w-3xl">
            Get your free local SEO audit — Map Pack snapshot, citation
            scorecard, on-page review, and a prioritized fix list.
          </p>
          <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
            We&rsquo;ll tell you what to fix this week, this month, and this
            quarter — whether you hire us or not.
          </p>

          <div className="mt-2 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
            <Button href="/free-audit" variant="primary" size="lg">
              Get a free local SEO audit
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
          teases pricing; plan pages keep the visible-on-search figure.

          NO <LocalBusinessJsonLd> here — referenced by @id. */}
      <ServiceJsonLd
        id={`${SITE_URL}/local-seo#service`}
        name="Local SEO"
        serviceType="Local SEO"
        description="Local SEO services for Inland Empire businesses — Google Business Profile optimization, citation cleanup, on-page SEO, review management, geo-grid rank tracking, and competitor monitoring. Delivered on one platform alongside AI automation and full-service marketing."
        url={`${SITE_URL}/local-seo`}
        providerRef={`${SITE_URL}/#localbusiness`}
      />
    </main>
  );
}
