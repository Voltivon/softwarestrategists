// ============================================================================
// /free-audit — Phase 1 Step 7. Implements `docs/seo-briefs/free-audit.md` per
// the AI-CEO dispatch (Human CEO decisions locked):
//   - SLA: "one business day" (hero h2 + What-you-get-back section).
//   - 7 audit bullets (#7-AI-automation DROPPED; #8-prioritized fix list
//     renumbered as #7). Phrasing verbatim from brief §6.5.
//   - FAQ #1: paragraph 2 cut entirely. No "1 in 5 converts" framing.
//   - Submit button label: "Send my free audit request" (locked in
//     LeadFormClient for variant="free-audit").
//   - Single conversion path: NO links to /standard-plan, /premium-plan,
//     /ai-automation, /full-service-marketing (would compete with the form).
//     One body link to /local-seo allowed (brief §8).
//
// Hard constraints (brief §10 + CLAUDE.md):
//   - NAP from lib/business.ts (zero hard-coded phone / email / city).
//   - Single <h1>. GA4 not re-injected (lives in app/layout.tsx).
//   - <LeadForm variant="free-audit"> wires to /api/free-audit (Step 6).
//     Fields: name, email, company?, website?, goals, _hp. No drift.
//   - 5-city service area visible in FAQ #3.
//   - LeadForm privacy micro-copy links to /privacy-policy.
//   - No fabricated metrics, no testimonials, no awards (CLAUDE.md §4 honesty).
//
// JSON-LD posture (brief §7):
//   - <ServiceJsonLd> with `id`, `serviceType`, `providerRef` to shared
//     LocalBusiness @id, and free-shape Offer (price "0" + InStock + url).
//   - <FAQ> auto-mounts FaqPageJsonLd — do NOT duplicate.
//   - NO <LocalBusinessJsonLd> on this page (provider references by @id).
//   - NO <BreadcrumbList> (single-level page).
//
// Components reused (no rebuilds):
//   - <LeadForm variant="free-audit">  — Step 5/6, posts to /api/free-audit
//   - <FAQ> + <FAQItem>                 — auto-mounts FaqPageJsonLd
//   - <Button>                          — primary submit substitute is inside LeadForm
//   - <ServiceJsonLd>                   — extended for free-tier offer in Step 7
// ============================================================================

import type { Metadata } from "next";
import Link from "next/link";
import { FAQ, type FAQItemData } from "@/components/ui/FAQ";
import { LeadForm } from "@/components/ui/LeadForm";
import { ServiceJsonLd } from "@/components/seo/ServiceJsonLd";

// ---------------------------------------------------------------------------
// Page metadata — brief §6 (title/description/canonical) + §9 (OG/Twitter).
// `title.absolute` skips the layout's `%s | SoftwareStrategists` template so
// the rendered <title> is EXACTLY the brief's 58-char string (brand already
// suffixed in the brief — would otherwise double-suffix). Same pattern used
// on /contact.
// ---------------------------------------------------------------------------

const PAGE_TITLE =
  "Free Local SEO Audit · Inland Empire | SoftwareStrategists"; // 58 chars
const PAGE_DESCRIPTION =
  "Get a free local SEO audit from a real person — Google Business Profile, citations, rankings, and a prioritized fix list. Inland Empire businesses only."; // 151 chars
const OG_TITLE = "Free Local SEO Audit · Inland Empire"; // 38 chars
const OG_DESCRIPTION =
  "A real local SEO audit by a real marketer — Google Business Profile, citations, rankings, and a prioritized fix list. Free, for Inland Empire businesses."; // 154 chars

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/free-audit" },
  robots: { index: true, follow: true },
  openGraph: {
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    url: "/free-audit",
    type: "website",
    // og:image intentionally omitted — no asset shipped yet. Mirrors / and
    // /contact (better to omit than ship a broken URL). TODO Phase 1 polish:
    // ship /og/free-audit.png (1200×630, black bg, neon-green corner brackets,
    // "Free Local SEO Audit" headline).
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    // twitter:image intentionally omitted — see og:image note above.
  },
};

