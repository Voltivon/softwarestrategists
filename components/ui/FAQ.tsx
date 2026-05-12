// ============================================================================
// FAQ — Server Component shell. Renders <section>, optional <h2>, and a list
// of <FAQItem> rows using native <details>/<summary> (no client boundary).
//
// Automatically mounts <FaqPageJsonLd items={items} /> (Step 3 component) so
// every visible FAQ also emits the matching FAQPage structured data per
// Google's guidelines. CLAUDE.md §4 requires items to match visible questions
// verbatim — caller passes one array, both consumers read it.
//
// Token-driven via FAQ.module.css (resolves against globals.css @theme).
// No new JSON-LD component — reuses FaqPageJsonLd from Step 3.
// ============================================================================

import * as React from "react";
import { FAQItem } from "./FAQItem";
import { FaqPageJsonLd } from "@/components/seo/FaqPageJsonLd";
import styles from "./FAQ.module.css";

export type FAQItemData = {
  question: string;
  answer: string;
};

export type FAQProps = {
  items: FAQItemData[];
  /** Heading rendered above the list. Omit if the page renders its own. */
  heading?: string;
  /**
   * If true, the first item starts open. Defaults to false so screen readers
   * announce a fully collapsed list and tab order is predictable.
   */
  defaultOpenFirst?: boolean;
  /**
   * If true, suppress the FAQPage JSON-LD emission (caller emits manually for
   * de-duped multi-FAQ pages). Defaults to false — emit by default.
   */
  suppressJsonLd?: boolean;
  className?: string;
};

export function FAQ({
  items,
  heading,
  defaultOpenFirst = false,
  suppressJsonLd = false,
  className,
}: FAQProps) {
  if (items.length === 0) return null;

  return (
    <section className={[styles.wrapper, className].filter(Boolean).join(" ")}>
      {heading ? <h2 className={styles.heading}>{heading}</h2> : null}
      <ul className={styles.list}>
        {items.map((item, idx) => (
          <FAQItem
            key={item.question}
            question={item.question}
            answer={item.answer}
            defaultOpen={defaultOpenFirst && idx === 0}
          />
        ))}
      </ul>
      {!suppressJsonLd ? <FaqPageJsonLd items={items} /> : null}
    </section>
  );
}
