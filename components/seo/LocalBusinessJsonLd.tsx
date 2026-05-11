import { JsonLd } from "./JsonLd";
import { buildLocalBusiness } from "@/lib/seo/json-ld-builders";

/** Renders LocalBusiness JSON-LD for /contact. Parameterless — pulls NAP +
 *  service-area from lib/business.ts. */
export function LocalBusinessJsonLd() {
  return <JsonLd data={buildLocalBusiness()} />;
}
