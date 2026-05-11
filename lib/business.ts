// Single source of truth for NAP (Name / Address / Phone), GBP profile, and
// service area. Imported by:
//   - lib/seo/json-ld-builders.ts   (Organization + LocalBusiness JSON-LD)
//   - components/Footer (Phase 1 Step 4)
//   - app/contact/page.tsx, app/page.tsx (Phase 1 Step 7+)
//
// Locked verbatim against CLAUDE.md §0. A typo here breaks GBP-website
// consistency, which is a local-SEO ranking signal. Do not modify any field
// without a corresponding CLAUDE.md §0 update authorized by the Human CEO.
//
// Service-area business — no street address by design.
export const BUSINESS = {
  name: "SoftwareStrategists",
  legalName: "SoftwareStrategists",
  address: {
    addressLocality: "Redlands",
    addressRegion: "CA",
    addressCountry: "US",
  },
  // `telephone` is the tel:-format string for JSON-LD; `telephoneDisplay` is
  // the human-readable form for the UI (Footer, Contact page).
  telephone: "+1-909-601-1475",
  telephoneDisplay: "909-601-1475",
  email: "contact@softwarestrategists.com",
  // Locked GBP search URL from CLAUDE.md §0. The canonical "place page" URL
  // would be tighter; flagged as a follow-up once the Human CEO confirms the
  // canonical Maps link.
  gbpUrl:
    "https://www.google.com/search?q=SoftwareStrategists&stick=H4sIAAAAAAAA_-NgU1I1qEg0TzWwTEy1MLY0Skk1TU6yMqgwNDEyNTQ0sjC1SLE0MUw2XMQqHJyfVlKeWJQaXFKUWJKanllcUgwAxwuwcj8AAAA&hl=en&mat=CeDRXExBT_NQElcBTVDHnmZFyn5MmtYmKIBKYg73a7Jly4YxQyvCatRQ0iXdvqhjcsXpU6Y7-0qc56RMNylkQudNzdcj9wQTxggIRxm_r-3-7uBNwtLHioi4yi_ejAk15OU&authuser=2",
  // 5 cities — CLAUDE.md §0. Footer and homepage must list all five.
  serviceArea: [
    "Redlands",
    "San Bernardino",
    "Loma Linda",
    "Yucaipa",
    "Highland",
  ] as const,
  // Empty for now — `gbpUrl` is the only verified external profile.
  // Social profiles get appended here as they're verified.
  sameAs: [] as const,
} as const;

export type Business = typeof BUSINESS;
