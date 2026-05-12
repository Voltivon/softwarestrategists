import { JsonLd } from "./JsonLd";
import { buildLocalBusiness } from "@/lib/seo/json-ld-builders";

export type LocalBusinessJsonLdProps = {
  /**
   * Optional GeoCoordinates anchor. Both `/` and `/contact` pass the
   * downtown Redlands centroid (34.0556, -117.1825). Homepage matches brief
   * §7; /contact matches contact brief §7 + §11 (also the `<GBPMap />` center).
   */
  geo?: { latitude: number; longitude: number };
  /**
   * Page-relative path whose absolute URL becomes the `url` field on this
   * emission (e.g. `"/contact"`). When omitted, `url` defaults to the site
   * root — the homepage's existing behavior. The shared `@id`
   * (`${SITE_URL}/#localbusiness`) is unaffected by this prop, so multiple
   * pages emitting LocalBusiness resolve to the SAME entity in Google's
   * knowledge graph (contact brief §10).
   */
  pageUrl?: string;
};

/**
 * Renders LocalBusiness JSON-LD with the shared `@id` strategy from contact
 * brief §10. Pass `pageUrl="/contact"` from /contact; pass nothing from /
 * (homepage defaults to site-root `url`).
 */
export function LocalBusinessJsonLd({
  geo,
  pageUrl,
}: LocalBusinessJsonLdProps = {}) {
  return (
    <JsonLd
      data={buildLocalBusiness({
        ...(geo ? { geo } : {}),
        ...(pageUrl ? { pageUrl } : {}),
      })}
    />
  );
}
