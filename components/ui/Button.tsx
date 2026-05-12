// ============================================================================
// Button — atom. Server-Component-safe.
//
// Three variants × three sizes. Renders <Link> if `href` is set, <button>
// otherwise. Token-driven via Tailwind v4 arbitrary-value classes referencing
// the @theme variables (CLAUDE.md §0 — never hard-code #39FF14 / #000000).
//
// Variants (legacy CTA vocabulary from Step 4 Header recon):
//   - primary   = neon-green chip with arrow glyph, inverted on hover
//   - secondary = outlined neon-green border + transparent fill
//   - ghost     = no border, text-only, neon underline on hover
//
// Focus posture inherits globals.css :focus-visible (2px neon outline). We
// still set `focus-visible:ring-*` for finer control on the chip variants.
//
// Accessibility: the arrow glyph is `aria-hidden` so screen readers don't read
// "right arrow" after every button label. Keyboard activation is native to
// both <button> and <Link>.
// ============================================================================

import Link from "next/link";
import * as React from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  /** Append-only — merged after the variant classes so callers can override. */
  className?: string;
  children: React.ReactNode;
  /** Show the trailing arrow glyph on primary/secondary. Defaults to true. */
  showArrow?: boolean;
};

type AsLink = CommonProps & {
  href: string;
  /** Standard <a> target. External links should pass `rel="noopener noreferrer"`. */
  target?: React.HTMLAttributeAnchorTarget;
  rel?: string;
  // Disallow button-only props when rendering as a link.
  type?: never;
  disabled?: never;
  onClick?: never;
};

type AsButton = CommonProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  "aria-label"?: string;
};

export type ButtonProps = AsLink | AsButton;

// Base classes that apply to every variant.
const BASE =
  "inline-flex items-center justify-center gap-2 font-semibold tracking-wide " +
  "uppercase whitespace-nowrap transition-colors duration-150 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 " +
  "focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-[var(--color-bg)] " +
  "disabled:opacity-50 disabled:cursor-not-allowed select-none no-underline";

const VARIANT: Record<Variant, string> = {
  // Solid neon chip; inverts to white-on-black on hover/focus.
  primary:
    "bg-[var(--color-accent)] text-[var(--color-bg)] " +
    "hover:bg-[var(--color-fg)] hover:text-[var(--color-bg)] " +
    "focus-visible:bg-[var(--color-fg)] focus-visible:text-[var(--color-bg)]",
  // Outlined; fills neon on hover.
  secondary:
    "border border-[var(--color-accent)] text-[var(--color-accent)] bg-transparent " +
    "hover:bg-[var(--color-accent)] hover:text-[var(--color-bg)] " +
    "focus-visible:bg-[var(--color-accent)] focus-visible:text-[var(--color-bg)]",
  // Text-only; underline neon on hover.
  ghost:
    "bg-transparent text-[var(--color-fg)] " +
    "hover:text-[var(--color-accent)] hover:underline " +
    "focus-visible:text-[var(--color-accent)] focus-visible:underline",
};

const SIZE: Record<Size, string> = {
  sm: "text-[0.6875rem] px-3 py-2",
  md: "text-xs px-4 py-2.5",
  lg: "text-sm px-5 py-3",
};

function classes(variant: Variant, size: Size, className?: string) {
  return [BASE, VARIANT[variant], SIZE[size], className]
    .filter(Boolean)
    .join(" ");
}

/**
 * The arrow glyph used on primary/secondary buttons. Inherits color from
 * parent (`currentColor`). Translates 3px on hover/focus — keyed off a CSS
 * sibling selector so it's animation-only-when-paired-with-button. Using a
 * `group-hover:` Tailwind class on the parent achieves the same; chosen the
 * group approach to avoid an extra class soup.
 */
function ArrowGlyph() {
  return (
    <span
      aria-hidden="true"
      className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5"
    >
      →
    </span>
  );
}

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className,
    children,
    showArrow = true,
  } = props;

  const cls = `${classes(variant, size, className)} group`;
  const arrow = showArrow && variant !== "ghost" ? <ArrowGlyph /> : null;

  if (props.href !== undefined) {
    const { href, target, rel } = props;
    return (
      <Link href={href} className={cls} target={target} rel={rel}>
        <span>{children}</span>
        {arrow}
      </Link>
    );
  }

  const {
    type = "button",
    disabled,
    onClick,
    "aria-label": ariaLabel,
  } = props;
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      className={cls}
    >
      <span>{children}</span>
      {arrow}
    </button>
  );
}
