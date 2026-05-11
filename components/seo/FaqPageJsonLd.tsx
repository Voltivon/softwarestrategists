import { JsonLd } from "./JsonLd";
import { buildFaqPage, type FaqItem } from "@/lib/seo/json-ld-builders";

/** Renders FAQPage JSON-LD. Mount on any page that has a visible Q/A section
 *  — the JSON-LD `items` should match the visible questions verbatim per
 *  Google's structured-data guidelines. */
export function FaqPageJsonLd({ items }: { items: FaqItem[] }) {
  return <JsonLd data={buildFaqPage(items)} />;
}
