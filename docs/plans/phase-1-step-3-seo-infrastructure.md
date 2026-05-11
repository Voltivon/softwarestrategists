# Phase 1, Step 3 — SEO Infrastructure

**Owner:** Frontend Agent (dispatched by AI CEO; SE planning hop compressed for tight, well-scoped step)
**Branch:** `phase-1-foundation` @ `4875e25`
**Predecessor:** Step 2 (security headers)
**Successor:** Step 4 (Header + Footer — Footer consumes `lib/business.ts`)
**Date authored:** 2026-05-11

---

## Objective

Build the SEO infrastructure that the rest of Phase 1 (and all future phases) consumes. After this step:

- Every page's `<title>`, description, OG, Twitter, canonical, and JSON-LD become a one-liner per page (just `export const metadata` + a `<JsonLd>` component).
- `/sitemap.xml` and `/robots.txt` are live and auto-update as the page registry grows.
- The Footer (Step 4) reads NAP from `lib/business.ts` instead of hard-coding.
- The five locked NAP fields and the five service-area cities have a single source of truth — typos here are a local-SEO blocker, so isolation matters.

---

## Out of scope (phase leak risk)

- Per-page `metadata` exports (Steps 7-8 — done page-by-page from SEO briefs)
- Per-page content (Steps 7-8)
- `Header` + `Footer` components (Step 4 — Footer consumes the business module but doesn't build it)
- UI components like `Button` / `Card` (Step 5)
- Form handlers (Step 6)

---

## AI CEO calls (resolving the design choices)

1. **Business hours:** Not specified in CLAUDE.md §0. **Omit `openingHours` from `LocalBusiness` JSON-LD entirely** until the Human CEO supplies confirmed hours. Schema.org explicitly allows omitting `openingHours` for service-area businesses. Inventing hours risks bait-and-switch claims that fail the §4 honesty rule.
2. **GBP `sameAs`:** Use the `gbpUrl` from CLAUDE.md §0 verbatim (the long Google search URL). It's the locked source of truth. Flag in code comment that the canonical GBP "place page" URL would be tighter — a follow-up after Human CEO confirms the canonical Maps link.
3. **`changeFrequency` defaults:** Home `weekly`, plans/contact `monthly`, about/legal `yearly`. Sitemap signals are advisory; bots ignore them anyway, but no need to lie.
4. **Phase leak in sitemap:** Sitemap includes **only the 11 Phase 1 pages**. Tier 3+ pages are added when they ship in Phase 2+.
5. **Breadcrumbs on Tier 1 pages:** Don't render. CLAUDE.md §4 says "BreadcrumbList on any page deeper than one level" — Tier 1 pages are at the root, so no breadcrumb. Tier 2 pillar pages are also at the root (`/ai-automation`) — also no breadcrumb in Phase 1. Build the component now; first real use is Phase 2 service pages (`/ai-automation/<service>`).

---

## Deliverables (in order — dependency-driven)

### 1. `lib/business.ts`

Single source of truth for NAP, GBP, service area. Imported by `lib/seo/json-ld-builders.ts`, the Footer (Step 4), and any page that displays NAP (`/contact`, `/`).

```typescript
export const BUSINESS = {
  name: "SoftwareStrategists",
  legalName: "SoftwareStrategists",
  // Service-area business — no street address by design (CLAUDE.md §0)
  address: {
    addressLocality: "Redlands",
    addressRegion: "CA",
    addressCountry: "US",
  },
  // tel: format for JSON-LD `telephone`; display form for the UI
  telephone: "+1-909-601-1475",
  telephoneDisplay: "909-601-1475",
  email: "contact@softwarestrategists.com",
  // The full GBP search URL from CLAUDE.md §0 — locked. The canonical
  // place-page URL would be tighter; flag as a follow-up.
  gbpUrl:
    "https://www.google.com/search?q=SoftwareStrategists&stick=H4sIAAAAAAAA_-NgU1I1qEg0TzWwTEy1MLY0Skk1TU6yMqgwNDEyNTQ0sjC1SLE0MUw2XMQqHJyfVlKeWJQaXFKUWJKanllcUgwAxwuwcj8AAAA&hl=en&mat=CeDRXExBT_NQElcBTVDHnmZFyn5MmtYmKIBKYg73a7Jly4YxQyvCatRQ0iXdvqhjcsXpU6Y7-0qc56RMNylkQudNzdcj9wQTxggIRxm_r-3-7uBNwtLHioi4yi_ejAk15OU&authuser=2",
  // 5 cities — CLAUDE.md §0. Footer and homepage must list all five.
  serviceArea: [
    "Redlands",
    "San Bernardino",
    "Loma Linda",
    "Yucaipa",
    "Highland",
  ] as const,
  // Empty for now — `gbpUrl` is the only verified external profile.
  sameAs: [] as const,
} as const;

export type Business = typeof BUSINESS;
```

### 2. `lib/page-registry.ts`

Typed registry of all Phase 1 pages. Drives `sitemap.ts`, nav menus, breadcrumbs. Per-page `<title>` / `description` overrides come from each page file's `metadata` export — the registry holds the SLUG + tier + JSON-LD type + sitemap config + a placeholder title for nav usage.

```typescript
export type Tier = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
export type ChangeFrequency =
  | "always" | "hourly" | "daily" | "weekly"
  | "monthly" | "yearly" | "never";

export type PageEntry = {
  slug: string;            // path component, e.g. "/" or "/free-audit"
  navLabel: string;        // for nav menus and breadcrumb crumbs
  tier: Tier;
  parent?: string;         // slug of parent page (for breadcrumbs in Phase 2+)
  // Suggested JSON-LD type for the page. The page file imports the matching
  // typed wrapper. Not exhaustive — pages can attach additional types as needed.
  jsonLdType?: "Organization" | "LocalBusiness" | "Service" | "FAQPage" | "Article" | "BlogPosting";
  sitemap: {
    priority: number;       // 0.0 – 1.0
    changeFrequency: ChangeFrequency;
  };
  // If true, the page is in the live build. False = scaffolded but not in
  // sitemap yet. All 11 Phase 1 pages are `true`. Future phases append
  // entries with `inPhase1: false` -> set to true when shipped.
  shipped: boolean;
};

// 11 Phase 1 pages. Slugs are LOCKED per CLAUDE.md §0 — do not modify.
export const PAGES: readonly PageEntry[] = [
  // Tier 1 (8)
  { slug: "/",                  navLabel: "Home",             tier: 1, jsonLdType: "Organization",   sitemap: { priority: 1.0, changeFrequency: "weekly"  }, shipped: true },
  { slug: "/about",             navLabel: "About",            tier: 1, sitemap: { priority: 0.7, changeFrequency: "yearly"  }, shipped: true },
  { slug: "/contact",           navLabel: "Contact",          tier: 1, jsonLdType: "LocalBusiness",  sitemap: { priority: 0.9, changeFrequency: "monthly" }, shipped: true },
  { slug: "/free-audit",        navLabel: "Free Audit",       tier: 1, sitemap: { priority: 0.9, changeFrequency: "monthly" }, shipped: true },
  { slug: "/standard-plan",     navLabel: "Standard Plan",    tier: 1, jsonLdType: "Service",        sitemap: { priority: 0.8, changeFrequency: "monthly" }, shipped: true },
  { slug: "/premium-plan",      navLabel: "Premium Plan",     tier: 1, jsonLdType: "Service",        sitemap: { priority: 0.8, changeFrequency: "monthly" }, shipped: true },
  { slug: "/privacy-policy",    navLabel: "Privacy Policy",   tier: 1, sitemap: { priority: 0.3, changeFrequency: "yearly"  }, shipped: true },
  { slug: "/terms",             navLabel: "Terms",            tier: 1, sitemap: { priority: 0.3, changeFrequency: "yearly"  }, shipped: true },
  // Tier 2 pillars (3)
  { slug: "/ai-automation",            navLabel: "AI Automation",            tier: 2, jsonLdType: "Service", sitemap: { priority: 0.9, changeFrequency: "monthly" }, shipped: true },
  { slug: "/local-seo",                navLabel: "Local SEO",                tier: 2, jsonLdType: "Service", sitemap: { priority: 0.9, changeFrequency: "monthly" }, shipped: true },
  { slug: "/full-service-marketing",   navLabel: "Full-Service Marketing",   tier: 2, jsonLdType: "Service", sitemap: { priority: 0.9, changeFrequency: "monthly" }, shipped: true },
] as const;

// Lookup helper — used by Breadcrumbs and per-page metadata in Phase 2+.
export function findPage(slug: string): PageEntry | undefined {
  return PAGES.find((p) => p.slug === slug);
}
```

### 3. `lib/seo/json-ld-builders.ts`

Pure functions that build the schema objects. Components in `components/seo/*` render them. Keeping the builders pure makes them testable.

```typescript
import { BUSINESS } from "@/lib/business";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.softwarestrategists.com";

export function buildOrganization() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BUSINESS.name,
    url: SITE_URL,
    // logo URL — TBD. Use SITE_URL + "/logo.png" placeholder; the asset doesn't
    // exist yet (Step 5 likely adds a logo SVG). If you ship a placeholder URL,
    // make sure the file exists at build time — otherwise omit the field.
    // RECOMMEND: omit `logo` until a real asset exists. Schema.org allows it.
    contactPoint: {
      "@type": "ContactPoint",
      telephone: BUSINESS.telephone,
      contactType: "customer service",
      email: BUSINESS.email,
      areaServed: BUSINESS.serviceArea,
      availableLanguage: ["English"],
    },
    sameAs: [BUSINESS.gbpUrl, ...BUSINESS.sameAs],
  };
}

export function buildLocalBusiness() {
  return {
    "@context": "https://schema.org",
    // Specifically `ProfessionalService` is a closer match for a marketing
    // agency than the generic LocalBusiness. Both validate.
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
    },
    areaServed: BUSINESS.serviceArea.map((city) => ({
      "@type": "City",
      name: city,
    })),
    sameAs: [BUSINESS.gbpUrl, ...BUSINESS.sameAs],
    // openingHours intentionally omitted — Human CEO has not confirmed hours
    // and inventing them would violate the CLAUDE.md §4 honesty rule.
  };
}

export type ServiceJsonLdInput = {
  name: string;
  description: string;
  url: string;          // absolute URL of the service page
  priceRange?: string;  // e.g. "$$" — optional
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
    areaServed: BUSINESS.serviceArea.map((city) => ({ "@type": "City", name: city })),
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
  };
}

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
```

### 4. `components/seo/JsonLd.tsx`

The single generic renderer. Server Component — runs at build time, output is inlined into the HTML.

```tsx
type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

export function JsonLd({ data }: JsonLdProps) {
  // JSON.stringify is XSS-safe IFF `data` is built from typed builders with no
  // user input. All callers in this codebase pass typed builder output, never
  // raw user input. If that ever changes, switch to a JSON-escaping helper
  // that handles `</script>` and Unicode line-separator edge cases.
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
```

### 5. `components/seo/OrganizationJsonLd.tsx`, `LocalBusinessJsonLd.tsx`, `ServiceJsonLd.tsx`, `FaqPageJsonLd.tsx`, `BreadcrumbListJsonLd.tsx`

Each is a thin Server Component that calls the corresponding builder and renders `<JsonLd>`. Example:

```tsx
import { JsonLd } from "./JsonLd";
import { buildOrganization } from "@/lib/seo/json-ld-builders";

export function OrganizationJsonLd() {
  return <JsonLd data={buildOrganization()} />;
}
```

`ServiceJsonLd` and `FaqPageJsonLd` take props (since the data varies per page). The others are parameterless (build from `BUSINESS` directly).

### 6. `components/seo/Breadcrumbs.tsx`

Visible breadcrumb + matching `BreadcrumbList` JSON-LD. **No-op in Phase 1** — none of the 11 pages are deeper than one level. Build it anyway so Phase 2 service pages can use it without a second round of design work.

```tsx
import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { buildBreadcrumbList, type BreadcrumbItem } from "@/lib/seo/json-ld-builders";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.softwarestrategists.com";

export type BreadcrumbProps = {
  items: { label: string; href: string }[];  // first item is typically { label: "Home", href: "/" }
};

export function Breadcrumbs({ items }: BreadcrumbProps) {
  if (items.length <= 1) return null;  // single-item breadcrumb is noise

  const jsonLdItems: BreadcrumbItem[] = items.map((it) => ({
    name: it.label,
    url: `${SITE_URL}${it.href}`,
  }));

  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol style={{ display: "flex", gap: "0.5rem", listStyle: "none", padding: 0, margin: 0 }}>
          {items.map((it, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={it.href} style={{ display: "flex", gap: "0.5rem" }}>
                {isLast ? (
                  <span aria-current="page">{it.label}</span>
                ) : (
                  <>
                    <Link href={it.href}>{it.label}</Link>
                    <span aria-hidden="true">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={buildBreadcrumbList(jsonLdItems)} />
    </>
  );
}
```

Inline styles here are intentional and minimal — final Tailwind classes get applied in Step 5 (UI components) when the design tokens are exercised.

### 7. `app/sitemap.ts`

Next.js's `app/sitemap.ts` route generates `/sitemap.xml` at build time.

```typescript
import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/page-registry";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.softwarestrategists.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PAGES.filter((p) => p.shipped).map((page) => ({
    url: `${SITE_URL}${page.slug === "/" ? "" : page.slug}`,
    lastModified: now,
    changeFrequency: page.sitemap.changeFrequency,
    priority: page.sitemap.priority,
  }));
}
```

### 8. `app/robots.ts`

```typescript
import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.softwarestrategists.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
```

---

## TypeScript / aliasing

The plan uses `@/lib/...` and `@/components/seo/...` imports. The `tsconfig.json` `paths` alias is already set up in Step 1 (`"@/*": ["./*"]`). Frontend verifies the alias resolves both at type-check and at build.

---

## Verification gate (Frontend runs before reporting complete)

1. `npm run build` succeeds. Paste output. Confirm the build report shows `/sitemap.xml` and `/robots.txt` as generated routes.
2. `npm run lint` clean.
3. `npx tsc --noEmit` clean.
4. `npm run dev` boots. Paste output.
5. `curl -s http://localhost:<port>/sitemap.xml` returns valid XML with all 11 Phase 1 URLs. **Paste the full XML body.**
6. `curl -s http://localhost:<port>/robots.txt` returns the expected `User-agent: *` block with a `Sitemap:` line. **Paste the body.**
7. **JSON-LD round-trip:** in a quick scratch test page (or by temporarily mounting `<OrganizationJsonLd />` on `/`), confirm the inlined `<script type="application/ld+json">` is valid JSON. Use `node -e "JSON.parse(require('fs').readFileSync(...))"` or paste into a JSON validator. Confirm `@context`, `@type`, `name`, `telephone`, `email`, and `areaServed` are present and match `lib/business.ts`. Remove the scratch mount before completing the step.
8. `grep -nr "+1-909-601-1475" --include="*.ts" --include="*.tsx" .` should show the phone number appearing ONLY in `lib/business.ts` — confirms single source of truth. Same for `contact@softwarestrategists.com`. Paste the grep output.

---

## Hard constraints

- **No phase leak.** Sitemap, registry, builders, components — none of them touch Tier 3+ pages.
- **Slug freeze.** Every slug in `PAGES` exactly matches CLAUDE.md §0. No renames, no pluralizing, no stop-word additions.
- **NAP exact match with CLAUDE.md §0.** Phone, email, name, city, region — verbatim. A typo here breaks GBP-website consistency, which is a local-SEO ranking signal.
- **`openingHours` omitted from `LocalBusiness` JSON-LD** (AI CEO call #1).
- **No git commit / no git push.** AI CEO commits at the Step 3 boundary.
- **No content changes to `app/page.tsx`.** Placeholder stays. Real homepage lands in Step 7.
- **No new dependencies** unless absolutely required. Sitemap and robots are built-in to Next.js's `app/` routes; no external package needed.
- **`<JsonLd>` must use `dangerouslySetInnerHTML`** (Server Component, build-time inlined). Document the XSS-safety reasoning inline.

---

## Skills required (Frontend)

- `superpowers:test-driven-development` — write a small unit test for at least one builder function (e.g., `buildBreadcrumbList`) before implementing, to lock the schema shape. Optional for the others if their shape is mechanical.
- `superpowers:verification-before-completion` — mandatory.
- `frontend-design:frontend-design` — not needed for this step (no visual design).

---

## Pentest notes (Frontend includes in hand-off)

- `dangerouslySetInnerHTML` on JSON-LD: XSS-safe only because data is built from typed builders, not user input. Document this in the `JsonLd` component comment. The day someone adds a builder that accepts unsanitized user input, this is a real injection vector.
- `lib/business.ts` is a public, build-time-inlined module. No secrets land here. Email and phone are intentionally public.
- `sitemap.ts` and `robots.ts` are public by design (that's their entire purpose) — no auth gating, no rate limiting.
- No new attack surface above the headers added in Step 2.

---

## Hand-back to AI CEO

When done, return:
1. `git status --short`
2. Full list of new/modified files
3. Verification report (all 8 gates above with actual output pasted)
4. Any deviations from this plan with reasons
5. Suggestion: proceed to Step 4 (Header + Footer) or pause for AI CEO commit boundary
