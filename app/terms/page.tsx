// ============================================================================
// /terms — Phase 1 Step 7. No SEO brief: this is a standard legal page
// written to honestly cover what the site does (per dispatch).
//
// Site posture reflected:
//   - Marketing / informational site. No paid product. No regulated data
//     handling (CLAUDE.md §6 dormant). No SaaS subscription on this domain.
//   - Lead forms are voluntary intake; submitting one starts a conversation,
//     not a contract.
//   - Site content (copy, code, design) is owned by SoftwareStrategists;
//     attribution-required sharing OK.
//   - Service results aren't guaranteed (CLAUDE.md §4 honesty — no fabricated
//     metrics or guarantees).
//   - Standard limitation-of-liability cap, governing law = California.
//
// Hard constraints (dispatch):
//   - NAP from lib/business.ts — zero hard-codes.
//   - Single <h1>. GA4 not re-injected (lives in app/layout.tsx).
//   - index, follow.
//   - "Last updated" date visible.
//   - No JSON-LD on this page (Organization inherits from app/layout.tsx).
//   - Plain English tone, length target 500-800 words.
// ============================================================================

import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/lib/business";

// ---------------------------------------------------------------------------
// Page metadata
// ---------------------------------------------------------------------------

const PAGE_TITLE = "Terms of Service · SoftwareStrategists"; // 39 chars
const PAGE_DESCRIPTION =
  "Terms of service for the SoftwareStrategists website — how the site may be used, what we promise, and how disputes are handled under California law."; // 150 chars

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/terms",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

