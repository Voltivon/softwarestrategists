# SEO Brief: Homepage (`/`)

> **Page identity**
> - Slug: `/`
> - Tier: 1
> - Page type: Homepage
> - Site: SoftwareStrategists — Marketing & AI Automation Agency
> - Service area: Inland Empire, CA (Redlands, San Bernardino, Loma Linda, Yucaipa, Highland)
> - Brief author: SEO Agent (Workflow A)
> - Brief date: 2026-05-12

---

## 0. REVISION NOTE — Plan rename (2026-05-12)

Human CEO renamed the visible display name of `/premium-plan` from
**"Premium Plan"** to **"Flagship Plan"** (slug unchanged per CLAUDE.md §0
slug freeze). Anywhere this brief references "Premium" or "Premium plan"
as a visible-surface name (FAQ Q&A, "Plans teaser" tile, body copy,
internal-link anchor text), implement as **"Flagship" / "Flagship plan"**
in `app/page.tsx`. JSON-LD `@id`s, hrefs, and registry slug entries
remain `/premium-plan`. Visible pricing remains off the homepage (this
was already the case pre-rename).

---

## 1. Target keyword

### Primary keyword
**`marketing agency inland empire`**

| Metric | Value | Source |
|---|---|---|
| Search volume | 10/mo (US) | `dataforseo_labs_google_keyword_overview` |
| Competition (Ads) | 0.14 (LOW) | `dataforseo_labs_google_keyword_overview` |
| Search intent | commercial (0.626 probability), foreign: navigational | `dataforseo_labs_search_intent` |
| Keyword Difficulty | not returned by `bulk_keyword_difficulty` (geo-specific terms typically lack KD scoring) | `dataforseo_labs_bulk_keyword_difficulty` |
| CPC | not returned (low-volume regional term) | `dataforseo_labs_google_keyword_overview` |

**Why this primary** (decision rationale):
- Highest-fit geo-anchored term: matches the GBP service area description, anchors the Map Pack 3-result query (confirmed via live SERP — see §4), routes commercial-intent visitors directly into our funnel.
- Volume looks small (10/mo on Google Ads "indexed" data) but **Google Ads underreports tight regional volume** — the live SERP returns a fully populated 3-result Local Pack + 10 organic competitors, meaning real searcher demand exists.
- Competition LOW (0.14) → realistic ranking potential in 3-6 months with strong on-page SEO + GBP optimization + reviews.
- Foreign navigational intent + commercial primary intent = users vetting agencies, which fits homepage's "introduce + qualify" job.

### Secondary keywords (5, ordered by strategic weight)

| Keyword | Volume/mo | KD | CPC | Intent | Source |
|---|---|---|---|---|---|
| `ai automation agency` | 2,900 | 16 | $14.46 | navigational (foreign: commercial) | `dataforseo_labs_google_keyword_overview` |
| `local seo agency` | 3,600 | 37 | $21.78 | commercial | `dataforseo_labs_google_keyword_overview` |
| `ai marketing agency` | 1,600 | 53 | $19.55 | commercial | `dataforseo_labs_google_keyword_overview` |
| `marketing agency near me` | 33,100 | 41 | $11.71 | commercial | `dataforseo_labs_google_keyword_overview` |
| `small business marketing agency` | 1,600 | 20 | $24.00 | commercial | `dataforseo_labs_google_keyword_overview` |

**Why this mix:**
- `ai automation agency` (KD 16, 2,900/mo, +326% YoY trend) — brand differentiator and strongest non-geo capture. We can't realistically claim #1 nationally (`theaiautomationagency.ai` holds it), but every mention strengthens topical relevance and ranks long-tail variants.
- `local seo agency` — pillar service page focus, but homepage uses the phrase naturally for topical authority.
- `ai marketing agency` (1,600/mo, KD 53) — natural bridge between two pillars; fits hero copy.
- `marketing agency near me` (33,100/mo) — high-volume "near me" intent; Map Pack appearance depends on GBP strength + proximity, not on-page anchoring, but phrase belongs in body copy.
- `small business marketing agency` (KD 20, 1,600/mo) — ideal SMB ICP qualifier; works inline in service-overview section.

