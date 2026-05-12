// ============================================================================
// /ai-automation — Phase 1 Step 8 (Tier 2 pillar). Implements
// `docs/seo-briefs/ai-automation.md` per the AI-CEO Phase B dispatch
// (Human-CEO calls locked 2026-05-12).
//
// What's locked:
//   - Plan display names: "Flagship Plan" (NOT "Premium"). Slug /premium-plan
//     unchanged per CLAUDE.md §0 slug freeze.
//   - NO visible dollar amounts ($1,500/mo, $3,000/mo) anywhere — body, hero,
//     FAQ, JSON-LD description. JSON-LD on /standard-plan + /premium-plan still
//     indexes the price; this pillar does NOT display it.
//   - Audit-led CTA → /free-audit. Plan-page links are body-text mentions, not
//     hero CTAs.
//   - 5 AI-Overview-cited categories: Conversation AI & Chatbots / Workflow
//     Automation / Lead Generation & CRM Automation / Content Automation /
//     Missed-Call Text-Back — verbatim noun phrasing for citation eligibility.
//   - 8 Tier 3 ServiceCards rendered as PLAIN TEXT only (no hrefs — Phase 1
//     phase-leak guard via ServiceCard's type-safe no-href prop).
//   - 5 FAQ Q/A pairs (per brief §6.5 — FAQ #3 rewritten to drop visible dollar
//     amounts per 2026-05-12 pricing-visibility decision; meaning preserved).
//   - Plan-bullet phrasing VERBATIM where §5 references platform features
//     (no paraphrasing per dispatch hard constraint).
//
// Hard constraints (CLAUDE.md §0 + §4 + brief §10):
//   - NAP from lib/business.ts (zero hard-coded phone / email / city).
//   - Single <h1>. GA4 not re-injected (lives in app/layout.tsx).
//   - Service JSON-LD with providerRef (shared LocalBusiness @id) + NO
//     offerPrice — pricing teases to plan pages.
//   - <FAQ> auto-mounts FaqPageJsonLd — do NOT duplicate.
//   - NO <LocalBusinessJsonLd> on this page (referenced by @id only).
//   - NO <BreadcrumbList> (SEO Agent recommendation: omit on pillar, emit on
//     Tier 3 children when Phase 2 ships).
//   - No fabricated metrics / testimonials / awards (CLAUDE.md §4 honesty).
//   - 5-city service area visible in body (hero subhead + §6 differentiator).
//
// Component composition: reuses <FAQ>, <FAQItem>, <Button>, <ServiceCard>,
// <ServiceJsonLd>. CornerBrackets + SectionNumber + Bullet are local atoms
// mirroring /, /contact, /free-audit, /standard-plan, /premium-plan.
// ============================================================================

import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { FAQ, type FAQItemData } from "@/components/ui/FAQ";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ServiceJsonLd } from "@/components/seo/ServiceJsonLd";
import { BUSINESS } from "@/lib/business";

// ---------------------------------------------------------------------------
// Page metadata — brief §6 (title/description), §9 (OG/Twitter).
// `title.absolute` skips the layout's `%s | SoftwareStrategists` template
// because the brief's title is already brand-suffixed.
// ---------------------------------------------------------------------------

const PAGE_TITLE =
  "AI Automation Agency · Inland Empire | SoftwareStrategists"; // 58 chars
const PAGE_DESCRIPTION =
  "AI automation agency for Inland Empire service businesses — chatbots, lead routing, review responses, and workflows that ship. Get a free audit."; // 146 chars
const OG_TITLE = "AI Automation Agency · Inland Empire"; // 36 chars
const OG_DESCRIPTION =
  "AI automation for Inland Empire service businesses — chatbots, lead routing, review drafting, missed-call text-back, workflow automation. Delivered on one platform alongside local SEO."; // 188 chars

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/ai-automation" },
  robots: { index: true, follow: true },
  openGraph: {
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    url: "/ai-automation",
    type: "website",
    // og:image intentionally omitted — no asset shipped yet. Mirrors the
    // posture on /, /contact, /free-audit, /standard-plan, /premium-plan.
    // TODO Phase 1 polish: /og/ai-automation.png (1200×630).
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
  },
};

