import type { MetadataRoute } from "next";

// Next.js's app/robots.ts route generates /robots.txt at build time. The
// sitemap reference points at the same SITE_URL so preview ↔ production
// cutover is a one-env-var change (matches the canonical/OG/JSON-LD strategy).
//
// Public route — no auth, no rate limiting. Allow all by default; we'll
// surgically Disallow paths once we have anything worth gating (admin UI,
// preview routes, etc.) — none in Phase 1.

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.softwarestrategists.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
