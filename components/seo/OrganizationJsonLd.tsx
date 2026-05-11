import { JsonLd } from "./JsonLd";
import { buildOrganization } from "@/lib/seo/json-ld-builders";

/** Renders Organization JSON-LD for the site. Parameterless — pulls from
 *  lib/business.ts. Mount on /about, and once per any page where the broader
 *  brand markup is wanted (the homepage is the typical place). */
export function OrganizationJsonLd() {
  return <JsonLd data={buildOrganization()} />;
}
