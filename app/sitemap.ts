import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/page-registry";

// Next.js's app/sitemap.ts route generates /sitemap.xml at build time. The set
// of URLs is driven by lib/page-registry.ts — adding a page there auto-adds
// it to the sitemap. The `shipped: true` filter is what keeps Tier 3+ pages
// out of Phase 1 (phase-leak prevention).
//
// Public route — no auth, no rate limiting, no PII. Cacheable by design.

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.softwarestrategists.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PAGES.filter((p) => p.shipped).map((page) => ({
    // Strip the trailing slash for the homepage so we don't double-slash.
    url: `${SITE_URL}${page.slug === "/" ? "" : page.slug}`,
    lastModified: now,
    changeFrequency: page.sitemap.changeFrequency,
    priority: page.sitemap.priority,
  }));
}
