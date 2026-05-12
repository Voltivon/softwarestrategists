// ============================================================================
// Homepage — Phase 1 Step 7. Implements `docs/seo-briefs/home.md` per the
// AI-CEO dispatch (Human CEO decisions locked):
//   - 6 sections (testimonials section §6.5 of the brief is OMITTED entirely)
//   - Pricing teaser only — no $ figures on this page
//   - 5 cities mentioned in body (in addition to footer + JSON-LD areaServed)
//   - Phone tappable (tel:) at least twice (hero + final CTA)
//   - GA4 is global (app/layout.tsx) — do NOT re-inject here (CLAUDE.md §4)
//   - Organization JSON-LD is global; this page adds LocalBusiness (with geo)
//   - FAQ component auto-mounts FAQPage JSON-LD — do NOT duplicate
//
// All component composition. No new dependencies. No new design tokens.
// Mobile-first; clamp() floors ≤40px per CLAUDE.md §10.
//
// Hard-constraint notes:
//   - All NAP data flows from lib/business.ts (single source of truth).
//   - Service-pillar cards link only to Tier 2 pillars (no phase leak).
//   - Plans tiles link to Tier 1 plan pages (no pricing on this page).
//   - Zero fabricated metrics — no "+", "%", "trusted by", "campaigns managed".
// ============================================================================

import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FAQ, type FAQItemData } from "@/components/ui/FAQ";
import { LocalBusinessJsonLd } from "@/components/seo/LocalBusinessJsonLd";
import { BUSINESS } from "@/lib/business";

// ---------------------------------------------------------------------------
// Page metadata — per brief §6 and §9. metadataBase comes from app/layout.tsx
// so `alternates.canonical: "/"` resolves to the configured site origin.
// ---------------------------------------------------------------------------

const OG_TITLE = "Marketing & AI Automation Agency · Inland Empire";
const OG_DESCRIPTION =
  "Local SEO, AI workflows, and full-service marketing for service-area businesses in Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland. Get a free audit.";

export const metadata: Metadata = {
  // 57 chars — under CLAUDE.md §4 60-char cap. Brand suffix included. The
  // brief's original draft was 70 chars (miscounted); Human CEO shortened to
  // this variant — drops "Automation" from the <title> only (OG title and the
  // visible body copy continue to say "AI Automation"). Service slugs
  // (/ai-automation, etc.) are unaffected.
  title: "Marketing & AI Agency · Inland Empire | SoftwareStrategists",
  // 155 chars — within 140–160 band per brief §6.
  description:
    "SoftwareStrategists is the Inland Empire's marketing and AI automation agency — local SEO, AI workflows, and full-service growth for Redlands SMBs.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    url: "/",
    type: "website",
    // og:image intentionally omitted — no asset shipped yet. Better to omit
    // than ship a broken URL (per AI-CEO dispatch). TODO Phase 1 polish: ship
    // /og/home.png (1200×630, black bg, neon-green corner brackets, headline).
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    // twitter:image intentionally omitted — see og:image note above.
  },
};

// ---------------------------------------------------------------------------
// FAQ items — verbatim from brief §6 "FAQ section — 5 Q&A pairs". The FAQ
// component re-emits these exact strings into FAQPage JSON-LD so visible copy
// matches structured data per Google's guidelines + CLAUDE.md §4.
// ---------------------------------------------------------------------------

const FAQ_ITEMS: FAQItemData[] = [
  {
    question:
      "Do you only work with businesses in Redlands, or anywhere in the Inland Empire?",
    answer:
      "We serve businesses across the Inland Empire — Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland — plus surrounding cities. Most clients are within a 30-minute drive of Redlands, but we work remotely with companies anywhere in California.",
  },
  {
    question:
      "What's the difference between your AI Automation service and \"regular\" digital marketing?",
    answer:
      "Traditional digital marketing focuses on ads, SEO, and content. AI Automation goes further — we build workflows that handle lead intake, follow-up, scheduling, and customer support automatically. For most service businesses, that means more leads handled in less time, without hiring more staff. Many clients use both.",
  },
  {
    question: "How long until I see results from local SEO?",
    answer:
      "Map Pack rankings (the top 3 local results on Google) typically move within 60-90 days of starting work, assuming your Google Business Profile is verified and we have access to make changes. Organic ranking gains take 3-6 months. Paid ads and AI automation produce results in days, not months.",
  },
  {
    question: "Do I have to sign a long-term contract?",
    answer:
      "No. Our Standard and Flagship plans are month-to-month. We earn the next month by delivering the current one.",
  },
  {
    question:
      "How is SoftwareStrategists different from larger LA-based agencies?",
    answer:
      "We're based in the Inland Empire and we only serve businesses here. Our team understands the local market — cities, trade shows, seasonal patterns, competitive landscape — in a way a Los Angeles or Orange County agency can't replicate from 60 miles away. Plus, you talk to the people doing the work, not an account manager three layers removed from execution.",
  },
];