// ---------------------------------------------------------------------------
// 5 AI-Overview-cited categories — VERBATIM noun phrasing per brief §6.5 + §10.
// These are the citation hook for Google's AI Overview generator (the SERP's
// inline AIO block cites Conversation AI & Chatbots / Workflow Automation /
// Lead Generation & CRM Automation / Content Automation / Missed-Call
// Text-Back as the five canonical AAA categories). Mirroring the noun phrasing
// exactly maximizes citation eligibility.
// ---------------------------------------------------------------------------

type AICategory = {
  label: string;
  blurb: string;
  /** One-sentence note on which platform feature delivers the category. */
  platformNote: string;
};

const AI_CATEGORIES: AICategory[] = [
  {
    label: "Conversation AI & Chatbots",
    blurb:
      "Site chat that books appointments, answers FAQs, and escalates to a real person when the conversation gets non-trivial.",
    platformNote:
      "Delivered as a custom workflow inside the Flagship plan — the chatbot is wired into the same lead inbox your team already watches.",
  },
  {
    label: "Workflow Automation",
    blurb:
      "Connecting your CRM, calendar, email, and SMS so the same lead data does not get re-typed across five systems.",
    platformNote:
      "Flagship plan ships calendar sync (Google / Housecall Pro / Jobber / ServiceTitan) so the workflow has somewhere to land.",
  },
  {
    label: "Lead Generation & CRM Automation",
    blurb:
      "Capturing leads from your site, scoring them, and routing them — without anyone having to log in.",
    platformNote:
      "Standard plan ships the universal lead inbox (calls, GBP messages, forms); Flagship adds the Smart Lead Capture form widget on top.",
  },
  {
    label: "Content Automation",
    blurb:
      "Drafting review responses, social posts, and follow-up emails — manager-approved before they ship.",
    platformNote:
      "Standard plan ships AI-drafted review responses (manager-approved) and the automated review request system out of the box.",
  },
  {
    label: "Missed-Call Text-Back",
    blurb:
      "Automatic SMS when a missed call hits the business number — so the lead does not bounce to the next listing in the Map Pack.",
    platformNote:
      "Standard plan ships call tracking with dynamic phone numbers; the missed-call text-back workflow rides on top of that infrastructure.",
  },
];

// ---------------------------------------------------------------------------
// 8 Tier 3 service names — VERBATIM from brief §6.5. Phase 1 renders these as
// plain-text <ServiceCard>s (no hrefs — the component has no `href` prop,
// which is the type-safe phase-leak guard). Phase 2 ships /<pillar>/<slug>
// pages and the prop is added at that point.
// ---------------------------------------------------------------------------

type Tier3Service = {
  title: string;
  description: string;
};

const TIER3_SERVICES: Tier3Service[] = [
  {
    title: "Missed-Call Text-Back Automation",
    description:
      "Automatic SMS reply when a missed call hits the business number. The lead stays warm instead of bouncing to the next listing.",
  },
  {
    title: "AI-Drafted Review Responses",
    description:
      "Every new review gets a drafted response in your queue — written in your tone, approved by a manager before it ships.",
  },
  {
    title: "Automated Review Request Sequences",
    description:
      "After every job, an SMS or email asks for a review at the right moment — with timing rules tuned to your trade.",
  },
  {
    title: "Smart Lead-Capture Form Widget",
    description:
      "A site widget that captures leads, fires instant notifications to your team, and offers self-booking if the lead is ready to book.",
  },
  {
    title: "Self-Booking Calendar with CRM Sync",
    description:
      "Live calendar on your site that books directly into Google, Housecall Pro, Jobber, or ServiceTitan — no double-entry, no scheduling tag.",
  },
  {
    title: "Universal Lead Inbox with Call Tracking",
    description:
      "One inbox for calls, GBP messages, and form submissions — with dynamic phone tracking so you know which keyword drove the call.",
  },
  {
    title: "AI Chatbot for Service Businesses",
    description:
      "Site chat tuned to your service area, hours, pricing rules, and common FAQs — escalates to a human when the question gets non-trivial.",
  },
  {
    title: "Workflow Automation (CRM ↔ Calendar ↔ SMS)",
    description:
      "Custom workflows that connect your CRM, calendar, and SMS — so the same lead data does not get re-typed across five tools.",
  },
];

