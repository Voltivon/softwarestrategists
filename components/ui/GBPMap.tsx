// ============================================================================
// GBPMap — Google Maps embed wrapper. Server-Component-safe.
//
// Embed URL: anchored to a search for "SoftwareStrategists Redlands CA" — does
// NOT require a Google Maps API key. If the embed falls flat visually, log a
// follow-up to switch to a `place_id`-anchored embed once the canonical Maps
// place URL is confirmed by the Human CEO (plan §E1).
//
// CSP NOTE (raised in Step 5 hand-off — DO NOT silently fix):
//   - The current CSP (next.config.mjs:72-84) sets `frame-ancestors 'none'`
//     but no `frame-src` directive. The default `frame-src` falls back to
//     `default-src 'self'`, which BLOCKS the Google Maps embed.
//   - Proposed addition (AI CEO authorizes): `frame-src https://www.google.com`
//     inside the CSP array in next.config.mjs.
//   - Frontend does not edit next.config.mjs — flagged for AI CEO review.
//
// Accessibility:
//   - `title` on the <iframe> is REQUIRED by WCAG and Lighthouse.
//   - `loading="lazy"` defers offscreen load (Lighthouse perf).
//   - `referrerPolicy="no-referrer-when-downgrade"` matches Google's default.
// ============================================================================

import * as React from "react";
import { BUSINESS } from "@/lib/business";
import styles from "./GBPMap.module.css";

export type GBPMapProps = {
  /** Mobile height in px. Defaults to 320. */
  heightMobile?: number;
  /** Desktop height in px. Defaults to 480. */
  heightDesktop?: number;
  /** Optional heading rendered above the map. */
  heading?: string;
  /** Show the "Open in Google Maps" caption row under the iframe. Defaults true. */
  showCaption?: boolean;
  className?: string;
};

// Search-anchored embed: works without an API key. URL-encoded query string
// targets the business by name + city to anchor on the right pin.
const SEARCH_QUERY = encodeURIComponent(
  `${BUSINESS.name} ${BUSINESS.address.addressLocality} ${BUSINESS.address.addressRegion}`,
);
const EMBED_SRC = `https://www.google.com/maps?q=${SEARCH_QUERY}&output=embed`;

export function GBPMap({
  heightMobile = 320,
  heightDesktop = 480,
  heading,
  showCaption = true,
  className,
}: GBPMapProps) {
  // Inline style is the lightest way to carry per-instance height into the
  // iframe; the CSS Module sets all the visual styling.
  const iframeStyle: React.CSSProperties = {
    height: heightMobile,
  };

  return (
    <section
      className={["flex flex-col gap-4", className].filter(Boolean).join(" ")}
    >
      {heading ? (
        <h2 className="text-[length:var(--text-h3)] font-bold leading-tight">
          {heading}
        </h2>
      ) : null}

      <div className={styles.frame}>
        <iframe
          className={styles.iframe}
          src={EMBED_SRC}
          title={`${BUSINESS.name} on Google Maps — ${BUSINESS.address.addressLocality}, ${BUSINESS.address.addressRegion}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen={false}
          style={iframeStyle}
        />
        {/* Media query for desktop height — kept inline so the iframe stays
            in sync with the heightDesktop prop. Tailwind can't drive iframe
            height directly through `style`. */}
        <style>{`
          @media (min-width: 768px) {
            .${styles.iframe} { height: ${heightDesktop}px !important; }
          }
        `}</style>
      </div>

      {showCaption ? (
        <div className={styles.caption}>
          <span>
            Serving {BUSINESS.address.addressLocality},{" "}
            {BUSINESS.address.addressRegion}
          </span>
          <a
            href={BUSINESS.gbpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.captionLink}
          >
            <span>Open profile</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      ) : null}
    </section>
  );
}
