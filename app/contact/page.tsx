// ============================================================================
// Contact page — Phase 1 Step 7 (Contact). Implements `docs/seo-briefs/contact.md`.
//
// AI CEO calls already resolved (brief §14 — Frontend uses these defaults):
//   1. Response-time SLA copy — OMITTED from body (form's success message
//      keeps the "within one business day" line inside LeadFormClient).
//   2. Hours — OMITTED in BOTH visible NAP and JSON-LD openingHoursSpecification.
//   3. OG image — REUSE homepage approach (omit `images` until /og/home.png ships).
//   4. Pricing-tier links — OMITTED from this page.
//
// Hard constraints (brief §13 + CLAUDE.md):
//   - No phase leak. All internal links are Phase 1 routes only.
//   - NAP from lib/business.ts. Zero hard-coded phone / email / city.
//   - No fabricated metrics. Single <h1>. GA4 already in app/layout.tsx.
//   - <LocalBusinessJsonLd> emits the SHARED @id with the homepage (brief §10).
//   - 5-city service area visible in body.
//   - Phone + email tappable; <GBPMap> iframe has title attr.
//
// Components reused (no rebuilds):
//   - <NAPBlock>           — visible NAP atop hero, sourced from lib/business.ts
//   - <LeadForm variant="contact"> — wires to /api/contact (Step 6)
//   - <GBPMap>             — centered on 34.0556, -117.1825 (matches JSON-LD geo)
//   - <FAQ> + <FAQItem>    — auto-mounts FaqPageJsonLd from the same items
//   - <LocalBusinessJsonLd pageUrl="/contact" geo={...}> — shared @id w/ homepage
//   - <Button>             — primary tel CTA in hero
// ============================================================================

import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { FAQ, type FAQItemData } from "@/components/ui/FAQ";
import { GBPMap } from "@/components/ui/GBPMap";
import { LeadForm } from "@/components/ui/LeadForm";
import { NAPBlock } from "@/components/ui/NAPBlock";
import { LocalBusinessJsonLd } from "@/components/seo/LocalBusinessJsonLd";
import { BUSINESS } from "@/lib/business";

// ---------------------------------------------------------------------------
// Page metadata — brief §6 (title/description), §9 (OG/Twitter).
// `title.absolute` skips the layout's `%s | SoftwareStrategists` template so
// the rendered <title> is EXACTLY the brief's 58-char string (brand already
// suffixed in the brief — would otherwise double-suffix).
// ---------------------------------------------------------------------------

const PAGE_TITLE =
  "Contact SoftwareStrategists · Marketing Agency Redlands CA"; // 58 chars
// Phone + email interpolate from lib/business.ts so any future NAP change in
// CLAUDE.md §0 propagates to metadata without a second hand-edit
// (Code Reviewer single-source-of-truth cleanup, post-Step-9 audit).
const PAGE_DESCRIPTION = `Contact SoftwareStrategists — marketing and AI automation agency in Redlands, CA. Serving the Inland Empire. Send a message or call ${BUSINESS.telephoneDisplay} today.`; // 151 chars
const OG_DESCRIPTION = `Send a message or call ${BUSINESS.telephoneDisplay}. SoftwareStrategists is the Inland Empire's marketing and AI automation agency — serving Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland.`; // 189 chars

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/contact" },
  robots: { index: true, follow: true },
  openGraph: {
    title: PAGE_TITLE,
    description: OG_DESCRIPTION,
    url: "/contact",
    type: "website",
    // og:image intentionally omitted (AI CEO call #3) — reuse homepage's
    // approach of shipping without an OG asset until /og/home.png lands.
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: OG_DESCRIPTION,
    // twitter:image intentionally omitted — see og:image note above.
  },
};

// ---------------------------------------------------------------------------
// FAQ items — VERBATIM from brief §6.5. Both visible copy and FAQPage JSON-LD
// must match exactly per Google's structured-data guidelines + CLAUDE.md §4.
// The FAQ component auto-mounts FaqPageJsonLd from these same items — do NOT
// add a separate FAQPage JSON-LD here.
// ---------------------------------------------------------------------------

const FAQ_ITEMS: FAQItemData[] = [
  {
    question: "Which cities in the Inland Empire do you serve?",
    answer:
      "We serve Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland directly, plus surrounding Inland Empire communities. Most client work is done remotely with on-site visits scheduled when needed. If you're outside the Inland Empire and want to work with us, send a message — we work with select California-wide clients too.",
  },
  {
    question: "What information should I include when I reach out?",
    answer: `The more context you share, the more useful our reply. Helpful details: your business name, your website (if you have one), the main thing you're trying to fix or grow, your current marketing budget (rough range is fine), and the best way to reach you. If you'd rather talk first, call ${BUSINESS.telephoneDisplay}.`,
  },
  {
    question: "Can I just call instead of using the form?",
    answer: `Yes. Call ${BUSINESS.telephoneDisplay} or email ${BUSINESS.email}. The form is the fastest way to give us context up front, but calls and emails reach the same team.`,
  },
];

// ---------------------------------------------------------------------------
// Local atoms — small presentational pieces scoped to this page. Mirrors the
// homepage's CornerBrackets / SectionNumber vocabulary so /contact feels like
// a sibling page, not a stylistic detour. Lift these into components/ui/ in
// Step 8 if a pillar page also needs them.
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