// ---------------------------------------------------------------------------
// FAQ items — per brief §6.5. FAQ #3 rewritten 2026-05-12 to drop visible
// dollar amounts (Human-CEO pricing-visibility decision). Meaning preserved:
// the answer still names Standard vs. Flagship and routes to the audit; it
// just no longer prints $1,500 / $3,000.
//
// Both visible copy and FAQPage JSON-LD must match exactly per Google's
// structured-data guidelines + CLAUDE.md §4. <FAQ> auto-mounts FaqPageJsonLd
// from these same items — do NOT add a separate FAQPage JSON-LD here.
// ---------------------------------------------------------------------------

const FAQ_ITEMS: FAQItemData[] = [
  {
    question:
      "What's the difference between AI automation and just using ChatGPT?",
    answer:
      "ChatGPT is a tool. AI automation is what happens when that tool is wired into your business — your calendar, your CRM, your SMS, your review queue — so the work happens without anyone having to log in. We don't sell ChatGPT access. We build the wiring around tools like it.",
  },
  {
    question: "Will AI automation replace my team?",
    answer:
      "No, and we'll push back if a prospect suggests that's the goal. AI automation is best at repetitive, low-judgment work — drafting review responses, routing leads, sending appointment reminders, handling missed calls — so your team can focus on the high-judgment work (estimating, selling, problem-solving). When a job has a real “this needs a human” moment, our automations escalate to a person every time.",
  },
  {
    question: "What does AI automation cost?",
    // 2026-05-12 pricing-visibility refactor: dollar amounts removed. The
    // answer still names both plans and routes to the free audit, but no
    // longer displays the monthly figure (which the plan pages also no
    // longer display visibly).
    answer:
      "Most AI automation work ships as part of the Standard plan — that includes the universal lead inbox with call tracking, AI-drafted review responses, automated review request system, and post scheduling. If you want the Smart Lead Capture form widget, self-booking calendar, and CRM integrations (Housecall Pro / Jobber / ServiceTitan), those ship with the Flagship plan. We start every engagement with a free audit so we can tell you what's actually worth automating first — and which plan fits.",
  },
  {
    question: "Can you automate something specific to my business?",
    answer:
      "Probably, yes. Most service businesses have 3-5 repetitive workflows that eat staff hours — and most of them are automatable. The free audit identifies them. If a custom workflow is in scope, we'll quote it after the audit.",
  },
  {
    question: "Do you work with businesses outside the Inland Empire?",
    answer:
      "Our primary service area is the Inland Empire — Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland — and most clients are within a 30-minute drive. AI automation work is largely remote, so we work with select California-wide businesses too. Outside California, send a message and we'll let you know.",
  },
];

// ---------------------------------------------------------------------------
// Plan-bullet phrasing — VERBATIM from /standard-plan and /premium-plan
// brief §6.5 (per dispatch hard constraint: NO paraphrasing). These bullets
// surface in §5 ("How the platform delivers it") as proof that the AI
// automation work runs on top of real platform features, not vaporware.
// ---------------------------------------------------------------------------

const STANDARD_PLATFORM_BULLETS: string[] = [
  "AI-drafted review responses (manager-approved)",
  "Universal lead inbox (calls, GBP messages, forms)",
  "Call tracking with dynamic phone numbers",
];

const FLAGSHIP_PLATFORM_BULLETS: string[] = [
  "Smart Lead Capture form widget",
  "Auto-Reply mode (typical hours + callback promise)",
  "Calendar sync (Google / Housecall Pro / Jobber / ServiceTitan)",
];

