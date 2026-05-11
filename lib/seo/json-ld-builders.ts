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
// LocalBusiness — emitted on /contact. Declares both LocalBusiness and
// ProfessionalService (marketing agencies are a `ProfessionalService`
// subclass; both validate).
// ---------------------------------------------------------------------------

export function buildLocalBusiness() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    name: BUSINESS.name,
    url: SITE_URL,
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
    sameAs: [BUSINESS.gbpUrl, ...BUSINESS.sameAs],
    // openingHours intentionally omitted (AI CEO call #1) — Human CEO has not
    // confirmed hours; inventing them violates CLAUDE.md §4 honesty rule.
  } as const;
}

// ---------------------------------------------------------------------------
// Service — emitted on /standard-plan, /premium-plan, and the three Tier 2
// pillar pages. The `offers` block is optional (the Free Audit, for example,
// has no monetary offer).
// ---------------------------------------------------------------------------

export type ServiceJsonLdInput = {
  name: string;
  description: string;
  /** Absolute URL of the service page. */
  url: string;
  /** Schema.org `priceRange` — e.g. "$$". Optional. */
  priceRange?: string;
  /** If supplied, an Offer block is emitted. */
  offerPrice?: { value: number; currency: "USD" };
};

export function buildService(input: ServiceJsonLdInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: input.name,
    name: input.name,
    description: input.description,
    url: input.url,
    provider: {
      "@type": "Organization",
      name: BUSINESS.name,
      url: SITE_URL,
    },
    areaServed: BUSINESS.serviceArea.map((city) => ({
      "@type": "City",
      name: city,
    })),
    ...(input.priceRange ? { priceRange: input.priceRange } : {}),
    ...(input.offerPrice
      ? {
          offers: {
            "@type": "Offer",
            price: input.offerPrice.value,
            priceCurrency: input.offerPrice.currency,
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: input.offerPrice.value,
              priceCurrency: input.offerPrice.currency,
              unitText: "MONTHLY",
            },
          },
        }
      : {}),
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
