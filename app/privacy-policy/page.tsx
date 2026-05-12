// ============================================================================
// /privacy-policy — Phase 1 Step 7. No SEO brief: this is a standard legal
// page written to honestly reflect what the site actually does (per dispatch).
//
// Site behavior disclosed below (verified against the live build):
//   - GA4 (G-5V1G92HRCM) loads from app/layout.tsx — first-party analytics
//     cookies only, no remarketing pixels, no Meta/Facebook trackers, no
//     third-party ad networks.
//   - <LeadForm> submissions (variant="contact" -> /api/contact;
//     variant="free-audit" -> /api/free-audit) collect name, email, optional
//     company / website / phone / goals / message, and are emailed to
//     BUSINESS.email (lib/business.ts) via Resend. No database.
//
// Vendors named explicitly per CLAUDE.md §4 honesty: Google Analytics (Google
// LLC) and Resend (Resend, Inc.). Both act as data processors.
//
// Hard constraints (dispatch):
//   - NAP (phone, email, city) from lib/business.ts — zero hard-codes.
//   - Single <h1>. GA4 not re-injected (lives in app/layout.tsx).
//   - index, follow (search engines expect privacy policies to be indexable).
//   - "Last updated" date visible.
//   - No JSON-LD on this page (Organization inherits from app/layout.tsx).
//   - Plain English tone, length target 600-900 words.
// ============================================================================

import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/lib/business";

// ---------------------------------------------------------------------------
// Page metadata — standard legal page, 58-char title, 156-char description.
// ---------------------------------------------------------------------------

const PAGE_TITLE = "Privacy Policy · SoftwareStrategists"; // 37 chars
const PAGE_DESCRIPTION =
  "Privacy policy for SoftwareStrategists — what we collect, how we use it, and who we share it with. Plain English, no dark patterns, no surprises."; // 148 chars

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/privacy-policy" },
  // Search engines expect privacy policies to be indexable — leave index,follow.
  robots: { index: true, follow: true },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/privacy-policy",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