// ---------------------------------------------------------------------------
// Local helpers — small presentational atoms scoped to this page. None of
// these warrant a shared component yet; if the same pattern recurs on a
// pillar page in Step 8+, lift them into components/ui/.
// ---------------------------------------------------------------------------

/** Geometric corner-bracket frame — legacy design vocabulary from Step 4
 *  recon. Decorative only; aria-hidden so screen readers skip it. */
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

/** Numbered eyebrow — small uppercase mono-style row used above each section
 *  heading (`01. Three ways…`). Legacy "brutalist section-num" vocabulary. */
function SectionNumber({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex items-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
      <span>{n}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-[var(--color-border)] max-w-12" />
      <span className="text-[var(--color-muted)]">{label}</span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function HomePage() {
  return (
    <main className="flex-1">
      {/* ===== 1. HERO ============================================== */}
      <section
        aria-labelledby="hero-heading"
        className="relative border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-28 lg:py-36"
      >
        <CornerBrackets />
        <div className="relative mx-auto flex max-w-5xl flex-col gap-7">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            Redlands · Inland Empire · California
          </p>

          <h1
            id="hero-heading"
            className="text-[length:var(--text-h1)] font-bold leading-[1.05] tracking-tight text-[var(--color-fg)]"
          >
            The Inland Empire&apos;s{" "}
            <span className="text-[var(--color-accent)]">
              Marketing &amp; AI Automation
            </span>{" "}
            Agency
          </h1>

          <p className="max-w-2xl text-lg leading-relaxed text-[var(--color-muted)] sm:text-xl">
            We help service-area businesses in{" "}
            {BUSINESS.serviceArea.map((city, idx, arr) => (
              <span key={city}>
                <span className="text-[var(--color-fg)]">{city}</span>
                {idx === arr.length - 2
                  ? ", and "
                  : idx === arr.length - 1
                    ? " "
                    : ", "}
              </span>
            ))}
            grow with local SEO, AI workflow automation, and full-service
            marketing — without a long-term contract.
          </p>

          <div className="mt-2 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
            <Button href="/free-audit" variant="primary" size="lg">
              Get a free audit
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Talk to us
            </Button>
          </div>

          <div className="mt-4 flex flex-col gap-1 text-sm text-[var(--color-muted)] sm:flex-row sm:items-center sm:gap-3">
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

      {/* ===== 2. THREE SERVICE PILLARS ============================= */}
      <section
        aria-labelledby="pillars-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-10">
          <header className="flex flex-col gap-4">
            <SectionNumber n="01." label="What we do" />
            <h2
              id="pillars-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)] max-w-3xl"
            >
              Three ways we grow Inland Empire businesses.
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
              Most agencies do one thing well. We do three — and we sequence
              them so each one compounds the others. Pick the entry point that
              fits where your business is right now.
            </p>
          </header>

          <ul className="grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-3">
            <li>
              <Card href="/ai-automation" as="div" padding="lg" className="h-full">
                <div className="flex h-full flex-col gap-3">
                  <span className="text-[0.625rem] font-semibold uppercase tracking-widest text-[var(--color-accent)]">
                    Pillar 01
                  </span>
                  <h3 className="text-[length:var(--text-h4)] font-bold leading-tight text-[var(--color-fg)]">
                    AI Automation
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                    Custom workflows that handle lead intake, follow-up,
                    scheduling, and customer support automatically. Built on
                    the AI stack your team already uses — no proprietary
                    lock-in.
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-2 text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)]">
                    Learn more <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Card>
            </li>

            <li>
              <Card href="/local-seo" as="div" padding="lg" className="h-full">
                <div className="flex h-full flex-col gap-3">
                  <span className="text-[0.625rem] font-semibold uppercase tracking-widest text-[var(--color-accent)]">
                    Pillar 02
                  </span>
                  <h3 className="text-[length:var(--text-h4)] font-bold leading-tight text-[var(--color-fg)]">
                    Local SEO
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                    Google Business Profile optimization, Map Pack rankings,
                    on-page SEO, and review systems built for the Inland
                    Empire. The neighbors searching &quot;near me&quot; need
                    to find you first.
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-2 text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)]">
                    Learn more <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Card>
            </li>

            <li>
              <Card
                href="/full-service-marketing"
                as="div"
                padding="lg"
                className="h-full"
              >
                <div className="flex h-full flex-col gap-3">
                  <span className="text-[0.625rem] font-semibold uppercase tracking-widest text-[var(--color-accent)]">
                    Pillar 03
                  </span>
                  <h3 className="text-[length:var(--text-h4)] font-bold leading-tight text-[var(--color-fg)]">
                    Full-Service Marketing
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                    Strategy, paid ads, content, and reporting under one roof.
                    Your fractional marketing team — without the agency
                    overhead or the layers of account managers.
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-2 text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)]">
                    Learn more <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Card>
            </li>
          </ul>
        </div>
      </section>

      {/* ===== 3. WHY WORK WITH US ================================== */}
      <section
        aria-labelledby="why-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row lg:gap-16">
          <header className="flex flex-col gap-4 lg:max-w-md lg:flex-shrink-0">
            <SectionNumber n="02." label="Why us" />
            <h2
              id="why-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)]"
            >
              Built for service-area businesses in the Inland Empire.
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-muted)]">
              We&apos;re not a Los Angeles agency lobbing tactics down the I-10.
              We&apos;re based here, we serve here, and the way we work reflects
              what it takes to grow a real service business in this market.{" "}
              <Link
                href="/about"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                Learn about how we work
              </Link>
              .
            </p>
          </header>

          <ul className="grid flex-1 list-none grid-cols-1 gap-px p-0 sm:grid-cols-2 bg-[var(--color-border)]">
            <li className="flex flex-col gap-3 bg-[var(--color-bg)] p-6">
              <span className="text-[0.625rem] font-semibold uppercase tracking-widest text-[var(--color-accent)]">
                Local roots
              </span>
              <h3 className="text-[length:var(--text-h4)] font-bold leading-tight text-[var(--color-fg)]">
                We only serve the Inland Empire.
              </h3>
              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                Redlands, San Bernardino, Loma Linda, Yucaipa, Highland, and
                the surrounding cities. We know the seasonal patterns, the
                competitive landscape, and what it takes for a service
                business to win here.
              </p>
            </li>

            <li className="flex flex-col gap-3 bg-[var(--color-bg)] p-6">
              <span className="text-[0.625rem] font-semibold uppercase tracking-widest text-[var(--color-accent)]">
                AI moat
              </span>
              <h3 className="text-[length:var(--text-h4)] font-bold leading-tight text-[var(--color-fg)]">
                AI automation is a pillar, not a buzzword.
              </h3>
              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                We ship working AI workflows alongside the marketing — lead
                intake, scheduling, follow-up, and customer support that runs
                while you sleep. Most agencies still don&apos;t offer this.
              </p>
            </li>

            <li className="flex flex-col gap-3 bg-[var(--color-bg)] p-6">
              <span className="text-[0.625rem] font-semibold uppercase tracking-widest text-[var(--color-accent)]">
                Month-to-month
              </span>
              <h3 className="text-[length:var(--text-h4)] font-bold leading-tight text-[var(--color-fg)]">
                Transparent pricing, no long contracts.
              </h3>
              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                Our Standard and Flagship plans run month-to-month. We earn the
                next month by delivering the current one — not by locking you
                into a twelve-month minimum.
              </p>
            </li>

            <li className="flex flex-col gap-3 bg-[var(--color-bg)] p-6">
              <span className="text-[0.625rem] font-semibold uppercase tracking-widest text-[var(--color-accent)]">
                No middle layer
              </span>
              <h3 className="text-[length:var(--text-h4)] font-bold leading-tight text-[var(--color-fg)]">
                You talk to the people doing the work.
              </h3>
              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                No account managers three layers removed from execution. When
                you ask why something changed in your campaign, the person who
                changed it answers.
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* ===== 4. PLANS & PRICING TEASE ============================= */}
      <section
        aria-labelledby="plans-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-10">
          <header className="flex flex-col gap-4">
            <SectionNumber n="03." label="Plans" />
            <h2
              id="plans-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)] max-w-3xl"
            >
              Plans that fit how you grow.
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
              Two month-to-month engagements covering the full pillar stack.
              Both come with transparent reporting and a clear escalation path
              when you need more than the plan covers.
            </p>
          </header>

          <ul className="grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2">
            <li>
              <Card href="/standard-plan" as="div" padding="lg" className="h-full">
                <div className="flex h-full flex-col gap-3">
                  <span className="text-[0.625rem] font-semibold uppercase tracking-widest text-[var(--color-accent)]">
                    Plan 01
                  </span>
                  <h3 className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)]">
                    Standard
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                    The foundation. Local SEO, Google Business Profile
                    management, content cadence, and core reporting. Built for
                    teams ready to graduate from DIY marketing.
                  </p>
                  <p className="mt-auto pt-2 text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)]">
                    See plan details <span aria-hidden="true">→</span>
                  </p>
                </div>
              </Card>
            </li>

            <li>
              <Card href="/premium-plan" as="div" padding="lg" className="h-full">
                <div className="flex h-full flex-col gap-3">
                  <span className="text-[0.625rem] font-semibold uppercase tracking-widest text-[var(--color-accent)]">
                    Plan 02
                  </span>
                  {/* Display name renamed "Premium" → "Flagship" 2026-05-12;
                      URL slug /premium-plan unchanged per CLAUDE.md §0 slug
                      freeze. */}
                  <h3 className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)]">
                    Flagship
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                    The full pillar stack. Everything in Standard plus paid
                    ads, AI automation workflows, and faster execution
                    cycles. Built for teams ready to compound across all
                    three pillars.
                  </p>
                  <p className="mt-auto pt-2 text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)]">
                    See plan details <span aria-hidden="true">→</span>
                  </p>
                </div>
              </Card>
            </li>
          </ul>
        </div>
      </section>

      {/* ===== 5. FAQ =============================================== */}
      <section
        aria-labelledby="faq-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-4xl flex-col gap-8">
          <header className="flex flex-col gap-4">
            <SectionNumber n="04." label="FAQ" />
            <h2
              id="faq-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)]"
            >
              Frequently asked questions.
            </h2>
          </header>
          {/* FAQ component auto-mounts FaqPageJsonLd from the same items —
              do NOT add a separate FAQPage JSON-LD here. */}
          <FAQ items={FAQ_ITEMS} />
        </div>
      </section>

      {/* ===== 6. FINAL CTA ========================================= */}
      <section
        aria-labelledby="final-cta-heading"
        className="relative px-6 py-24 sm:px-10 sm:py-32"
      >
        <CornerBrackets />
        <div className="relative mx-auto flex max-w-4xl flex-col items-start gap-6 text-left">
          <SectionNumber n="05." label="Get started" />
          <h2
            id="final-cta-heading"
            className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)]"
          >
            Ready to grow in the Inland Empire?
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
            Start with a free audit. We&apos;ll look at your Google Business
            Profile, your local SEO footprint, and where AI automation could
            cut hours off your week. No obligation, no sales pitch — just the
            findings.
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

      {/* LocalBusiness JSON-LD — sibling to the global Organization JSON-LD
          mounted in app/layout.tsx. Different @type, different @id-space, no
          duplication risk. Geo per brief §7 (downtown Redlands centroid).
          aggregateRating + openingHours are intentionally omitted (honesty
          rule + AI-CEO call #1). */}
      <LocalBusinessJsonLd geo={{ latitude: 34.0556, longitude: -117.1825 }} />
    </main>
  );
}
