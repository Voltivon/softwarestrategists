// Pure functions that build schema.org JSON-LD objects. Kept dependency-free
// (no React, no Next imports) so the builders are unit-testable in Node.
//
// XSS posture: the typed builders here NEVER accept raw user input. All inputs
// are either:
//   - imported from lib/business.ts (build-time constants)
//   - typed builder args supplied by a Server Component at build time
// The <JsonLd> renderer uses dangerouslySetInnerHTML, so any future builder
// that accepts user-controlled strings MUST switch to a JSON-escaping helper
// that handles `</script>` and Unicode line/paragraph separators.

import { BUSINESS } from "@/lib/business";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.softwarestrategists.com";

// ---------------------------------------------------------------------------
// Organization — emitted on every page (typically via app/layout.tsx
// indirectly, or per-page if we want it inline).
// ---------------------------------------------------------------------------

export function buildOrganization() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BUSINESS.name,
    url: SITE_URL,
    // `logo` field intentionally omitted — no real asset exists yet. Schema.org
    // allows omission. Re-add once a /logo.png (or SVG) is shipped by Step 5.
    contactPoint: {
      "@type": "ContactPoint",
      telephone: BUSINESS.telephone,
      contactType: "customer service",
      email: BUSINESS.email,
      areaServed: BUSINESS.serviceArea,
      availableLanguage: ["English"],
    },
    sameAs: [BUSINESS.gbpUrl, ...BUSINESS.sameAs],
  } as const;
}

// ---------------------------------------------------------------------------
// LocalBusiness — emitted on /contact and /. Declares both LocalBusiness and
// ProfessionalService (marketing agencies are a `ProfessionalService`
// subclass; both validate).
//
// Shared `@id` strategy (contact brief §10): both / and /contact emit the
// SAME `@id` (`${SITE_URL}/#localbusiness`). Schema.org `@id` is the entity
// identifier — using a shared `@id` tells Google "these two JSON-LD blocks
// describe the same business entity," consolidating local-SEO signal. The
// per-page `url` field differs (homepage = site root, /contact = /contact)
// because `url` advertises where the entity is rendered, while `@id` is
// stable across pages. Distinct `@id`s would create duplicate-entity noise.
//
// Optional `geo` parameter — Phase 1 Step 7 (homepage) passes the downtown
// Redlands coordinate (34.0556, -117.1825) so Google has a GeoCoordinates
// anchor. /contact also passes it per contact brief §7 + §11 (matches the
// `<GBPMap />` center). Per CLAUDE.md §4 honesty rule, we only pass
// coordinates that match the GBP service-area centroid; no fabricated
// precision.
//
// Optional `pageUrl` parameter — per-page `url` field override. Pass a
// path-relative value like `/contact` and we prefix `SITE_URL`. Pass nothing
// and `url` defaults to `SITE_URL` (homepage behavior — backward compatible
// with the existing /  call site).
// ---------------------------------------------------------------------------

export type LocalBusinessJsonLdInput = {
  geo?: { latitude: number; longitude: number };
  /**
   * Page-relative path (e.g. "/contact") whose absolute URL should be the
   * `url` field on this LocalBusiness emission. Default = site root.
   * The shared `@id` (`${SITE_URL}/#localbusiness`) is unaffected.
   */
  pageUrl?: string;
};

/** Stable schema.org `@id` shared across every page that emits
 *  LocalBusiness. Hash-anchor pattern lets multiple pages reference the same
 *  entity without colliding with their own canonical URLs. */
function buildLocalBusinessId() {
  return `${SITE_URL}/#localbusiness`;
}

function buildLocalBusinessUrl(pageUrl?: string) {
  if (!pageUrl) return SITE_URL;
  // Allow callers to pass "/contact" or "contact" — normalize either to an
  // absolute URL against SITE_URL.
  const path = pageUrl.startsWith("/") ? pageUrl : `/${pageUrl}`;
  return `${SITE_URL}${path}`;
}

export function buildLocalBusiness(input: LocalBusinessJsonLdInput = {}) {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": buildLocalBusinessId(),
    name: BUSINESS.name,
    url: buildLocalBusinessUrl(input.pageUrl),
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: BUSINESS.address.addressLocality,
      addressRegion: BUSINESS.address.addressRegion,
      addressCountry: BUSINESS.address.addressCountry,
      // streetAddress intentionally omitted — service-area business.
    },
    areaServed: BUSINESS.serviceArea.map((city) => ({
      "@type": "City",
      name: city,
    })),
    ...(input.geo
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: input.geo.latitude,
            longitude: input.geo.longitude,
          },
        }
      : {}),
    sameAs: [BUSINESS.gbpUrl, ...BUSINESS.sameAs],
    // openingHours intentionally omitted (AI CEO call #1) — Human CEO has not
    // confirmed hours; inventing them violates CLAUDE.md §4 honesty rule.
    // aggregateRating intentionally omitted — 0 verified Google reviews
    // (brief §7); fabricating violates CLAUDE.md §4.
  } as const;
}

