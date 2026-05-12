import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

/**
 * Content Security Policy — assembled as a single line via array join.
 *
 * Source-list rationale (every entry is tied to a real resource the page loads):
 *   - script-src 'self'                       — Next.js bundles served same-origin
 *   - script-src 'unsafe-inline'              — Next.js App Router hydration emits
 *                                                inline <script> tags (RSC payload,
 *                                                __NEXT_DATA__, GA4 bootstrap from
 *                                                @next/third-parties). Nonce-based
 *                                                CSP for App Router requires
 *                                                middleware, which is out of scope
 *                                                for static-headers. Documented
 *                                                residual risk in Pentest Notes.
 *   - script-src https://www.googletagmanager.com
 *                                              — GA4 loader (gtag.js)
 *   - script-src https://*.google-analytics.com
 *                                              — GA4 (legacy/edge endpoints)
 *
 *   - style-src 'self'                        — Tailwind v4 bundle served same-origin
 *   - style-src 'unsafe-inline'               — Next.js + Tailwind v4 inject inline
 *                                                <style> blocks for critical CSS and
 *                                                inline style="" attributes used on
 *                                                the scaffold homepage. Hash-based
 *                                                CSP would churn every build.
 *
 *   - img-src 'self'                          — same-origin images (none yet, future
 *                                                next/image output)
 *   - img-src data:                           — Next.js sometimes inlines tiny SVGs
 *                                                / placeholders as data: URIs
 *   - img-src https://www.google-analytics.com
 *                                              — GA4 collect endpoint also serves
 *                                                a 1x1 pixel in some flows
 *   - img-src https://www.googletagmanager.com
 *                                              — GTM/GA4 pixel
 *
 *   - font-src 'self'                         — Poppins is SELF-HOSTED by
 *                                                next/font/google at build time
 *                                                (no runtime fetch to gstatic).
 *                                                Verified via Network tab — no
 *                                                external font requests.
 *
 *   - connect-src 'self'                      — same-origin fetch / RSC streaming
 *   - connect-src https://*.google-analytics.com
 *                                              — GA4 beacons
 *   - connect-src https://*.analytics.google.com
 *                                              — GA4 server-side beacons
 *   - connect-src https://www.googletagmanager.com
 *                                              — GTM container fetch
 *
 *   - frame-src https://www.google.com        — Google Maps embed used by the
 *                                                <GBPMap> component on /contact
 *                                                and (potentially) /. Added in
 *                                                Phase 1 Step 5. Scoped to the
 *                                                single origin Google's Maps
 *                                                embed endpoint serves from —
 *                                                do not broaden to *.google.com
 *                                                until a second Google embed
 *                                                property (e.g. YouTube) ships.
 *
 *   - frame-ancestors 'none'                  — disallow embedding (belt + braces
 *                                                with X-Frame-Options: DENY)
 *   - base-uri 'self'                         — block <base> hijacking
 *   - form-action 'self'                      — forms only POST to same-origin
 *                                                Route Handlers
 *   - upgrade-insecure-requests               — silently upgrade any stray http://
 *                                                URL to https://
 *   - object-src 'none'                       — kill Flash/applet/plugin vectors
 *                                                (no <object>/<embed> on the site)
 *
 * Not included (intentional YAGNI — revisit per phase):
 *   - report-uri / report-to — no reporting endpoint yet
 *   - 'unsafe-eval' — Next.js production build doesn't need it; if dev HMR
 *                     complains, that's a dev-only concern, not a prod risk
 *   - fonts.googleapis.com / fonts.gstatic.com — Poppins is self-hosted
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://*.google-analytics.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://www.google-analytics.com https://www.googletagmanager.com",
  "font-src 'self'",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  "frame-src https://www.google.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

/**
 * OWASP-aligned response headers applied to every route via Next.js `headers()`.
 * Headers are static — no middleware runtime cost. Per CLAUDE.md §5 recurring
 * known-issue checklist.
 */
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: contentSecurityPolicy,
  },
  {
    // 2-year HSTS, includes subdomains, preload-list eligible. Production
    // cutover should submit to https://hstspreload.org once the apex serves
    // this header consistently. Documented in Step 2 hand-off.
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    // Block MIME-sniffing — forces declared Content-Type to be respected.
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    // Belt-and-braces with CSP frame-ancestors 'none'. Older browsers honor
    // X-Frame-Options when they don't understand frame-ancestors.
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    // Industry-standard default — full referrer on same-origin, origin-only
    // on cross-origin HTTPS, nothing on HTTPS→HTTP downgrades.
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    // Deny powerful features the marketing site doesn't need.
    // `browsing-topics=()` opts the site out of Google's Topics API.
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Step 1 of Phase 1 — scaffold only. Step 2 adds the security headers below.
  // Redirect map for legacy URLs lands at cutover (see CLAUDE.md §0).
  reactStrictMode: true,

  // Pin Turbopack's workspace root to this project, otherwise it walks up and
  // picks the user's home-level package-lock.json — which causes mis-watching
  // and the noisy "Next.js inferred your workspace root" warning.
  turbopack: {
    root: __dirname,
  },

  async headers() {
    return [
      {
        // Apply to every route — pages, static assets, API. Headers are cheap
        // and consistent application is the point.
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