// Visible last-updated date. Pinned at the build's authored date (2026-05-12).
// Bump whenever this policy is materially revised.
const LAST_UPDATED = "May 12, 2026";

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function PrivacyPolicyPage() {
  return (
    <main className="flex-1 px-6 py-20 sm:px-10 sm:py-24">
      <article className="mx-auto flex max-w-3xl flex-col gap-10">
        {/* Header */}
        <header className="flex flex-col gap-3 border-b border-[var(--color-border)] pb-8">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            Legal
          </p>
          <h1 className="text-[length:var(--text-h1)] font-bold leading-[1.05] tracking-tight text-[var(--color-fg)]">
            Privacy Policy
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
            This is the privacy policy for{" "}
            <span className="text-[var(--color-fg)] font-semibold">
              {BUSINESS.name}
            </span>{" "}
            (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;). It
            explains what information we collect when you visit our website,
            how we use it, who we share it with, and the choices you have. We
            try to keep this in plain English. If anything is unclear, email{" "}
            <a
              href={`mailto:${BUSINESS.email}`}
              className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline break-all"
            >
              {BUSINESS.email}
            </a>{" "}
            and we&rsquo;ll explain.
          </p>
        </section>

        {/* 1. What we collect */}
        <section
          aria-labelledby="collect-heading"
          className="flex flex-col gap-4"
        >
          <h2
            id="collect-heading"
            className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)]"
          >
            1. What information we collect
          </h2>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)]">
            <p>
              <span className="font-semibold text-[var(--color-fg)]">
                Analytics data.
              </span>{" "}
              We use Google Analytics 4 to understand how visitors use the
              site. That tool collects page views, the pages you came from,
              your device type, your browser, and an approximate location
              based on your IP address. It does not collect your name, email,
              or any other directly-identifying information unless you give it
              to us via a form.
            </p>
            <p>
              <span className="font-semibold text-[var(--color-fg)]">
                Form submissions.
              </span>{" "}
              When you fill out a contact form or request a free audit, we
              collect the fields you provide: your name, email address, and
              (depending on the form) your company name, website, phone
              number, goals, and any message you write. You choose what to
              share.
            </p>
            <p>
              <span className="font-semibold text-[var(--color-fg)]">
                What we don&rsquo;t collect.
              </span>{" "}
              We don&rsquo;t use Meta/Facebook tracking pixels, retargeting
              pixels, or third-party advertising networks. We don&rsquo;t set
              cookies beyond the first-party analytics cookies Google
              Analytics uses. We don&rsquo;t process payments on this site, so
              we don&rsquo;t collect or store credit-card information.
            </p>
          </div>
        </section>

        {/* 2. How we use it */}
        <section
          aria-labelledby="use-heading"
          className="flex flex-col gap-4"
        >
          <h2
            id="use-heading"
            className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)]"
          >
            2. How we use your information
          </h2>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)]">
            <p>
              We use analytics data to understand which pages are useful,
              where visitors land, and how to improve the site. We use form
              submissions to reply to your inquiry, send you the audit or
              proposal you requested, and follow up if you ask us to. We
              don&rsquo;t sell your information, rent it, or trade it. We
              don&rsquo;t add you to a marketing list unless you explicitly
              ask us to.
            </p>
          </div>
        </section>

        {/* 3. Who we share it with */}
        <section
          aria-labelledby="share-heading"
          className="flex flex-col gap-4"
        >
          <h2
            id="share-heading"
            className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)]"
          >
            3. Who we share your information with
          </h2>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)]">
            <p>
              Two third parties act as data processors on our behalf. Both are
              named explicitly so you know exactly who has what.
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-3">
              <li>
                <span className="font-semibold text-[var(--color-fg)]">
                  Google Analytics (Google LLC).
                </span>{" "}
                Processes the analytics data described above. Google&rsquo;s
                privacy policy is at{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
                >
                  policies.google.com/privacy
                </a>
                .
              </li>
              <li>
                <span className="font-semibold text-[var(--color-fg)]">
                  Resend (Resend, Inc.).
                </span>{" "}
                Delivers form submissions to our inbox as email. Resend
                doesn&rsquo;t use the contents of those emails for anything
                else. Their privacy policy is at{" "}
                <a
                  href="https://resend.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
                >
                  resend.com/legal/privacy-policy
                </a>
                .
              </li>
            </ul>
            <p>
              We may share information if we&rsquo;re legally required to
              &mdash; a subpoena, court order, or similar &mdash; and only
              what&rsquo;s actually required. We&rsquo;ll tell you we did so
              unless we&rsquo;re prohibited from telling you.
            </p>
          </div>
        </section>

        {/* 4. Cookies */}
        <section
          aria-labelledby="cookies-heading"
          className="flex flex-col gap-4"
        >
          <h2
            id="cookies-heading"
            className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)]"
          >
            4. Cookies
          </h2>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)]">
            <p>
              The only cookies set on this site are Google Analytics&rsquo;
              first-party analytics cookies (the{" "}
              <code className="rounded-sm bg-[var(--color-surface)] px-1.5 py-0.5 text-[var(--color-fg)]">
                _ga
              </code>{" "}
              family). They help GA4 distinguish unique visitors. You can read
              what each one does at{" "}
              <a
                href="https://developers.google.com/analytics/devguides/collection/ga4/cookie-usage"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                developers.google.com/analytics/devguides/collection/ga4/cookie-usage
              </a>
              . We don&rsquo;t set advertising cookies, social-network
              cookies, or third-party tracking cookies.
            </p>
          </div>
        </section>

        {/* 5. Your choices */}
        <section
          aria-labelledby="choices-heading"
          className="flex flex-col gap-4"
        >
          <h2
            id="choices-heading"
            className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)]"
          >
            5. Your choices
          </h2>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)]">
            <p>
              You can block cookies in your browser settings &mdash; the site
              will still work; we just won&rsquo;t see analytics from you. You
              can also install Google&rsquo;s official browser opt-out at{" "}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                tools.google.com/dlpage/gaoptout
              </a>
              , which prevents Google Analytics from collecting your data on
              any site.
            </p>
            <p>
              If you&rsquo;ve submitted a form and want us to delete what
              you&rsquo;ve shared, email{" "}
              <a
                href={`mailto:${BUSINESS.email}`}
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline break-all"
              >
                {BUSINESS.email}
              </a>{" "}
              and we&rsquo;ll delete the message from our inbox. We&rsquo;ll
              confirm when it&rsquo;s done.
            </p>
          </div>
        </section>

        {/* 6. Children */}
        <section
          aria-labelledby="children-heading"
          className="flex flex-col gap-4"
        >
          <h2
            id="children-heading"
            className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)]"
          >
            6. Children&rsquo;s privacy
          </h2>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)]">
            <p>
              This site is for business owners and isn&rsquo;t directed at
              children under 13. We don&rsquo;t knowingly collect information
              from children under 13. If you believe a child has submitted
              information to us, email{" "}
              <a
                href={`mailto:${BUSINESS.email}`}
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline break-all"
              >
                {BUSINESS.email}
              </a>{" "}
              and we&rsquo;ll delete it.
            </p>
          </div>
        </section>

        {/* 7. Changes */}
        <section
          aria-labelledby="changes-heading"
          className="flex flex-col gap-4"
        >
          <h2
            id="changes-heading"
            className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)]"
          >
            7. Changes to this policy
          </h2>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)]">
            <p>
              If we change this policy, we&rsquo;ll update the &ldquo;Last
              updated&rdquo; date at the top of this page. Material changes
              &mdash; for example, adding a new vendor that processes your
              data &mdash; will be called out clearly. Continuing to use the
              site after a change means you accept the updated policy.
            </p>
          </div>
        </section>

        {/* 8. Contact */}
        <section
          aria-labelledby="contact-heading"
          className="flex flex-col gap-4 border-t border-[var(--color-border)] pt-8"
        >
          <h2
            id="contact-heading"
            className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)]"
          >
            8. Contact us
          </h2>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)]">
            <p>
              Questions about this policy, or a request to access, correct,
              or delete information we hold about you? Reach out:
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
                href="/terms"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                terms of service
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
