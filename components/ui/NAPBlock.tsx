// ============================================================================
// NAPBlock — composition. Standalone reusable Name/Address/Phone display.
// Server-Component-safe. Used on /contact (Step 7) and may also appear on /
// and select pillar pages.
//
// CRITICAL: zero hard-coded NAP strings. All fields sourced from
// lib/business.ts — the same single-source-of-truth rule the Footer follows
// (CLAUDE.md §0). The Step 5 verification gate greps for the locked phone
// and email literals; both must appear ONLY in lib/business.ts.
//
// Token-driven via Tailwind arbitrary-value classes referencing @theme
// variables. Uses <address> for semantics (CLAUDE.md §4 — semantic HTML).
// ============================================================================

import * as React from "react";
import { BUSINESS } from "@/lib/business";

export type NAPBlockProps = {
  /** Show the 5-city service area list under the contact details. Defaults true. */
  showServiceArea?: boolean;
  /** Show the GBP profile link. Defaults true. */
  showGBPLink?: boolean;
  /** Visual variant: `default` = labeled rows; `compact` = inline microcopy. */
  variant?: "default" | "compact";
  className?: string;
  /** Optional heading rendered above the block (e.g. "Get in touch"). */
  heading?: string;
};

function ExtArrow() {
  return (
    <span
      aria-hidden="true"
      className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5"
    >
      ↗
    </span>
  );
}

export function NAPBlock({
  showServiceArea = true,
  showGBPLink = true,
  variant = "default",
  className,
  heading,
}: NAPBlockProps) {
  const labelCls =
    "text-[0.6875rem] font-semibold uppercase tracking-widest text-[var(--color-muted)]";
  const valueCls =
    "text-[var(--color-fg)] no-underline hover:text-[var(--color-accent)] focus-visible:text-[var(--color-accent)] transition-colors";

  if (variant === "compact") {
    return (
      <div className={["flex flex-col gap-1", className].filter(Boolean).join(" ")}>
        {heading ? <h2 className="text-[length:var(--text-h3)] font-bold">{heading}</h2> : null}
        <address className="not-italic text-sm text-[var(--color-fg)] leading-relaxed">
          {BUSINESS.address.addressLocality}, {BUSINESS.address.addressRegion} ·{" "}
          <a href={`tel:${BUSINESS.telephone}`} className={valueCls}>
            {BUSINESS.telephoneDisplay}
          </a>{" "}
          ·{" "}
          <a href={`mailto:${BUSINESS.email}`} className={valueCls}>
            {BUSINESS.email}
          </a>
        </address>
      </div>
    );
  }

  return (
    <div
      className={[
        "flex flex-col gap-5 text-[var(--color-fg)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {heading ? (
        <h2 className="text-[length:var(--text-h3)] font-bold">{heading}</h2>
      ) : null}

      <address className="not-italic flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <span className={labelCls}>Location</span>
          <span className="text-base">
            {BUSINESS.address.addressLocality},{" "}
            {BUSINESS.address.addressRegion}
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <span className={labelCls}>Phone</span>
          <a
            href={`tel:${BUSINESS.telephone}`}
            className={`${valueCls} text-base font-semibold`}
          >
            {BUSINESS.telephoneDisplay}
          </a>
        </div>

        <div className="flex flex-col gap-1">
          <span className={labelCls}>Email</span>
          <a
            href={`mailto:${BUSINESS.email}`}
            className={`${valueCls} text-base font-semibold break-all`}
          >
            {BUSINESS.email}
          </a>
        </div>
      </address>

      {showServiceArea ? (
        <div className="flex flex-col gap-2">
          <span className={labelCls}>Service area</span>
          <ul className="flex flex-wrap gap-x-2 gap-y-1 text-sm text-[var(--color-fg)] list-none p-0 m-0">
            {BUSINESS.serviceArea.map((city, idx) => (
              <li key={city} className="flex items-center gap-2">
                <span>{city}</span>
                {idx < BUSINESS.serviceArea.length - 1 ? (
                  <span aria-hidden="true" className="text-[var(--color-border)]">
                    /
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {showGBPLink ? (
        <a
          href={BUSINESS.gbpUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={
            "group inline-flex items-center gap-1.5 self-start mt-1 " +
            "text-xs font-semibold uppercase tracking-widest " +
            "text-[var(--color-accent)] hover:text-[var(--color-fg)] " +
            "focus-visible:text-[var(--color-fg)] transition-colors no-underline"
          }
        >
          <span>View Google profile</span>
          <ExtArrow />
        </a>
      ) : null}
    </div>
  );
}
