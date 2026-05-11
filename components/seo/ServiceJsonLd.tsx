import { JsonLd } from "./JsonLd";
import {
  buildService,
  type ServiceJsonLdInput,
} from "@/lib/seo/json-ld-builders";

/** Renders Service JSON-LD for service / plan pages. Caller supplies per-page
 *  values (name, description, URL, optional priceRange / offerPrice). */
export function ServiceJsonLd(props: ServiceJsonLdInput) {
  return <JsonLd data={buildService(props)} />;
}
