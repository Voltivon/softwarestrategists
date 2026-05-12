import { JsonLd } from "./JsonLd";
import { buildLocalBusiness } from "@/lib/seo/json-ld-builders";

export type LocalBusinessJsonLdProps = {
  /**
   * Optional GeoCoordinates anchor. Homepage (`/`) passes the downtown
   * Redlands centroid (34.0556, -117.1825) per brief §7. /contact omits this
   * — the textual address is sufficient there.
   */
  geo?: { latitude: number; longitude: number };
};

/** Renders LocalBusiness JSON-LD. Parameterless on /contact; with `geo` on /. */
export function LocalBusinessJsonLd({ geo }: LocalBusinessJsonLdProps = {}) {
  return <JsonLd data={buildLocalBusiness(geo ? { geo } : {})} />;
}
