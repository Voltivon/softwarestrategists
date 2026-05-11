import { JsonLd } from "./JsonLd";
import {
  buildBreadcrumbList,
  type BreadcrumbItem,
} from "@/lib/seo/json-ld-builders";

/** Renders BreadcrumbList JSON-LD only. The visible breadcrumb UI lives in
 *  components/seo/Breadcrumbs.tsx (which emits both UI + JSON-LD together
 *  for normal use). This standalone variant exists for pages that want the
 *  schema markup without rendering a visible breadcrumb. */
export function BreadcrumbListJsonLd({ items }: { items: BreadcrumbItem[] }) {
  return <JsonLd data={buildBreadcrumbList(items)} />;
}