// Visible last-updated date. Pinned at the build's authored date (2026-05-12).
// Bump whenever this document is materially revised.
const LAST_UPDATED = "May 12, 2026";

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function TermsPage() {
  return (
    <main className="flex-1 px-6 py-20 sm:px-10 sm:py-24">
      <article className="mx-auto flex max-w-3xl flex-col gap-10">
        {/* Header */}
        <header className="flex flex-col gap-3 border-b border-[var(--color-border)] pb-8">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            Legal
          </p>
          <h1 className="text-[length:var(--text-h1)] font-bold leading-[1.05] tracking-tight text-[var(--color-fg)]">
            Terms of Service
          </h1>
          <p className="text-sm text-[var(--color-muted)]">
            Last updated: {LAST_UPDATED}
          </p>
        </header>

        {/* Intro */}
        <section
          aria-labelledby="intro-heading"
          className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)] sm:text-lg"
        >
          <h2 id="intro-heading" className="sr-only">
            Introduction
          </h2>
          <p>
            These are the terms of service (the &ldquo;Terms&rdquo;) for the{" "}
            <span className="text-[var(--color-fg)] font-semibold">
              {BUSINESS.name}
            </span>{" "}
            website. They explain how you can use the site, what we promise,
            and what we don&rsquo;t. Engagement contracts for paid services
            (Standard plan, Flagship plan, custom work) are separate documents
            signed at the start of a project &mdash; these Terms only cover
            the public website.
          </p>
        </section>

        {/* 1. Acceptance */}
        <section
          aria-labelledby="accept-heading"
          className="flex flex-col gap-4"
        >
          <h2
            id="accept-heading"
            className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)]"
          >
            1. Acceptance of these Terms
          </h2>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)]">
            <p>
              By using this site you agree to these Terms and to our{" "}
              <Link
                href="/privacy-policy"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                Privacy Policy
              </Link>
              . If you don&rsquo;t agree, the right move is to stop using the
              site &mdash; there&rsquo;s no hidden tracking or consent trap
              here.
            </p>
          </div>
        </section>

        {/* 2. Use of the site */}
        <section
          aria-labelledby="use-heading"
          className="flex flex-col gap-4"
        >
          <h2
            id="use-heading"
            className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)]"
          >
            2. Use of the site
          </h2>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)]">
            <p>
              This is a marketing and informational website. The content on
              the site &mdash; including descriptions of our services, blog
              posts, and audit-page guidance &mdash; is for general
              information. It is not legal advice, financial advice, medical
              advice, or any other professional advice. Don&rsquo;t rely on it
              for decisions that need a licensed professional.
            </p>
            <p>
              You agree not to: scrape the site to extract data at scale;
              attempt to break, probe, or stress-test the site or its forms;
              upload malicious content; or use the site in a way that
              interferes with other visitors.
            </p>
          </div>
        </section>

        {/* 3. Lead forms */}
        <section
          aria-labelledby="forms-heading"
          className="flex flex-col gap-4"
        >
          <h2
            id="forms-heading"
            className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)]"
          >
            3. Lead form submissions
          </h2>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)]">
            <p>
              When you submit the contact form or request a free audit,
              you&rsquo;re voluntarily sharing information so we can reply.
              Submitting a form doesn&rsquo;t create a contract for services;
              it starts a conversation. What we do with the information is
              spelled out in the{" "}
              <Link
                href="/privacy-policy"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                Privacy Policy
              </Link>
              . You confirm that the information you submit is accurate and
              that you have the right to share it (for example, if you list a
              business name or website, you&rsquo;re authorized to do so).
            </p>
          </div>
        </section>

        {/* 4. IP */}
        <section
          aria-labelledby="ip-heading"
          className="flex flex-col gap-4"
        >
          <h2
            id="ip-heading"
            className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)]"
          >
            4. Intellectual property
          </h2>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)]">
            <p>
              The content on this site &mdash; text, design, code, images, and
              branding &mdash; is owned by {BUSINESS.name} unless attributed
              otherwise. You may share short quotes or screenshots for
              commentary, reporting, or research, as long as you attribute the
              source and link back to the page. You may not republish entire
              pages, copy the design, or use the brand name and logo to imply
              an endorsement or partnership that doesn&rsquo;t exist.
            </p>
          </div>
        </section>

        {/* 5. Disclaimers */}
        <section
          aria-labelledby="disclaim-heading"
          className="flex flex-col gap-4"
        >
          <h2
            id="disclaim-heading"
            className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)]"
          >
            5. Disclaimers
          </h2>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)]">
            <p>
              The site is provided &ldquo;as is&rdquo; and &ldquo;as
              available.&rdquo; We don&rsquo;t guarantee specific results from
              marketing, SEO, or AI automation work &mdash; not on the website
              and not in any sales conversation. Rankings move because of
              dozens of factors outside any agency&rsquo;s control; lead
              volume depends on offer, market, and seasonality; AI workflows
              depend on the underlying systems and data they connect to.
              Anything resembling a forecast in our content is an example,
              not a promise.
            </p>
            <p>
              To the maximum extent allowed by law, we disclaim all implied
              warranties, including merchantability, fitness for a particular
              purpose, and non-infringement.
            </p>
          </div>
        </section>

        {/* 6. Liability */}
        <section
          aria-labelledby="liability-heading"
          className="flex flex-col gap-4"
        >
          <h2
            id="liability-heading"
            className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)]"
          >
            6. Limitation of liability
          </h2>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)]">
            <p>
              To the maximum extent allowed by law, {BUSINESS.name} is not
              liable for indirect, incidental, special, consequential, or
              punitive damages &mdash; including lost profits, lost revenue,
              or lost data &mdash; arising from your use of the site, even if
              we&rsquo;ve been told such damages are possible. Our total
              liability for any claim related to the site is capped at one
              hundred U.S. dollars ($100). If you&rsquo;ve paid us for
              services under a separate engagement contract, that
              contract&rsquo;s own liability terms govern those services
              &mdash; not this section.
            </p>
          </div>
        </section>

        {/* 7. Governing law */}
        <section
          aria-labelledby="law-heading"
          className="flex flex-col gap-4"
        >
          <h2
            id="law-heading"
            className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)]"
          >
            7. Governing law
          </h2>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)]">
            <p>
              These Terms are governed by the laws of the State of California,
              without regard to its conflict-of-laws rules. Any dispute that
              can&rsquo;t be resolved by writing to{" "}
              <a
                href={`mailto:${BUSINESS.email}`}
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline break-all"
              >
                {BUSINESS.email}
              </a>{" "}
              will be resolved exclusively in the state or federal courts
              located in San Bernardino County, California, and you consent
              to the jurisdiction of those courts.
            </p>
          </div>
        </section>

        {/* 8. Changes */}
        <section
          aria-labelledby="changes-heading"
          className="flex flex-col gap-4"
        >
          <h2
            id="changes-heading"
            className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)]"
          >
            8. Changes to these Terms
          </h2>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)]">
            <p>
              We may update these Terms from time to time. The
              &ldquo;Last updated&rdquo; date at the top of this page will
              reflect the most recent change. Continuing to use the site after
              a change means you accept the updated Terms. Material changes
              will be called out clearly.
            </p>
          </div>
        </section>

        {/* 9. Contact */}
        <section
          aria-labelledby="contact-heading"
          className="flex flex-col gap-4 border-t border-[var(--color-border)] pt-8"
        >
          <h2
            id="contact-heading"
            className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)]"
          >
            9. Contact us
          </h2>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)]">
            <p>
              Questions about these Terms, or a notice you need to send under
              them? Reach out:
            </p>
            <ul className="list-none p-0 flex flex-col gap-2">
              <li>
                <span className="text-[var(--color-fg)] font-semibold">
                  {BUSINESS.name}
                </span>{" "}
                &mdash; {BUSINESS.address.addressLocality},{" "}
                {BUSINESS.address.addressRegion}
              </li>
              <li>
                Email:{" "}
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline break-all"
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li>
                Phone:{" "}
                <a
                  href={`tel:${BUSINESS.telephone}`}
                  className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
                >
                  {BUSINESS.telephoneDisplay}
                </a>
              </li>
            </ul>
            <p className="pt-2">
              You can also visit our{" "}
              <Link
                href="/contact"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                contact page
              </Link>{" "}
              or read our{" "}
              <Link
                href="/privacy-policy"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                privacy policy
              </Link>
              .
            </p>
          </div>
        </section>
      </article>

      {/* No JSON-LD on this page — Organization inherits globally from
          app/layout.tsx. Single-page legal doc; no schema beyond inherited
          Organization. */}
    </main>
  );
}