export default function ContactPage() {
  return (
    <main className="flex-1">
      {/* ===== 1. HERO + NAP =========================================
          Brief §6 §1: h1 = "Contact SoftwareStrategists", h2 framing,
          visible NAP, 3 pillar links in a single sentence, free-audit CTA,
          tappable tel + mailto via NAPBlock + an explicit primary phone CTA. */}
      <section
        aria-labelledby="hero-heading"
        className="relative border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-28 lg:py-32"
      >
        <CornerBrackets />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-7">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
              Redlands · Inland Empire · California
            </p>

            <h1
              id="hero-heading"
              className="text-[length:var(--text-h1)] font-bold leading-[1.05] tracking-tight text-[var(--color-fg)]"
            >
              Contact{" "}
              <span className="text-[var(--color-accent)]">
                SoftwareStrategists
              </span>
              .
            </h1>

            <h2 className="text-[length:var(--text-h3)] font-semibold leading-tight text-[var(--color-fg)] max-w-2xl">
              Get in touch with the Inland Empire&rsquo;s marketing &amp; AI
              automation agency.
            </h2>

            <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
              SoftwareStrategists builds{" "}
              <Link
                href="/ai-automation"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                AI automation
              </Link>{" "}
              workflows, runs{" "}
              <Link
                href="/local-seo"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                local SEO
              </Link>{" "}
              campaigns, and delivers{" "}
              <Link
                href="/full-service-marketing"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                full-service marketing
              </Link>{" "}
              for businesses across the Inland Empire. Send a message below,
              call us, or email — whichever&rsquo;s fastest.
            </p>

            <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
              If you&rsquo;d rather start with a free audit of your current
              marketing, you can{" "}
              <Link
                href="/free-audit"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                request one here
              </Link>
              .
            </p>

            <div className="mt-2 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
              <Button
                href={`tel:${BUSINESS.telephone}`}
                variant="primary"
                size="lg"
                showArrow={false}
              >
                Call {BUSINESS.telephoneDisplay}
              </Button>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="text-sm font-semibold uppercase tracking-widest text-[var(--color-fg)] no-underline transition-colors hover:text-[var(--color-accent)] focus-visible:text-[var(--color-accent)] break-all"
              >
                {BUSINESS.email}
              </a>
            </div>
          </div>

          {/* NAP rail — full labeled NAP + 5-city service area. Sits to the
              right on desktop, stacks below copy on mobile. */}
          <aside className="lg:pl-8 lg:border-l lg:border-[var(--color-border)]">
            <NAPBlock />
          </aside>
        </div>
      </section>

      {/* ===== 2. CONTACT FORM =======================================
          Brief §6 §2: h2 "Send us a message.", <LeadForm variant="contact">
          posts to /api/contact (Step 6). Privacy micro-copy beneath the
          submit button references /privacy-policy. The form's success state
          (inside LeadFormClient) carries the response-time language; the
          page body itself does NOT advertise an SLA (AI CEO call #1). */}
      <section
        aria-labelledby="form-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-3xl flex-col gap-10">
          <header className="flex flex-col gap-4">
            <SectionNumber n="01." label="Send a message" />
            <h2
              id="form-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)]"
            >
              Send us a message.
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-muted)]">
              Tell us what you&rsquo;re working on. The more context up front,
              the more useful the reply.
            </p>
          </header>

          <LeadForm variant="contact" />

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
        </div>
      </section>

      {/* ===== 3. SERVICE AREA + MAP =================================
          Brief §6 §3: h2 framing + map embed centered on the GBP location +
          5-city sentence. <GBPMap /> already sets the iframe title attr
          (a11y) and `loading="lazy"` (perf). */}
      <section
        aria-labelledby="area-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-10">
          <header className="flex flex-col gap-4">
            <SectionNumber n="02." label="Service area" />
            <h2
              id="area-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)] max-w-3xl"
            >
              Where we work &mdash; the Inland Empire.
            </h2>
            <p className="max-w-3xl text-base leading-relaxed text-[var(--color-muted)]">
              We serve businesses in{" "}
              {BUSINESS.serviceArea.map((city, idx, arr) => (
                <span key={city}>
                  <span className="text-[var(--color-fg)] font-semibold">
                    {city}
                  </span>
                  {idx === arr.length - 2
                    ? ", and "
                    : idx === arr.length - 1
                      ? " "
                      : ", "}
                </span>
              ))}
              and surrounding Inland Empire communities. Most engagements are
              run remotely, with on-site visits scheduled when the work calls
              for it.{" "}
              <Link
                href="/about"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                Learn how we work
              </Link>
              .
            </p>
          </header>

          <GBPMap />
        </div>
      </section>

      {/* ===== 4. FAQ ================================================
          Brief §6 §4: h2 "Contact questions, answered." + 3 contact-specific
          Q/A pairs (NOT the homepage's strategic-SMB FAQ). The <FAQ>
          component automatically mounts <FaqPageJsonLd> from the same items
          so JSON-LD matches visible copy verbatim. */}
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
              Contact questions, answered.
            </h2>
          </header>
          {/* FAQ component auto-mounts FaqPageJsonLd — do NOT add a separate
              FAQPage JSON-LD here. */}
          <FAQ items={FAQ_ITEMS} />
        </div>
      </section>

      {/* LocalBusiness JSON-LD — required on this page per CLAUDE.md §4 and
          brief §7. Shared `@id` with the homepage emission (brief §10) so
          Google consolidates the entity rather than seeing two separate
          businesses. `pageUrl="/contact"` makes the `url` field this page's
          URL; `@id` remains the stable hash-anchor `${SITE_URL}/#localbusiness`.
          Geo matches the <GBPMap /> center + the homepage's emission (brief
          §11) — downtown Redlands centroid. */}
      <LocalBusinessJsonLd
        geo={{ latitude: 34.0556, longitude: -117.1825 }}
        pageUrl="/contact"
      />
    </main>
  );
}