// ---------------------------------------------------------------------------
// Service — emitted on /standard-plan, /premium-plan, the three Tier 2 pillar
// pages, AND /free-audit. Field shape evolves additively:
//
//   - Original (plans): `offerPrice` emits a monthly UnitPriceSpecification.
//   - /free-audit (Phase 1 Step 7): `offer` emits a one-shot Offer with
//     `availability` + `url`; `providerRef` swaps the inline Organization
//     provider for an `{ "@id": … }` reference to the shared LocalBusiness;
//     `id` stamps a stable `@id` on the Service node itself; `serviceType`
//     allows the schema-level service category to differ from the page title.
//
// All four are optional → existing /standard-plan etc. call sites stay
// behavior-equivalent. Same additive pattern used for LocalBusiness `geo` and
// `pageUrl` in Step 7 (see contact brief §10).
// ---------------------------------------------------------------------------

export type ServiceJsonLdInput = {
  name: string;
  description: string;
  /** Absolute URL of the service page. */
  url: string;
  /** Schema.org `priceRange` — e.g. "$$". Optional. */
  priceRange?: string;
  /**
   * Original monthly-retainer Offer shape — emits a UnitPriceSpecification
   * (`MONTHLY` unit). Used by /standard-plan and /premium-plan.
   * Mutually-exclusive with `offer` below; if both supplied, `offer` wins.
   */
  offerPrice?: { value: number; currency: "USD" };
  /**
   * One-shot Offer shape — emits price + priceCurrency + optional availability
   * and per-Offer url. Used by /free-audit (`price: "0"`).
   * `price` is a string per Google's preferred Offer format and to keep "0"
   * distinguishable from "0.00" without floating-point ambiguity.
   */
  offer?: {
    price: string;
    priceCurrency: "USD";
    availability?: string;
    url?: string;
  };
  /**
   * Stable schema.org `@id` for the Service node itself. Free Audit uses
   * `${SITE_URL}/free-audit#service`. Optional — omit on plan pages that
   * don't need cross-page entity referencing yet.
   */
  id?: string;
  /**
   * When set, `provider` becomes `{ "@id": providerRef }` — references the
   * shared LocalBusiness `@id` (`${SITE_URL}/#localbusiness`) instead of
   * inlining the Organization. Keeps Google's entity graph consolidated
   * (one LocalBusiness, many Services that point at it). Optional — when
   * omitted, the original inline-Organization provider is emitted.
   */
  providerRef?: string;
  /**
   * Schema.org `serviceType` override. Defaults to `name`. Used when the page
   * `name` ("Free Local SEO Audit") differs from the canonical service
   * category ("Local SEO Audit").
   */
  serviceType?: string;
};

export function buildService(input: ServiceJsonLdInput) {
  const provider = input.providerRef
    ? { "@id": input.providerRef }
    : {
        "@type": "Organization",
        name: BUSINESS.name,
        url: SITE_URL,
      };

  // `offer` (richer one-shot) takes precedence over the legacy `offerPrice`.
  const offers = input.offer
    ? {
        "@type": "Offer",
        price: input.offer.price,
        priceCurrency: input.offer.priceCurrency,
        ...(input.offer.availability
          ? { availability: input.offer.availability }
          : {}),
        ...(input.offer.url ? { url: input.offer.url } : {}),
      }
    : input.offerPrice
      ? {
          "@type": "Offer",
          price: input.offerPrice.value,
          priceCurrency: input.offerPrice.currency,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: input.offerPrice.value,
            priceCurrency: input.offerPrice.currency,
            unitText: "MONTHLY",
          },
        }
      : null;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    ...(input.id ? { "@id": input.id } : {}),
    serviceType: input.serviceType ?? input.name,
    name: input.name,
    description: input.description,
    url: input.url,
    provider,
    areaServed: BUSINESS.serviceArea.map((city) => ({
      "@type": "City",
      name: city,
    })),
    ...(input.priceRange ? { priceRange: input.priceRange } : {}),
    ...(offers ? { offers } : {}),
  } as const;
}

// ---------------------------------------------------------------------------
// FAQPage — emitted on any page with a Q/A section.
// ---------------------------------------------------------------------------

export type FaqItem = { question: string; answer: string };

export function buildFaqPage(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

// ---------------------------------------------------------------------------
// BreadcrumbList — emitted on any page deeper than one level (Phase 2+).
// Per CLAUDE.md §4 + the plan, Tier 1 / Tier 2 pages don't render breadcrumbs.
// ---------------------------------------------------------------------------

export type BreadcrumbItem = { name: string; url: string };

export function buildBreadcrumbList(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
