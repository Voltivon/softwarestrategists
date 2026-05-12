import { describe, it, expect } from "vitest";
import {
  buildBreadcrumbList,
  buildOrganization,
  buildLocalBusiness,
  buildFaqPage,
  buildService,
} from "./json-ld-builders";
import { BUSINESS } from "@/lib/business";

// TDD lockfile for the JSON-LD builder schema shapes. Schema.org structures
// are externally observable contracts — once Google has crawled and indexed
// the markup, breaking the shape silently is hostile. Tests pin the field
// names + positions.

describe("buildBreadcrumbList", () => {
  it("produces a valid schema.org BreadcrumbList with 1-based positions", () => {
    const out = buildBreadcrumbList([
      { name: "Home", url: "https://example.com/" },
      { name: "AI Automation", url: "https://example.com/ai-automation" },
      {
        name: "Workflow Audit",
        url: "https://example.com/ai-automation/workflow-audit",
      },
    ]);

    expect(out["@context"]).toBe("https://schema.org");
    expect(out["@type"]).toBe("BreadcrumbList");
    expect(out.itemListElement).toHaveLength(3);

    expect(out.itemListElement[0]).toEqual({
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://example.com/",
    });
    expect(out.itemListElement[1].position).toBe(2);
    expect(out.itemListElement[2].position).toBe(3);
    expect(out.itemListElement[2].item).toBe(
      "https://example.com/ai-automation/workflow-audit",
    );
  });

  it("handles a single-item list (edge case — caller decides whether to render)", () => {
    const out = buildBreadcrumbList([
      { name: "Home", url: "https://example.com/" },
    ]);
    expect(out.itemListElement).toHaveLength(1);
    expect(out.itemListElement[0].position).toBe(1);
  });

  it("handles an empty list without throwing", () => {
    const out = buildBreadcrumbList([]);
    expect(out["@type"]).toBe("BreadcrumbList");
    expect(out.itemListElement).toEqual([]);
  });
});

describe("buildOrganization", () => {
  it("emits NAP fields sourced from lib/business.ts (single source of truth)", () => {
    const out = buildOrganization();
    expect(out["@context"]).toBe("https://schema.org");
    expect(out["@type"]).toBe("Organization");
    expect(out.name).toBe(BUSINESS.name);
    expect(out.contactPoint.telephone).toBe(BUSINESS.telephone);
    expect(out.contactPoint.email).toBe(BUSINESS.email);
    // 5 service-area cities, in CLAUDE.md §0 order
    expect(out.contactPoint.areaServed).toEqual(BUSINESS.serviceArea);
    // GBP URL is the locked sameAs entry
    expect(out.sameAs).toContain(BUSINESS.gbpUrl);
  });
});