// ---------------------------------------------------------------------------
// Local atoms — mirror the homepage / contact / free-audit / standard-plan
// vocabulary so /ai-automation reads as a sibling page, not a stylistic
// detour. (Same atoms already duplicated across /, /contact, /free-audit,
// /standard-plan, /premium-plan. Lift into components/ui/ in a future cleanup
// pass once all three pillar pages have shipped and the pattern is stable.)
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

/** Single bullet row — same neon-bracket glyph used on plan pages. */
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
// JSON-LD constants — pulled into module scope so they're computed once at
// build time. SITE_URL flips with NEXT_PUBLIC_SITE_URL per CLAUDE.md §0
// preview ↔ production cutover.
// ---------------------------------------------------------------------------

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.softwarestrategists.com";

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function AIAutomationPage() {
  return (
    <main className="flex-1">
      {/* ===== 1. HERO — OPERATOR-FACING VALUE PROP ==================
          Brief §6 §1. Hero subhead is an h2. Primary CTA → /free-audit
          (audit-led pillar pattern). Secondary text link → /contact.
          5-city service area woven into the subhead. Tappable phone in
          the rail. */}
      <section
        aria-labelledby="hero-heading"
        className="relative border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-28 lg:py-32"
      >
        <CornerBrackets />
        <div className="relative mx-auto flex max-w-5xl flex-col gap-7">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            AI Automation · Inland Empire · California
          </p>

          <h1
            id="hero-heading"
            className="text-[length:var(--text-h1)] font-bold leading-[1.05] tracking-tight text-[var(--color-fg)]"
          >
            The Inland Empire&rsquo;s{" "}
            <span className="text-[var(--color-accent)]">AI Automation</span>{" "}
            Agency
          </h1>

          <h2 className="text-[length:var(--text-h3)] font-semibold leading-tight text-[var(--color-fg)] max-w-3xl">
            AI that ships, for service businesses across the Inland Empire.
          </h2>

          <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
            We build AI workflows that handle real work — lead intake,
            missed-call text-back, review drafting, scheduling — and run them
            on the same platform we use for local SEO and reviews. Built for
            HVAC, plumbing, roofing, garage door, and other service businesses
            across{" "}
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
              "Built for service businesses",
              "One automation, deployed in weeks",
              "Runs on the same dashboard as your local SEO + reviews",
              "No vapor, no vendor lock-in",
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

      {/* ===== 2. WHAT AI AUTOMATION MEANS ==========================
          Brief §6 §2. Plain-English definition + contrast with "AI the
          chatbot" (ChatGPT). One body-link mention to /local-seo per brief
          §8 (cross-pillar weave). */}
      <section
        aria-labelledby="definition-heading"
        className="border-b border-[var(--color-border)] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-4xl flex-col gap-6">
          <header className="flex flex-col gap-4">
            <SectionNumber n="01." label="Definitions" />
            <h2
              id="definition-heading"
              className="text-[length:var(--text-h2)] font-bold leading-tight text-[var(--color-fg)]"
            >
              What AI automation means when we say it.
            </h2>
          </header>

          <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
            <p>
              When most people say &ldquo;AI&rdquo; they mean a chatbot — a
              place to ask questions and get text back. That&rsquo;s a tool, not
              a system. AI automation is what happens when that tool is wired
              into your business: your calendar, your CRM, your SMS, your
              review queue. The work happens whether anyone is logged in or
              not.
            </p>
            <p>
              For most service businesses, AI automation lives downstream of
              your AI automation services and upstream of your team. It catches
              missed calls, drafts review responses, routes new leads, and
              books appointments without a human in the loop — until a human is
              actually needed. Then it escalates.
            </p>
            <p>
              Most of our AI automation work runs underneath the same platform
              we use for{" "}
              <Link
                href="/local-seo"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                local SEO
              </Link>{" "}
              — one dashboard, one operator, no integration tax.
            </p>
          </div>
        </div>
      </section>

      {/* ===== 3. FIVE AI AUTOMATION CATEGORIES =====================
          Brief §6 §3. The 5 AI-Overview-cited categories: Conversation AI &
          Chatbots / Workflow Automation / Lead Generation & CRM Automation /
          Content Automation / Missed-Call Text-Back. Verbatim noun phrasing
          (citation hook). Each category gets an eyebrow label (NOT an h3 —
          preserves the h1+h2-only hierarchy on this page) plus 1-2 sentences
          plain English + 1 sentence on the platform feature that delivers it. */}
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
              Five things we automate for service businesses.
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
              Every AI automation engagement falls into one (or several) of
              these five categories. The same five Google&rsquo;s AI Overview
              cites when it explains what an AI automation agency is.
            </p>
          </header>

          <ul className="grid list-none grid-cols-1 gap-px p-0 sm:grid-cols-2 bg-[var(--color-border)]">
            {AI_CATEGORIES.map((cat) => (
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

      {/* ===== 4. TIER 3 SERVICES WE SHIP ==========================
          Brief §6 §4 + §6.5. 8 Tier 3 service names rendered as plain-text
          <ServiceCard>s. NO hrefs — the ServiceCard component has no `href`
          prop in Phase 1 (type-safe phase-leak guard). Phase 2 ships
          /<pillar>/<slug> pages and the prop is added at that point. */}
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
              AI automation services we ship in the Inland Empire.
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
              Each service maps to an existing platform feature or a custom
              workflow we&rsquo;ve already shipped for a similar business. None
              of these are aspirational.
            </p>
          </header>

          <ul className="grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {TIER3_SERVICES.map((svc) => (
              <li key={svc.title}>
                <ServiceCard
                  eyebrow="AI Automation"
                  title={svc.title}
                  description={svc.description}
                />
              </li>
            ))}
          </ul>

          <p className="text-sm leading-relaxed text-[var(--color-muted)] max-w-2xl">
            Dedicated pages for each service are on the Phase 2 roadmap. Until
            then, the audit is the right entry point — we&rsquo;ll tell you
            which of these actually moves your number first.
          </p>
        </div>
      </section>

      {/* ===== 5. HOW THE PLATFORM DELIVERS IT ====================
          Brief §6 §5. Plan-bullet phrasing VERBATIM (per dispatch hard
          constraint). Standard + Flagship body-text mentions only — no hero
          CTAs to plans, no visible dollar amounts. Display name "Flagship
          Plan" per 2026-05-12 rename; slug /premium-plan unchanged. */}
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
              How AI shows up in the platform.
            </h2>
          </header>

          <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-2">
            <div className="flex flex-col gap-4">
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Standard plan
              </span>
              <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-[0.9375rem]">
                Most clients run AI automation as part of the{" "}
                <Link
                  href="/standard-plan"
                  className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
                >
                  Standard plan
                </Link>{" "}
                — the platform ships with AI-drafted review responses
                (manager-approved), automated review request systems, post
                scheduling, and lead routing into one inbox.
              </p>
              <ul className="flex flex-col gap-2.5 list-none p-0 m-0">
                {STANDARD_PLATFORM_BULLETS.map((b) => (
                  <Bullet key={b}>{b}</Bullet>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Flagship plan
              </span>
              <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-[0.9375rem]">
                Flagship adds the lead-capture and self-booking layer — see{" "}
                <Link
                  href="/premium-plan"
                  className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
                >
                  the Flagship plan
                </Link>{" "}
                for the full spec: smart lead capture form widget, auto-reply
                mode, self-booking calendar, and calendar sync with Housecall
                Pro, Jobber, and ServiceTitan.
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

      {/* ===== 6. WHY US — INLAND EMPIRE MOAT ======================
          Brief §6 §6. 3 differentiators + cross-pillar weave to /local-seo
          and /full-service-marketing + body link to /about. */}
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
              Why an Inland Empire AI automation agency, not a national one.
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-muted)]">
              Most of our AI automation work pairs naturally with{" "}
              <Link
                href="/local-seo"
                className="text-[var(--color-accent)] no-underline hover:underline focus-visible:underline"
              >
                local SEO
              </Link>
              . For clients who want the whole stack, see{" "}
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

          <ul className="grid flex-1 list-none grid-cols-1 gap-px p-0 sm:grid-cols-1 bg-[var(--color-border)]">
            <li className="flex flex-col gap-3 bg-[var(--color-bg)] p-6">
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Local context
              </span>
              <p className="text-sm leading-relaxed text-[var(--color-fg)] sm:text-[0.9375rem]">
                We know your competitor list, your call volume rhythms, and
                the seasonal patterns (HVAC summer, roofing post-rain) that
                decide which automation matters first.
              </p>
            </li>
            <li className="flex flex-col gap-3 bg-[var(--color-bg)] p-6">
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                One roof
              </span>
              <p className="text-sm leading-relaxed text-[var(--color-fg)] sm:text-[0.9375rem]">
                Local SEO, reviews, content, AI automation — all on one
                platform, one strategist, one invoice. Most agencies bolt AI
                on top of a marketing stack they don&rsquo;t own.
              </p>
            </li>
            <li className="flex flex-col gap-3 bg-[var(--color-bg)] p-6">
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Honest scope
              </span>
              <p className="text-sm leading-relaxed text-[var(--color-fg)] sm:text-[0.9375rem]">
                We won&rsquo;t sell you a chatbot you don&rsquo;t need. The
                free audit is where we tell you whether AI automation moves
                your number or not.
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* ===== 7. FAQ ==============================================
          Brief §6 §7 + §6.5. 5 Q/A pairs verbatim (with FAQ #3 dollar
          amounts dropped per 2026-05-12 pricing-visibility decision). <FAQ>
          auto-mounts FaqPageJsonLd — do NOT duplicate. */}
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
              AI automation, common questions.
            </h2>
          </header>
          <FAQ items={FAQ_ITEMS} />
        </div>
      </section>

      {/* ===== 8. FINAL CTA ========================================
          Brief §6 §8. Audit-led close. Primary → /free-audit. Secondary →
          /contact. Tappable phone — second appearance on the page. NOT a
          separate h2 — preserves single-h1 + 6-h2 hierarchy. */}
      <section
        aria-label="Get started"
        className="relative px-6 py-24 sm:px-10 sm:py-32"
      >
        <CornerBrackets />
        <div className="relative mx-auto flex max-w-4xl flex-col items-start gap-6 text-left">
          <SectionNumber n="07." label="Get started" />
          <p className="text-[length:var(--text-h3)] font-bold leading-tight text-[var(--color-fg)] max-w-3xl">
            Ready to automate a workflow? Start with a free audit.
          </p>
          <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
            We&rsquo;ll look at your current lead flow, your review queue, and
            the 3-5 repetitive workflows eating staff hours — then tell you
            which one is worth automating first. No obligation, no sales
            pitch.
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
          shared LocalBusiness `@id` via `providerRef` so Google consolidates
          this Service under the same entity emitted on / and /contact.

          IMPORTANT — pillar pages emit Service WITHOUT offerPrice (brief §7).
          The dollar amount is hidden across all pillar surfaces (visible
          body + JSON-LD description). The plan-page JSON-LD on
          /standard-plan + /premium-plan still indexes the price for SEO — but
          this pillar does not.

          NO <LocalBusinessJsonLd> here — that block lives only on / and
          /contact and is referenced by @id. */}
      <ServiceJsonLd
        id={`${SITE_URL}/ai-automation#service`}
        name="AI Automation"
        serviceType="AI Automation"
        description="AI automation services for Inland Empire service businesses — chatbots, lead routing, review drafting, missed-call text-back, workflow automation, and self-booking. Delivered through one platform alongside local SEO and reviews."
        url={`${SITE_URL}/ai-automation`}
        providerRef={`${SITE_URL}/#localbusiness`}
      />
    </main>
  );
}
