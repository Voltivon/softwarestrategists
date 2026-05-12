// ============================================================================
// Card — atom container. Server-Component-safe.
//
// Slight bordered surface; subtle Y-translate + neon-border highlight when the
// card is interactive (`href` set). Renders as <Link> wrapping a styled <div>
// when `href` is provided; otherwise the chosen `as` element ("div" |
// "article" | "section"). Token-driven via Tailwind arbitrary-value classes.
//
// Accessibility: when `href` is set, the entire surface is a single <Link>,
// which gives one keyboard tab stop and one screen-reader announcement.
// Inner content with its own interactive elements should NOT use `href` here
// — pass `as="article"` and nest the link manually instead.
// ============================================================================

import Link from "next/link";
import * as React from "react";

type CardElement = "div" | "article" | "section";
type CardPadding = "sm" | "md" | "lg";

type CommonProps = {
  as?: CardElement;
  padding?: CardPadding;
  className?: string;
  children: React.ReactNode;
};

type AsLink = CommonProps & {
  href: string;
  target?: React.HTMLAttributeAnchorTarget;
  rel?: string;
};

type AsContainer = CommonProps & { href?: undefined };

export type CardProps = AsLink | AsContainer;

const BASE =
  "block border border-[var(--color-border)] bg-[var(--color-surface)] " +
  "text-[var(--color-fg)] transition-all duration-200 ease-out no-underline";

const INTERACTIVE =
  "hover:border-[var(--color-accent)] hover:-translate-y-0.5 " +
  "focus-visible:border-[var(--color-accent)] focus-visible:-translate-y-0.5 " +
  "focus-visible:outline-none focus-visible:ring-2 " +
  "focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 " +
  "focus-visible:ring-offset-[var(--color-bg)]";

const PADDING: Record<CardPadding, string> = {
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function Card(props: CardProps) {
  const { as = "div", padding = "md", className, children } = props;

  if (props.href !== undefined) {
    const { href, target, rel } = props;
    const cls = [BASE, INTERACTIVE, PADDING[padding], className]
      .filter(Boolean)
      .join(" ");
    return (
      <Link href={href} target={target} rel={rel} className={cls}>
        {children}
      </Link>
    );
  }

  const cls = [BASE, PADDING[padding], className].filter(Boolean).join(" ");
  // Constrain element to the typed union — JSX needs the literal tag name.
  if (as === "article") return <article className={cls}>{children}</article>;
  if (as === "section") return <section className={cls}>{children}</section>;
  return <div className={cls}>{children}</div>;
}
