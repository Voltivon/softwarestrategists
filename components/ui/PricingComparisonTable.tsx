// ============================================================================
// PricingComparisonTable — composition. Side-by-side feature comparison used
// below the two PricingCards on /standard-plan and /premium-plan. Server-
// Component-safe.
//
// Layout:
//   - ≥640px: 3-column table (label | Standard | Premium)
//   - <640px: two stacked card-style panels (one per plan), same feature rows
//
// Cell rendering:
//   - true   → green ✓ glyph
//   - false  → muted em-dash
//   - string → rendered verbatim (e.g. "Up to 10")
//
// Token-driven via PricingComparisonTable.module.css.
// ============================================================================

import * as React from "react";
import styles from "./PricingComparisonTable.module.css";

export type PricingFeature = {
  label: string;
  standard: boolean | string;
  premium: boolean | string;
};

export type PricingComparisonTableProps = {
  features: PricingFeature[];
  /** Caption / heading rendered above the table. Optional. */
  heading?: string;
  /** Plan column labels — defaults to "Standard" / "Premium". */
  standardLabel?: string;
  premiumLabel?: string;
  /** Adds the neon-accent edge to the "Premium" column. Defaults true. */
  premiumFeatured?: boolean;
  className?: string;
};

function CellCheck() {
  return (
    <span
      aria-label="Included"
      role="img"
      className={styles.checkIcon}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M3 8 L7 12 L13 4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
    </span>
  );
}

function CellDash() {
  return (
    <span
      aria-label="Not included"
      role="img"
      className={styles.dashIcon}
    >
      —
    </span>
  );
}

function renderCell(value: boolean | string) {
  if (value === true) return <CellCheck />;
  if (value === false) return <CellDash />;
  return <span>{value}</span>;
}

export function PricingComparisonTable({
  features,
  heading,
  standardLabel = "Standard",
  premiumLabel = "Premium",
  premiumFeatured = true,
  className,
}: PricingComparisonTableProps) {
  if (features.length === 0) return null;

  return (
    <div className={[styles.wrapper, className].filter(Boolean).join(" ")}>
      {heading ? <h2 className={styles.heading}>{heading}</h2> : null}

      {/* Desktop table */}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <caption className="sr-only">Plan feature comparison</caption>
          <thead>
            <tr className={styles.theadRow}>
              <th scope="col">Feature</th>
              <th scope="col" className={styles.planCell}>
                {standardLabel}
              </th>
              <th
                scope="col"
                className={`${styles.planCell} ${
                  premiumFeatured ? styles.planCellFeatured : ""
                }`}
              >
                {premiumLabel}
              </th>
            </tr>
          </thead>
          <tbody>
            {features.map((f) => (
              <tr key={f.label} className={styles.row}>
                <th scope="row" className={styles.rowLabel}>
                  {f.label}
                </th>
                <td className={styles.rowCell}>{renderCell(f.standard)}</td>
                <td className={styles.rowCell}>{renderCell(f.premium)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile stacked cards */}
      <div className={styles.cards}>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>{standardLabel}</h3>
          <ul className={styles.cardList}>
            {features.map((f) => (
              <li key={f.label} className={styles.cardItem}>
                <span className={styles.cardItemLabel}>{f.label}</span>
                <span className={styles.cardItemValue}>{renderCell(f.standard)}</span>
              </li>
            ))}
          </ul>
        </div>
        <div
          className={`${styles.card} ${
            premiumFeatured ? styles.cardFeatured : ""
          }`}
        >
          <h3
            className={`${styles.cardTitle} ${
              premiumFeatured ? styles.cardTitleFeatured : ""
            }`}
          >
            {premiumLabel}
          </h3>
          <ul className={styles.cardList}>
            {features.map((f) => (
              <li key={f.label} className={styles.cardItem}>
                <span className={styles.cardItemLabel}>{f.label}</span>
                <span className={styles.cardItemValue}>{renderCell(f.premium)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