// ---------------------------------------------------------------------------
// FAQ items — VERBATIM from brief §6.5 + Human-CEO override (FAQ #1 paragraph
// 2 cut entirely). Both visible copy and FAQPage JSON-LD must match exactly
// per Google's structured-data guidelines + CLAUDE.md §4. The FAQ component
// auto-mounts FaqPageJsonLd from these same items — do NOT add a separate
// FAQPage JSON-LD here.
// ---------------------------------------------------------------------------

const FAQ_ITEMS: FAQItemData[] = [
  {
    question: "Is this really free? What's the catch?",
    // Human CEO override: paragraph 2 ("1 in 5 converts" framing) cut entirely.
    // The single-sentence answer is fully defensible.
    answer:
      "It's really free. No credit card, no trial, no sales pitch hidden in the report.",
  },
  {
    question: "How is this different from a free SEO tool like SEOptimer or Moz?",
    answer:
      "A tool runs a script and generates a report in 20 seconds. It's useful for general site health, but it can't see that your Google Business Profile category is technically correct but losing you customers because there's a better one your competitors are using. It can't read your actual reviews and spot patterns. A real audit, written by a person who understands the Inland Empire market, finds things tools miss.",
  },
  {
    question: "Do I need to be in the Inland Empire to get the audit?",
    answer:
      "We serve businesses across Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland. If your business is somewhere else in California and you'd still like an audit, send the form anyway and let us know in the \"What are you trying to grow?\" field. We'll let you know if we can help.",
  },
  {
    question: "Will you call me or just send the audit?",
    answer:
      "We just send the audit. No phone call required. If you have questions after reading it, you can reply to the email or use the contact page to schedule a call — but that's your choice. No phone tag, no sales follow-up sequence.",
  },
];

// ---------------------------------------------------------------------------
// Audit-scope bullets — VERBATIM from brief §6.5 with Human-CEO drops:
//   - #7 (AI automation opportunities) DROPPED.
//   - #8 (prioritized fix list) RENUMBERED as #7.
// Ship 7 bullets total.
// ---------------------------------------------------------------------------

type AuditBullet = { title: string; body: string };

const AUDIT_BULLETS: AuditBullet[] = [
  {
    title: "Google Business Profile health",
    body:
      "completeness, category accuracy, attributes, hours, photos, and verification status.",
  },
  {
    title: "Citation consistency (NAP)",
    body:
      "your business name, address, and phone across the top directories.",
  },
  {
    title: "Local rankings snapshot",
    body:
      "where you currently rank for up to 5 local keywords you care about.",
  },
  {
    title: "Top 3 competitor positions",
    body:
      "who's outranking you locally and what they're doing differently.",
  },
  {
    title: "On-page local SEO",
    body:
      "title tags, meta descriptions, location pages, internal links, and local schema markup.",
  },
  {
    title: "Review profile",
    body:
      "review count, average rating, response rate, and recency vs. your competitors.",
  },
  {
    title: "Prioritized fix list",
    body:
      "three things to fix this week, three this month, three this quarter.",
  },
];