---

## 2. Search intent classification

**Primary keyword intent: COMMERCIAL** (probability 0.626) — searcher is vetting marketing agencies in the Inland Empire to hire one. Foreign intent: navigational (some searchers looking for a specific named agency).

**Page job:** Introduce the brand, demonstrate competence across three service pillars (AI Automation, Local SEO, Full-Service Marketing), prove fit for the Inland Empire SMB ICP, route qualified visitors to `/free-audit` (primary CTA) or `/contact` (secondary CTA).

**Implication for layout:**
- Hero must front-load (a) what we do, (b) who we serve, (c) geographic credibility — within the first scroll.
- Pillar service blocks must be scannable; each links to its dedicated pillar page.
- A free-audit-led CTA outperforms generic "Contact us" given high commercial intent + agency vetting behavior we see in the SERP.

Source: `dataforseo_labs_search_intent` for all 5 evaluated primary candidates.

---

## 3. Live SERP snapshot — primary keyword

**Query:** `marketing agency inland empire`
**Location:** Redlands, California, United States
**Device:** mobile
**Pulled:** 2026-05-12
**Source:** `serp_organic_live_advanced`

### Local Pack (top 3 — present)
| Rank | Business | City | Rating / Reviews | Notes |
|---|---|---|---|---|
| 1 | Marketing Unlimited | (unspecified) | 5.0 · 36 reviews | Shows "Closed" — limited hours |
| 2 | Mountain Peak Marketing | Ontario, CA | 4.8 · 50 reviews | Door-to-door sales firm, not digital |
| 3 | Metaphor Marketing & Brand Agency | Redlands (19 E Citrus Ave #201) | 5.0 · 1 review | Newest; very low review count |

**Local Pack opportunity assessment:** Two of three current Local Pack entries are weak — Mountain Peak Marketing is door-to-door (not digital), Metaphor has only 1 review. **Marketing Unlimited** at 36 reviews / 5.0 is the only credible incumbent. With strong on-page SEO + 10-20 verified Google reviews + GBP optimization, displacing one of the bottom-two Pack spots is realistic within 3-6 months.

### Top 10 organic results (rank_absolute 4-15 due to Local Pack offset)
| Rank | URL | Title | Notes |
|---|---|---|---|
| 1 | m.yelp.com/search?find_loc=Riverside,CA | Top 10 Best Marketing Companies in Riverside | Directory (not displaceable) |
| 2 | marketingempiregroup.com/riverside-ca | Riverside Digital Marketing Services | Could not parse; Riverside-anchored |
| 3 | needmoxie.com/about-moxie | About Moxie · Inland Empire Marketing Agency | Upland, WOSB-certified, SMB focus |
| 4 | (PAA block) | "Big 4/5/6 agencies", "3-3-3 rule" | National brand framing |
| 5 | clutch.co/agencies/digital-marketing/riverside | Top Digital Marketing in Riverside | Directory |
| 6 | benworthen.com | Hybrid AI Centric Digital Agency | Riverside County, content-led |
| 7 | uforocks.com/blog/17-top-rated... | 17 Top-Rated Marketing Agencies in Riverside | Listicle |
| 8 | digifylocal.com/digital-marketing-agency-riverside | Digital Marketing Agency Riverside | Tier-2 competitor |
| 9 | parrotslab.com/advertising/inland-empire | Best Advertising Agency in Inland Empire | Ads-heavy positioning |
| 10 | instagram.com/inlandempire.marketing | IE Marketing IG | Social profile |
| 11 | nv.media | nv.media homepage | Broadcast/print-led agency |

### SERP features observed
- **Local Pack:** YES — Map Pack opportunity confirmed.
- **People Also Ask:** YES — 6 questions, all "big-agency" framed (Big 4/5/6, 3-3-3 rule, 70/20/10 rule, 7 pillars of marketing). **Not useful for SMB-local FAQ** — informational researcher queries, not our SMB buyer.
- **People Also Search:** YES — "Marketing agency inland empire reviews", "Digital marketing agency inland empire", "Best marketing agency inland empire."
- **Featured snippet:** NO
- **Knowledge panel:** NO
- **Image pack / video carousel:** NO
- **AI Overview:** Asynchronous on some PAA expansions; no inline AI Overview at top of SERP.

---

## 4. Competitor content analysis

**Top 4 competitor homepages parsed** (`on_page_content_parsing` source). The Marketing Empire Group URL failed to parse (JS-rendered SPA parse error); substituted Mountain Peak Marketing (Local Pack #2).

### Moxie Creative Solutions — `needmoxie.com/about-moxie` (organic rank 3)
- **H1:** "About Moxie Creative Solutions"
- **H2 outline:** The IE's Marketing Agency. Built for Service-Based Businesses → 30-minute diagnostic → Who We're a Good Fit For → Marketing Doesn't Need to be Complicated
- **Value props:** Local-roots framing ("Not based here. From here."), WOSB certification, anti-LA-agency positioning
- **CTAs:** "30-minute diagnostic" (soft entry)
- **FAQ:** none observed
- **Word count:** ~390 words
- **Differentiator they own:** Local authenticity + women-owned + service-business niche

### Parrots Lab — `parrotslab.com/advertising/inland-empire` (organic rank 9)
- **H1:** "Best Advertising Agency in Inland Empire"
- **H2 outline:** Why Choose Us → Process → Advertising That Produces Revenue → IE Advertising Services → Why Choose Us → 4-stage Process → Testimonials → CTA
- **Value props:** "Trusted by 40+ business owners", "10K+ Campaigns Managed", "4.7 Avg Rating"
- **CTAs:** "Book a Free Strategy Call", phone always visible
- **FAQ:** none observed (replaced by Process + comparison-table)
- **Word count:** ~900 words + extensive testimonial repetition
- **Differentiator they own:** Ad-system specialization + heavy social proof + comparison-table positioning

### Ben Worthen — `benworthen.com` (organic rank 5)
- **H1:** "Content Marketing, Websites, SEO, and Cyber Security"
- **H2 outline:** How can we help → Mobile First → Strategic Planning → Specialties (industry list) → Words Matter → Why content → Right business for needs → Established Companies → Expectations → SEO Guarantee
- **Value props:** "4M words of content/year", "500+ companies", industry expertise
- **CTAs:** Phone (951) 290-3885 at top; free consult
- **FAQ:** YES — informal Q&A blocks (no `FAQPage` schema observed)
- **Word count:** ~1,500 words (longest)
- **Differentiator they own:** Volume of content + cybersecurity bundling + price-beat guarantee

### Mountain Peak Marketing — `mountainpeakmarketinginc.com/` (Local Pack #2)
- **H1:** "Direct Sales & Marketing in Ontario, CA"
- **NOTE:** Not a real digital marketing competitor — it's a door-to-door sales/recruiting firm ranking in Map Pack via GBP relevance. Soft target for displacement.
- **Word count:** ~300 words

### Synthesis — content gaps we can own
1. **No competitor leads with AI Automation as a pillar** — our moat. We claim it.
2. **Most competitors anchor on Riverside, not Redlands** — Redlands-anchored homepage with 5-city named coverage differentiates geographically.
3. **None use proper `FAQPage` JSON-LD** — we mark ours.
4. **None offer a clear three-tier package structure** on the homepage (`/free-audit`, `/standard-plan`, `/premium-plan` already exist as Phase 1 routes). Teasing pricing builds trust.
5. **Competitor word counts: 390 / 900 / 1,500** → **median ~900 words. Target: 850-1,000 words for our homepage.**

---

## 5. Local Pack & geo-grid (Local Falcon)

**Local Pack present in SERP?** YES (confirmed §3).

### Geo-grid scan
- **Scan source:** `runLocalFalconScan` → `getLocalFalconReport`
- **Report key:** `6e49924caa796f1` (queued 2026-05-12 16:30 PT; processing asynchronously)
- **Center coordinate:** 34.0556, -117.1825 (downtown Redlands, CA)
- **Grid:** 5×5 at 2-mile spacing (25 grid points covering Redlands core + reaching into Loma Linda and Highland)
- **Platform:** google
- **Keyword:** marketing agency inland empire
- **Place ID:** ChIJy-UtOeia4KcRwUHZWCgRJRQ

**Scan status note:** The scan was still in the processing queue after multiple polls during brief authoring. The report key is documented above; the **post-launch verification dispatch (Workflow B)** must retrieve `getLocalFalconReport({reportKey: "6e49924caa796f1"})` to record baseline AGR / SoLV / found_in metrics, then re-scan post-launch to compute the delta.

**Pre-launch expectation (baseline, awaiting confirmation):**
- SoftwareStrategists has **0 Google reviews** (`rating: 0.000, reviews: 0` per the saved listing).
- Expectation: AGR likely > 50 (effectively unranked across most of the grid) — the expected new-listing baseline.

### Local Pack competitors (top of grid right now)
| Rank | Business | Reviews | Rating | Notes |
|---|---|---|---|---|
| 1 | Marketing Unlimited | 36 | 5.0 | Strongest current incumbent |
| 2 | Mountain Peak Marketing | 50 | 4.8 | Door-to-door sales firm (soft target) |
| 3 | Metaphor Brand Agency | 1 | 5.0 | Newest entrant, displaceable |

**Competitor geo-grid report:** Not pulled in this dispatch because the underlying scan is queued. `getLocalFalconCompetitorReport` will be runnable against the same `6e49924caa796f1` report key once it completes — document in Workflow B.

---

## 6. Recommended page structure

### Slug / route
`app/page.tsx` (Next.js App Router home convention — do NOT rename per CLAUDE.md §10 carry-over)

### `<title>` (≤60 chars, brand-suffixed)
`Marketing & AI Agency · Inland Empire | SoftwareStrategists`
*(57 chars — Human CEO override 2026-05-12: brief's original draft `Marketing & AI Automation Agency · Inland Empire | SoftwareStrategists` was 70 chars, over CLAUDE.md §4 cap. Final title drops "Automation" from the `<title>` element only; OG title and body copy keep "AI Automation" intact.)*

### `<meta name="description">` (140–160 chars)
`SoftwareStrategists is the Inland Empire's marketing and AI automation agency — local SEO, AI workflows, and full-service growth for Redlands SMBs.`
*(155 chars)*

### `<h1>` (single, ≤70 chars, commercial-intent-aligned)
`The Inland Empire's Marketing & AI Automation Agency`
*(53 chars)*

### `<h2>` outline — 7 sections
1. **Hero (above-fold value prop + primary CTA)** — h2 part of hero subhead; primary CTA → `/free-audit`, secondary → `/contact`. List 5 cities in the hero subhead.
2. **What we do — Three service pillars** — h2: "Three ways we grow Inland Empire businesses." Each pillar gets a card with 2-3 sentence summary + "Learn more" link. Cards link to `/ai-automation`, `/local-seo`, `/full-service-marketing`.
3. **Why work with SoftwareStrategists** — h2: "Built for service-area businesses in the Inland Empire." Differentiation block (local + AI moat + transparent pricing). 3-4 sub-points.
4. **Plans & pricing teaser** — h2: "Plans that fit how you grow." Two tiles linking to `/standard-plan` and `/premium-plan`. NO fabricated prices — copy says "Transparent pricing — see plan details."
5. **Social proof** — h2: "What clients say." **PLACEHOLDER REQUIRED — real testimonials needed before publish (CLAUDE.md §4 honesty + FTC compliance).** Until then, Frontend should ship a structurally-correct empty state OR omit the section entirely. Do NOT use stock/fabricated testimonials.
6. **FAQ** — h2: "Frequently asked questions." 5 Q&A targeted at SMB-local concerns (see §6.5 below). Wrap in `FAQPage` JSON-LD.
7. **Final CTA + secondary contact** — h2: "Ready to grow in the Inland Empire?" Primary button → `/free-audit`, secondary text link → `/contact` and phone (909-601-1475) tappable on mobile.

### Word count target
**850–1,000 words** (median of parsed competitors: 390 / 900 / 1,500 ≈ 900; target upper band for AI-automation differentiation copy).

### FAQ section — 5 Q&A pairs

**Note on PAA usage:** PAA for this query is dominated by big-agency framing ("Big 4/5/6 agencies", "3-3-3 rule", "70/20/10 rule", "7 pillars of marketing"). Informational researcher queries, not commercial-intent SMB queries. **We deliberately do NOT mirror PAA here** — wrong intent for our ICP.

Instead, FAQ targets bottom-funnel SMB-local concerns + long-tail variants:

1. **Q:** *Do you only work with businesses in Redlands, or anywhere in the Inland Empire?*
   **A draft:** We serve businesses across the Inland Empire — Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland — plus surrounding cities. Most clients are within a 30-minute drive of Redlands, but we work remotely with companies anywhere in California.

2. **Q:** *What's the difference between your AI Automation service and "regular" digital marketing?*
   **A draft:** Traditional digital marketing focuses on ads, SEO, and content. AI Automation goes further — we build workflows that handle lead intake, follow-up, scheduling, and customer support automatically. For most service businesses, that means more leads handled in less time, without hiring more staff. Many clients use both.

3. **Q:** *How long until I see results from local SEO?*
   **A draft:** Map Pack rankings (the top 3 local results on Google) typically move within 60-90 days of starting work, assuming your Google Business Profile is verified and we have access to make changes. Organic ranking gains take 3-6 months. Paid ads and AI automation produce results in days, not months.

4. **Q:** *Do I have to sign a long-term contract?*
   **A draft:** No. Our Standard and Premium plans are month-to-month. We earn the next month by delivering the current one. (See `/standard-plan` and `/premium-plan` for details.)

5. **Q:** *How is SoftwareStrategists different from larger LA-based agencies?*
   **A draft:** We're based in the Inland Empire and we only serve businesses here. Our team understands the local market — cities, trade shows, seasonal patterns, competitive landscape — in a way a Los Angeles or Orange County agency can't replicate from 60 miles away. Plus, you talk to the people doing the work, not an account manager three layers removed from execution.

---

## 7. Structured data (JSON-LD)

**Required types on this page (in addition to globally-mounted `Organization` from `app/layout.tsx`):**

### `LocalBusiness`
**Why:** Homepage is canonical entry point for brand + local intent. `LocalBusiness` is required by CLAUDE.md §4 on the contact page, but should ALSO appear on the homepage because it's the highest-authority page. The `Organization` JSON-LD from global layout will be sibling, not duplicate — Google handles both gracefully as long as `@id` URLs differ.

**Required fields:**
- `@type`: `LocalBusiness` (or `ProfessionalService` — Frontend decides which serializes cleanest with `lib/business.ts` registry)
- `@id`: `https://www.softwarestrategists.com/#localbusiness`
- `name`: `SoftwareStrategists`
- `image`: OG image URL
- `url`: `https://www.softwarestrategists.com/`
- `telephone`: `+1-909-601-1475`
- `email`: `contact@softwarestrategists.com`
- `priceRange`: omit or `$$` — do NOT fabricate
- `address` → `addressLocality: "Redlands"`, `addressRegion: "CA"`, `postalCode` omitted (SAB), `addressCountry: "US"`
- `areaServed`: array of 5 cities — Redlands, San Bernardino, Loma Linda, Yucaipa, Highland
- `geo` → `latitude: 34.0556, longitude: -117.1825`
- `openingHoursSpecification`: OMIT (per AI CEO call in Step 3 — Human CEO confirmed)
- `sameAs`: GBP profile URL from CLAUDE.md §0
- `aggregateRating`: **OMIT** until real Google reviews exist (0 currently — fabricating violates §4 honesty)

### `FAQPage`
- `@type`: `FAQPage`
- `mainEntity`: 5 `Question` items, each with `acceptedAnswer` → `Answer.text` matching visible FAQ copy verbatim

### `BreadcrumbList`
**NOT required for the homepage** — single-level page.

### Explicitly NOT on this page
- **`Service`** JSON-LD — each pillar page (`/ai-automation`, `/local-seo`, `/full-service-marketing`) gets its own. Phase-leak rule.

---

## 8. Internal links — required on this page

All targets are Phase 1 shipped or planned-Phase-1 routes. **No Tier-3+ links** per CLAUDE.md §0 phase-leak rule.

### Hero / above-fold
- `Get a free audit` → `/free-audit` (primary CTA button)
- `Talk to us` or `Contact us` → `/contact` (secondary CTA)

### Service pillar cards (section 2)
- `Learn more about AI Automation` → `/ai-automation`
- `Learn more about Local SEO` → `/local-seo`
- `Learn more about Full-Service Marketing` → `/full-service-marketing`

### Plans tease (section 4)
- `See Standard plan details` → `/standard-plan`
- `See Premium plan details` → `/premium-plan`

### Final CTA (section 7)
- `Start with a free audit` → `/free-audit`
- `Contact us` → `/contact`
- Tel link: `+1-909-601-1475` → `tel:+19096011475`

### Body-of-text mentions
- One link to `/about` ("Learn about how we work")
- 5-city footer-style mention: render cities as plain text (do NOT link — those city pages don't exist until Phase 3)

---

## 9. Open Graph / Twitter

**og:title** (≤60 chars): `Marketing & AI Automation Agency · Inland Empire`
**og:description** (≤200 chars): `Local SEO, AI workflows, and full-service marketing for service-area businesses in Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland. Get a free audit.`
**og:image**: 1200×630 PNG/JPG. **Needs new image** — Frontend should commission or build an OG image card: black background, neon green `#39FF14` accent corner brackets, headline "Marketing & AI Automation Agency", subhead "Inland Empire, California", brand wordmark bottom-left.
**og:url**: `https://www.softwarestrategists.com/` (read from `NEXT_PUBLIC_SITE_URL`)
**og:type**: `website`

**twitter:card**: `summary_large_image`
**twitter:title**: same as og:title
**twitter:description**: same as og:description (within 200-char budget)
**twitter:image**: same asset as og:image

---

## 10. Notes for Frontend agent

- **No fabricated testimonials.** §6 section 5 ships as empty state OR is omitted on first deploy. Real testimonials with attributable client names + permission required before populating. **Mark as publish-blocker in PR description if section is included.**
- **No fabricated metrics anywhere.** Competitor patterns include "10K+ campaigns managed" / "Trusted by 40+ business owners" — claims we have not earned. Homepage leads on competence + local positioning + AI differentiation, not unverifiable metrics.
- **Phone number `+1-909-601-1475` must be tappable** (`tel:` link) and appear at least twice (hero / final CTA).
- **5-city service area** must be visible in body content at least once (in addition to footer / JSON-LD `areaServed`).
- **GA4 tag (`G-5V1G92HRCM`) is already in `app/layout.tsx`** — do NOT re-inject (CLAUDE.md §4).
- **Heading hierarchy must be unbroken** — h1 → h2s → optional h3 inside cards.
- **Every `<img>` needs descriptive `alt`** (icon-only cards = `alt=""`).
- **Use `next/image` with explicit width/height** to prevent CLS.
- **Mobile-first:** test at 375px viewport — clamp() floors ≤ ~40px per CLAUDE.md §10.
- **Privacy / Terms links** already wired from registry-driven Footer (Phase 1 Step 4) — confirm present.

---

## 11. Cited MCP calls (audit trail)

All metrics traceable to calls made on 2026-05-12:

### DataForSEO calls
1. `dataforseo_labs_google_keyword_overview` — 5 primary candidates; returned data for `marketing agency inland empire` only.
2. `dataforseo_labs_google_keyword_overview` — 5 secondary candidates (`marketing agency near me`, `small business marketing agency`, `ai marketing agency`, `local seo agency`, `ai automation agency`); full data returned.
3. `dataforseo_labs_google_keyword_overview` — 3 brand-term candidates (`softwarestrategists`, `software strategists redlands`, `software strategists inland empire`); empty (no recorded brand volume yet).
4. `dataforseo_labs_search_intent` — 5 primary candidates; commercial probability returned.
5. `dataforseo_labs_bulk_keyword_difficulty` — 7 keywords; KD returned only for high-volume terms.
6. `kw_data_google_ads_search_volume` — 9 keywords; confirmed Google Ads volumes (notably `ai automation services` 590/mo).
7. `dataforseo_labs_google_keyword_ideas` — seeds `["marketing agency inland empire", "ai automation agency"]`; surfaced broad AI cluster.
8. `dataforseo_labs_google_keyword_suggestions` — seed `marketing agency`; 25 close variants.
9. `dataforseo_labs_google_related_keywords` — seed `marketing agency inland empire`, depth 1; confirmed cluster boundaries.
10. `serp_organic_live_advanced` — keyword `marketing agency inland empire`, location `Redlands,California,United States`, device mobile, depth 10, PAA depth 1. Source of all §3 Local Pack + organic + PAA + People Also Search data.
11. `dataforseo_labs_google_serp_competitors` — 3 keywords; confirmed national AI-automation SERP holders.
12. `on_page_content_parsing` — `marketingempiregroup.com/riverside-ca` — **FAILED** (parser error).
13. `on_page_content_parsing` — `needmoxie.com/about-moxie` — used in §4.
14. `on_page_content_parsing` — `parrotslab.com/advertising/inland-empire` — used in §4.
15. `on_page_content_parsing` — `mountainpeakmarketinginc.com/` — used in §4.
16. `on_page_content_parsing` — `benworthen.com/` — used in §4.

### Local Falcon calls
17. `searchForLocalFalconBusinessLocation` — term `SoftwareStrategists`, proximity `Redlands CA`; 1 match (place_id `ChIJy-UtOeia4KcRwUHZWCgRJRQ`).
18. `saveLocalFalconBusinessLocationToAccount` — placeId saved.
19. `listAllLocalFalconLocations` — verified saved listing in account.
20. `runLocalFalconScan` — placeId `ChIJy-UtOeia4KcRwUHZWCgRJRQ`, keyword `marketing agency inland empire`, lat/lng `34.0556, -117.1825`, gridSize 5, radius 2 mi, platform google. **Report key `6e49924caa796f1` returned; processing async; Workflow B retrieves.**
21. `getLocalFalconReport` — polled `6e49924caa796f1` multiple times; status processing; deferred to Workflow B.

---

## 12. Publish-blockers / things that must be true before merge

Per CLAUDE.md §4:
- [ ] Unique `<title>` ≤60 chars matches §6 spec
- [ ] `<meta name="description">` 140–160 chars matches §6 spec
- [ ] `<link rel="canonical" href="${NEXT_PUBLIC_SITE_URL}/">` present
- [ ] `<meta name="robots" content="index,follow">`
- [ ] Open Graph + Twitter tags per §9
- [ ] `LocalBusiness` JSON-LD per §7 (do NOT include `aggregateRating` until real reviews exist)
- [ ] `FAQPage` JSON-LD with §6 FAQ Q&A pairs (or final shipped copy)
- [ ] Single `<h1>` matching §6 spec
- [ ] All internal links per §8 resolve to existing Phase 1 routes
- [ ] GA4 tag `G-5V1G92HRCM` loads exactly once (verified via Workflow B grep)
- [ ] Mobile Lighthouse SEO ≥ 95, Performance ≥ 90 (via `on_page_lighthouse` in Workflow B)
- [ ] Testimonials section is **either omitted OR shows real attributable testimonials** — no stock content per honesty rule

---

*End of brief — handed to AI CEO / Senior Engineer for Frontend dispatch.*
