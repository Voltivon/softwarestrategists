// ============================================================================
// StatBlock — atom. Display a single big number with optional unit and a
// descriptor label below. Server-Component-safe.
//
// Example: <StatBlock value="$1,500" unit="/mo" label="Standard Plan" />
//          <StatBlock value="5" label="Cities served" />
//
// Token-driven via Tailwind arbitrary-value classes. The big value uses the
// h2 type ramp so it scales fluidly without a fresh clamp() declaration.
// ============================================================================

import * as React from "react";

type Alignment = "left" | "center";

export type StatBlockProps = {
  /** The big number / figure — e.g. "$1,500" or "5". Displayed prominently. */
  value: string;
  /** Optional small unit appended in the muted color — e.g. "/mo" or "cities". */
  unit?: string;
  /** Descriptor below the value — e.g. "Standard Plan" or "Service area". */
  label: string;
  align?: Alignment;
  className?: string;
};

export function StatBlock({
  value,
  unit,
  label,
  align = "left",
  className,
}: StatBlockProps) {
  const wrapAlign = align === "center" ? "text-center" : "text-left";
  return (
    <div className={[wrapAlign, className].filter(Boolean).join(" ")}>
      <div className="flex items-baseline gap-1 flex-wrap">
        <span className="text-[length:var(--text-h2)] font-bold leading-none text-[var(--color-fg)]">
          {value}
        </span>
        {unit ? (
          <span className="text-base font-semibold text-[var(--color-muted)]">
            {unit}
          </span>
        ) : null}
      </div>
      <div className="mt-2 text-xs font-semibold uppercase tracking-widest text-[var(--color-muted)]">
        {label}
      </div>
    </div>
  );
}