describe("buildLocalBusiness", () => {
  it("omits openingHours (AI CEO call #1 — no confirmed hours)", () => {
    const out = buildLocalBusiness();
    expect(out).not.toHaveProperty("openingHours");
  });

  it("declares both LocalBusiness and ProfessionalService types", () => {
    const out = buildLocalBusiness();
    expect(out["@type"]).toEqual(["LocalBusiness", "ProfessionalService"]);
  });

  it("includes a City entry per service-area city", () => {
    const out = buildLocalBusiness();
    expect(out.areaServed).toHaveLength(BUSINESS.serviceArea.length);
    expect(out.areaServed[0]).toEqual({ "@type": "City", name: "Redlands" });
  });

  it("address is service-area only — no streetAddress field", () => {
    const out = buildLocalBusiness();
    expect(out.address).not.toHaveProperty("streetAddress");
    expect(out.address.addressLocality).toBe("Redlands");
    expect(out.address.addressRegion).toBe("CA");
  });

  it("omits geo by default (parameterless call — /contact usage)", () => {
    const out = buildLocalBusiness();
    expect(out).not.toHaveProperty("geo");
  });

  it("emits GeoCoordinates when geo is supplied (/ homepage usage)", () => {
    // Downtown Redlands centroid from brief §7.
    const out = buildLocalBusiness({
      geo: { latitude: 34.0556, longitude: -117.1825 },
    });
    expect(out.geo).toEqual({
      "@type": "GeoCoordinates",
      latitude: 34.0556,
      longitude: -117.1825,
    });
  });

  it("does not emit aggregateRating (0 verified reviews — honesty rule)", () => {
    const out = buildLocalBusiness({
      geo: { latitude: 34.0556, longitude: -117.1825 },
    });
    expect(out).not.toHaveProperty("aggregateRating");
  });

  // Shared @id strategy — contact brief §10. Both / and /contact must emit
  // the same `@id` so Google treats them as one entity. The `url` field
  // differs per page; the `@id` does not. Tests pin both behaviors.
  it("emits a stable shared @id regardless of caller (homepage + contact same entity)", () => {
    const homepageEmission = buildLocalBusiness({
      geo: { latitude: 34.0556, longitude: -117.1825 },
    });
    const contactEmission = buildLocalBusiness({
      geo: { latitude: 34.0556, longitude: -117.1825 },
      pageUrl: "/contact",
    });

    expect(homepageEmission["@id"]).toBeDefined();
    expect(homepageEmission["@id"]).toMatch(/\/#localbusiness$/);
    // Stable across every call site — the whole point of the shared @id.
    expect(contactEmission["@id"]).toBe(homepageEmission["@id"]);
  });

  it("defaults `url` to site root when no pageUrl is supplied (homepage call site preserved)", () => {
    const out = buildLocalBusiness();
    // Backward compat — the existing homepage call site does NOT pass
    // pageUrl, so its `url` field must remain the site root.
    expect(out.url).not.toMatch(/\/contact$/);
    // And it must not be the bare `@id` either.
    expect(out.url).not.toMatch(/#localbusiness$/);
  });

  it("overrides `url` per page when pageUrl is supplied (e.g. /contact)", () => {
    const out = buildLocalBusiness({ pageUrl: "/contact" });
    expect(out.url).toMatch(/\/contact$/);
    // @id is still the shared hash-anchor — NOT the per-page URL.
    expect(out["@id"]).not.toBe(out.url);
    expect(out["@id"]).toMatch(/#localbusiness$/);
  });

  it("normalizes pageUrl whether or not it has a leading slash", () => {
    const withSlash = buildLocalBusiness({ pageUrl: "/contact" });
    const withoutSlash = buildLocalBusiness({ pageUrl: "contact" });
    expect(withoutSlash.url).toBe(withSlash.url);
  });
});

describe("buildFaqPage", () => {
  it("maps Q/A pairs into schema.org FAQPage shape", () => {
    const out = buildFaqPage([
      { question: "Do you serve Yucaipa?", answer: "Yes — full Inland Empire." },
    ]);
    expect(out["@type"]).toBe("FAQPage");
    expect(out.mainEntity).toHaveLength(1);
    expect(out.mainEntity[0]["@type"]).toBe("Question");
    expect(out.mainEntity[0].name).toBe("Do you serve Yucaipa?");
    expect(out.mainEntity[0].acceptedAnswer.text).toBe(
      "Yes — full Inland Empire.",
    );
  });
});

describe("buildService", () => {
  it("includes optional Offer block when offerPrice is provided", () => {
    const out = buildService({
      name: "Standard Plan",
      description: "Monthly retainer.",
      url: "https://example.com/standard-plan",
      offerPrice: { value: 1500, currency: "USD" },
    });
    expect(out["@type"]).toBe("Service");
    expect(out.offers).toMatchObject({
      "@type": "Offer",
      price: 1500,
      priceCurrency: "USD",
    });
  });

  // Plan-page lockfile: $1,500/mo + $3,000/mo Standard/Premium emissions MUST
  // carry a nested UnitPriceSpecification with `unitText: "MONTHLY"` so the
  // Service emits a monthly retainer (not a one-shot purchase). Two pages
  // depend on this exact shape — pinning it here prevents a future builder
  // refactor from silently dropping the recurring-price signal.
  it("emits nested UnitPriceSpecification with unitText: MONTHLY for plan pages", () => {
    const standard = buildService({
      name: "Standard Plan",
      description: "Monthly retainer.",
      url: "https://example.com/standard-plan",
      offerPrice: { value: 1500, currency: "USD" },
    });
    expect(standard.offers).toMatchObject({
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: 1500,
        priceCurrency: "USD",
        unitText: "MONTHLY",
      },
    });

    const premium = buildService({
      name: "Premium Plan",
      description: "Monthly retainer.",
      url: "https://example.com/premium-plan",
      offerPrice: { value: 3000, currency: "USD" },
    });
    expect(premium.offers).toMatchObject({
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: 3000,
        priceCurrency: "USD",
        unitText: "MONTHLY",
      },
    });
  });

  it("omits Offer block when offerPrice is absent", () => {
    const out = buildService({
      name: "Free Audit",
      description: "Complimentary review.",
      url: "https://example.com/free-audit",
    });
    expect(out).not.toHaveProperty("offers");
  });

  // /free-audit additive surface — Step 7 (Phase 1) extends the builder so
  // the Free Audit page can:
  //   1. stamp a stable `@id` on the Service node,
  //   2. reference the shared LocalBusiness `@id` instead of inlining
  //      Organization as provider,
  //   3. emit a one-shot Offer with `price: "0"` + availability + url,
  //   4. override `serviceType` so it differs from `name`.
  // Backward compat with /standard-plan + /premium-plan is verified above.

  it("stamps Service @id when id is supplied (/free-audit usage)", () => {
    const out = buildService({
      name: "Free Local SEO Audit",
      description: "Free local SEO audit.",
      url: "https://example.com/free-audit",
      id: "https://example.com/free-audit#service",
    });
    expect(out["@id"]).toBe("https://example.com/free-audit#service");
  });

  it("omits @id when id is absent (plan-page backward compat)", () => {
    const out = buildService({
      name: "Standard Plan",
      description: "Monthly retainer.",
      url: "https://example.com/standard-plan",
    });
    expect(out).not.toHaveProperty("@id");
  });

  it("uses providerRef to reference shared LocalBusiness @id", () => {
    const out = buildService({
      name: "Free Local SEO Audit",
      description: "Free local SEO audit.",
      url: "https://example.com/free-audit",
      providerRef: "https://example.com/#localbusiness",
    });
    expect(out.provider).toEqual({
      "@id": "https://example.com/#localbusiness",
    });
  });

  it("falls back to inline Organization provider when providerRef is absent", () => {
    const out = buildService({
      name: "Standard Plan",
      description: "Monthly retainer.",
      url: "https://example.com/standard-plan",
    });
    expect(out.provider).toMatchObject({
      "@type": "Organization",
      name: BUSINESS.name,
    });
  });

  it("overrides serviceType when supplied (free audit page-name divergence)", () => {
    const out = buildService({
      name: "Free Local SEO Audit",
      description: "Free local SEO audit.",
      url: "https://example.com/free-audit",
      serviceType: "Local SEO Audit",
    });
    expect(out.serviceType).toBe("Local SEO Audit");
    expect(out.name).toBe("Free Local SEO Audit");
  });

  it("defaults serviceType to name (plan-page backward compat)", () => {
    const out = buildService({
      name: "Standard Plan",
      description: "Monthly retainer.",
      url: "https://example.com/standard-plan",
    });
    expect(out.serviceType).toBe("Standard Plan");
  });

  it("emits one-shot Offer shape when `offer` is supplied (free audit price: \"0\")", () => {
    const out = buildService({
      name: "Free Local SEO Audit",
      description: "Free local SEO audit.",
      url: "https://example.com/free-audit",
      offer: {
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: "https://example.com/free-audit",
      },
    });
    expect(out.offers).toEqual({
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: "https://example.com/free-audit",
    });
    // Crucially, the free-shape Offer does NOT carry a UnitPriceSpecification
    // (free audits aren't monthly retainers).
    expect(out.offers).not.toHaveProperty("priceSpecification");
  });

  it("`offer` takes precedence over `offerPrice` when both are supplied", () => {
    const out = buildService({
      name: "Free Local SEO Audit",
      description: "Free local SEO audit.",
      url: "https://example.com/free-audit",
      offerPrice: { value: 1500, currency: "USD" },
      offer: {
        price: "0",
        priceCurrency: "USD",
      },
    });
    expect(out.offers).toMatchObject({ price: "0" });
  });
});
