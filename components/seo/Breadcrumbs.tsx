import Link from "next/link";
import { JsonLd } from "./JsonLd";
import {
  buildBreadcrumbList,
  type BreadcrumbItem,
} from "@/lib/seo/json-ld-builders";

// Visible breadcrumb + matching BreadcrumbList JSON-LD. NO-OP in Phase 1 —
// none of the 11 pages are deeper than one level. Built now so Phase 2 service
// pages (e.g. /ai-automation/<service>) can drop it in without a fresh design
// round.
//
// Inline styles here are intentional and minimal — final Tailwind classes get
// applied in Step 5 (UI components) when the design tokens are exercised
// against real components.

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.softwarestrategists.com";

export type BreadcrumbProps = {
  /** Crumb list, root → leaf. First entry is typically `{ label: "Home", href: "/" }`. */
  items: { label: string; href: string }[];
};

export function Breadcrumbs({ items }: BreadcrumbProps) {
  // A single-item breadcrumb is just the page's own name — render nothing
  // rather than emit visual noise.
  if (items.length <= 1) return null;

  const jsonLdItems: BreadcrumbItem[] = items.map((it) => ({
    name: it.label,
    url: `${SITE_URL}${it.href}`,
  }));

  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem",
            listStyle: "none",
            padding: 0,
            margin: 0,
          }}
        >
          {items.map((it, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li
                key={it.href}
                style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}
              >
                {isLast ? (
                  <span aria-current="page">{it.label}</span>
                ) : (
                  <>
                    <Link href={it.href}>{it.label}</Link>
                    <span aria-hidden="true">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={buildBreadcrumbList(jsonLdItems)} />
    </>
  );
}
