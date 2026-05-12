// Typed registry of all pages in the build. Drives:
//   - app/sitemap.ts                 (sitemap.xml — `shipped: true` rows only)
//   - Header navigation               (Phase 1 Step 4)
//   - Breadcrumb hydration            (Phase 2+ Tier 3 service pages)
//
// Per-page `<title>` / `<meta description>` / OG / Twitter come from each
// page's own `export const metadata`; this registry only holds the routing /
// JSON-LD type / sitemap-config metadata that is naturally site-wide.

export type Tier = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type ChangeFrequency =
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never";

export type PageEntry = {
  /** Path component, e.g. "/" or "/free-audit". Locked per CLAUDE.md §0. */
  slug: string;
  /** Label for nav menus and breadcrumb crumbs. */
  navLabel: string;
  tier: Tier;
  /** Slug of parent page — used by Breadcrumbs in Phase 2+. */
  parent?: string;
  /**
   * Suggested JSON-LD type for the page. The page file imports the matching
   * typed wrapper from components/seo. Not exhaustive — pages can attach
   * additional types (e.g. FAQPage on top of Service) as needed.
   */
  jsonLdType?:
    | "Organization"
    | "LocalBusiness"
    | "Service"
    | "FAQPage"
    | "Article"
    | "BlogPosting";
  sitemap: {
    /** 0.0 – 1.0 — relative priority, advisory only. */
    priority: number;
    changeFrequency: ChangeFrequency;
  };
  /**
   * True = the page is live and belongs in sitemap.xml. False = scaffolded
   * but not yet shipped. All 11 Phase 1 pages are `true`. Future-phase entries
   * are appended with `shipped: false` and flipped to `true` when they ship.
   */
  shipped: boolean;
};

// 11 Phase 1 pages. Slugs are LOCKED per CLAUDE.md §0 — do not rename,
// pluralize, reorder words, or add stop words. Phase 2+ pages are NOT
// listed here (phase leak — they get appended when those phases start).
export const PAGES: readonly PageEntry[] = [
  // Tier 1 — core marketing (8 pages)
  {
    slug: "/",
    navLabel: "Home",
    tier: 1,
    jsonLdType: "Organization",
    sitemap: { priority: 1.0, changeFrequency: "weekly" },
    shipped: true,
  },
  {
    slug: "/about",
    navLabel: "About",
    tier: 1,
    sitemap: { priority: 0.7, changeFrequency: "yearly" },
    shipped: true,
  },
  {
    slug: "/contact",
    navLabel: "Contact",
    tier: 1,
    jsonLdType: "LocalBusiness",
    sitemap: { priority: 0.9, changeFrequency: "monthly" },
    shipped: true,
  },
  {
    slug: "/free-audit",
    navLabel: "Free Audit",
    tier: 1,
    sitemap: { priority: 0.9, changeFrequency: "monthly" },
    shipped: true,
  },
  {
    slug: "/standard-plan",
    navLabel: "Standard Plan",
    tier: 1,
    jsonLdType: "Service",
    sitemap: { priority: 0.8, changeFrequency: "monthly" },
    shipped: true,
  },
  {
    slug: "/premium-plan",
    // Display name renamed from "Premium" -> "Flagship" by Human CEO 2026-05-12.
    // Slug stays /premium-plan per CLAUDE.md §0 slug freeze.
    navLabel: "Flagship Plan",
    tier: 1,
    jsonLdType: "Service",
    sitemap: { priority: 0.8, changeFrequency: "monthly" },
    shipped: true,
  },
  {
    slug: "/privacy-policy",
    navLabel: "Privacy Policy",
    tier: 1,
    sitemap: { priority: 0.3, changeFrequency: "yearly" },
    shipped: true,
  },
  {
    slug: "/terms",
    navLabel: "Terms",
    tier: 1,
    sitemap: { priority: 0.3, changeFrequency: "yearly" },
    shipped: true,
  },
  // Tier 2 — pillar service pages (3 pages)
  {
    slug: "/ai-automation",
    navLabel: "AI Automation",
    tier: 2,
    jsonLdType: "Service",
    sitemap: { priority: 0.9, changeFrequency: "monthly" },
    shipped: true,
  },
  {
    slug: "/local-seo",
    navLabel: "Local SEO",
    tier: 2,
    jsonLdType: "Service",
    sitemap: { priority: 0.9, changeFrequency: "monthly" },
    shipped: true,
  },
  {
    slug: "/full-service-marketing",
    navLabel: "Full-Service Marketing",
    tier: 2,
    jsonLdType: "Service",
    sitemap: { priority: 0.9, changeFrequency: "monthly" },
    shipped: true,
  },
] as const;

/** Lookup helper — used by Breadcrumbs and per-page metadata in Phase 2+. */
export function findPage(slug: string): PageEntry | undefined {
  return PAGES.find((p) => p.slug === slug);
}
