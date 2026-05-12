// ============================================================================
// FAQItem — single Q/A row using <details>/<summary> for native
// no-JS-required accordion. Server-Component-safe — no useState, no client
// boundary. The chevron rotation is CSS-only (keyed off the [open] attribute
// the browser sets natively on <details>).
//
// Accessibility: <details>/<summary> handles aria-expanded natively. Screen
// readers announce "expanded"/"collapsed" without any extra wiring.
// ============================================================================

import * as React from "react";
import styles from "./FAQ.module.css";

export type FAQItemProps = {
  question: string;
  answer: string;
  /** Open by default — useful for the first item, optional. */
  defaultOpen?: boolean;
};

function Chevron() {
  return (
    <span aria-hidden="true" className={styles.chevron}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path
          d="M3 5 L7 9 L11 5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
    </span>
  );
}

export function FAQItem({ question, answer, defaultOpen }: FAQItemProps) {
  return (
    <li className={styles.item}>
      <details className={styles.details} open={defaultOpen}>
        <summary className={styles.summary}>
          <span className={styles.question}>{question}</span>
          <Chevron />
        </summary>
        <div className={styles.answer}>
          <p>{answer}</p>
        </div>
      </details>
    </li>
  );
}