// ---------------------------------------------------------------------------
// Local atoms — mirror the homepage / contact-page vocabulary so /free-audit
// reads as a sibling page, not a stylistic detour. Lift into components/ui/
// when a third page wants the same brackets / numbered section eyebrow.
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
// JSON-LD constants — pulled into module scope so they're computed once at
// build time. SITE_URL flips with NEXT_PUBLIC_SITE_URL per CLAUDE.md §0
// preview↔production cutover.
// ---------------------------------------------------------------------------

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.softwarestrategists.com";

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function FreeAuditPage() {
  return (
    <main className="flex-1">
      {/* ===== 1. HERO + FORM ========================================
          Brief §6 §1: h1 + h2 anti-tool framing + 4 quick value-prop bullets
          + <LeadForm variant="free-audit"> with privacy micro-copy.
          AI-CEO call: SLA = "one business day" (in h2 + in §3 body copy).
          Form sits ABOVE the audit-scope bullets so the highest-intent
          visitors (commercial intent 0.709 per brief §2) hit the form on
          first scroll. */}
      <section
        aria-labelledby="hero-heading"
        className="relative border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-28 lg:py-32"
      >
        <CornerBrackets />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
              Inland Empire · California · No catch
            </p>

            <h1
              id="hero-heading"
              className="text-[length:var(--text-h1)] font-bold leading-[1.05] tracking-tight text-[var(--color-fg)]"
            >
              Free Local SEO Audit for{" "}
              <span className="text-[var(--color-accent)]">
                Inland Empire
              </span>{" "}
              Businesses
            </h1>

            <h2 className="text-[length:var(--text-h3)] font-semibold leading-tight text-[var(--color-fg)] max-w-2xl">
              A real audit by a real marketer. In your inbox within one
              business day.
            </h2>

            <p className="max-w-xl text-base leading-relaxed text-[var(--color-muted)]">
              Most &ldquo;free SEO audits&rdquo; are 20-second tool reports
              dressed up as advice. Ours is written by a person who reads your
              Google Business Profile, your reviews, and your competitors&apos;
              listings, and tells you in plain English what to fix first.
            </p>

            <ul className="flex flex-col gap-2 text-sm text-[var(--color-muted)] sm:text-base">
              {[
                "Real human, not a script",
                "Plain-English recommendations",
                "No sales call required",
                "PDF report you can act on",
              ].map((row) => (
                <li key={row} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-1 inline-block h-2 w-2 flex-shrink-0 border-t-2 border-l-2 border-[var(--color-accent)]"
                  />
                  <span>{row}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Form rail — sits to the right on desktop, stacks below the hero
              copy on mobile so commercial-intent visitors still hit it within
              one scroll on a 375px viewport. */}
          <aside
            id="audit-form"
            aria-labelledby="form-heading"
            className="flex flex-col gap-5 lg:pl-8 lg:border-l lg:border-[var(--color-border)]"
          >
            <header className="flex flex-col gap-2">
              <h2
                id="form-heading"
                className="text-[length:var(--text-h4)] font-bold leading-tight text-[var(--color-fg)]"
              >
                Request your free audit.
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                Five quick fields. We&rsquo;ll email your audit within one
                business day.
              </p>
            </header>

            <LeadForm variant="free-audit" />

            <p className="text-xs leading-relaxed text-[var(--color-muted)]">
              By submitting, you agree to our{" "}
              <Link
                href="/privacy-policy"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </aside>
        </div>
      </section>

      {/* ===== 2. WHAT WE AUDIT ======================================
          Brief §6 §2: h2 "What we actually check." + 7 bullets mirroring the
          AI-Overview categories from brief §3 so the page is citation-eligible
          for the AI Overview block on the primary SERP. ONE body-copy link to
          /local-seo per brief §8 (the only allowed Tier-2 link on this page). */}
      <section
        aria-labelledby="audit-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-10">
          <header className="flex flex-col gap-4">
            <SectionNumber n="01." label="What we audit" />
            <h2
              id="audit-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)] max-w-3xl"
            >
              What we actually check.
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
              The audit covers the same ground we work on for{" "}
              <Link
                href="/local-seo"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                local SEO clients
              </Link>{" "}
              — Google Business Profile, citations, rankings, on-page
              fundamentals, and reviews — plus a prioritized fix list you can
              run with whether you hire us or not.
            </p>
          </header>

          <ul className="grid list-none grid-cols-1 gap-px p-0 sm:grid-cols-2 bg-[var(--color-border)]">
            {AUDIT_BULLETS.map((b, idx) => (
              <li
                key={b.title}
                className="flex flex-col gap-2 bg-[var(--color-bg)] p-6"
              >
                <span className="text-[0.625rem] font-semibold uppercase tracking-widest text-[var(--color-accent)]">
                  Check {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[length:var(--text-h4)] font-bold leading-tight text-[var(--color-fg)]">
                  {b.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                  {b.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== 3. WHAT YOU GET BACK =================================
          Brief §6 §3: h2 + 2-3 sentences describing the PDF deliverable +
          SLA copy. AI-CEO call: "one business day" with the hedge sentence
          allowed per brief direction. */}
      <section
        aria-labelledby="deliverable-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-4xl flex-col gap-8">
          <header className="flex flex-col gap-4">
            <SectionNumber n="02." label="The deliverable" />
            <h2
              id="deliverable-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)]"
            >
              What lands in your inbox.
            </h2>
          </header>

          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
            <p>
              A PDF, eight to twelve pages, written in plain English. Each
              section shows what we found, why it matters for your business,
              and what to do about it — ordered by impact, not by checklist
              order.
            </p>
            <p>
              We deliver your audit within one business day. If something
              delays us, we&rsquo;ll email you and say so — no silent
              radio-static.
            </p>
          </div>
        </div>
      </section>

      {/* ===== 4. HOW IT WORKS =======================================
          Brief §6 §4: 3-step process at ~60 words total. Light copy, heavy
          rhythm — three numbered tiles mirror the homepage's three-pillar
          card grid so the visual cadence is consistent across the site. */}
      <section
        aria-labelledby="process-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-10">
          <header className="flex flex-col gap-4">
            <SectionNumber n="03." label="How it works" />
            <h2
              id="process-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)] max-w-3xl"
            >
              How the audit works, step by step.
            </h2>
          </header>

          <ol className="grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Send the form",
                body:
                  "Five fields: your name, email, business, website, and what you’re trying to grow. Sixty seconds.",
              },
              {
                step: "02",
                title: "We run the audit",
                body:
                  "A real marketer reviews your Google Business Profile, citations, rankings, reviews, and on-page SEO.",
              },
              {
                step: "03",
                title: "PDF in your inbox",
                body:
                  "You get a plain-English report with a prioritized fix list — within one business day.",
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

      {/* ===== 5. FAQ ================================================
          Brief §6 §5: h2 + 4 Q/A pairs (FAQ #1 paragraph 2 cut per Human-CEO
          override). <FAQ> auto-mounts <FaqPageJsonLd> from FAQ_ITEMS — do
          NOT add a separate FAQPage JSON-LD here. */}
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
              Free audit questions, answered.
            </h2>
          </header>
          <FAQ items={FAQ_ITEMS} />
        </div>
      </section>

      {/* Service JSON-LD — required on this page per brief §7. References the
          shared LocalBusiness `@id` via `providerRef` so Google consolidates
          this Service under the same entity emitted on / and /contact. The
          Offer carries `price: "0"` + `availability: InStock` + per-Offer
          `url` so Merchant-style validators see the free-tier correctly.
          NO <LocalBusinessJsonLd> on this page — that block lives only on /
          and /contact and is referenced by @id here. */}
      <ServiceJsonLd
        id={`${SITE_URL}/free-audit#service`}
        name="Free Local SEO Audit"
        serviceType="Local SEO Audit"
        description="A free local SEO audit delivered by a real marketer — covers Google Business Profile, citations, local rankings, on-page SEO, and a prioritized fix list."
        url={`${SITE_URL}/free-audit`}
        providerRef={`${SITE_URL}/#localbusiness`}
        offer={{
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/free-audit`,
        }}
      />

      {/* Note: this page does NOT render the NAP block in visible body —
          form is the conversion channel; the FAQ #3 5-city list is hard-coded
          verbatim from brief §6.5 to preserve FAQPage-JSON-LD parity (the
          tradeoff: a slight SSoT exception in FAQ copy in exchange for the
          structured-data verbatim match Google requires). Phone + email live
          in the footer (lib/business.ts → <Footer />). The privacy link and
          /local-seo / /contact internal links above complete the page's
          internal-link surface per brief §8. */}
    </main>
  );
}
