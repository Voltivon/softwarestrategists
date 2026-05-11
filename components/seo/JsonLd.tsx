// Generic JSON-LD renderer. Server Component — the <script> tag is built at
// render time and inlined into the static HTML output, so search-engine crawlers
// see structured data on first request (no JS execution required).
//
// XSS posture: `dangerouslySetInnerHTML` with `JSON.stringify` is safe IFF
// `data` is built from the typed builders in lib/seo/json-ld-builders.ts and
// never includes raw user input. All callers in this codebase satisfy that
// constraint (the only "inputs" are build-time constants from
// lib/business.ts plus typed builder args supplied by other Server Components).
//
// If a future builder accepts user-controlled strings (e.g. FAQ items sourced
// from a CMS), swap JSON.stringify for a helper that escapes:
//   - `</script>` and `<!--` sequences
//   - U+2028 LINE SEPARATOR / U+2029 PARAGRAPH SEPARATOR
// See: https://owasp.org/www-community/attacks/xss/

type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
