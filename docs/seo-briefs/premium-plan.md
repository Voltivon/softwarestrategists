# Flagship plan brief (formerly "Premium plan brief" — renamed 2026-05-12)

> **Page identity**
> - Slug: `/premium-plan` (locked per CLAUDE.md §0 slug freeze — visible
>   display name renamed to "Flagship Plan" 2026-05-12; slug unchanged)
> - Visible display name: **Flagship Plan** (was "Premium Plan" before
>   2026-05-12 — see revision note in §0)
> - Tier: 1
> - Page type: Service-plan / pricing-tier detail page
> - Site: SoftwareStrategists — Marketing & AI Automation Agency
> - Plan price: **$3,000/mo** — RETAINED in JSON-LD `Service.offers.price`
>   for SEO indexing, **HIDDEN from all visible page surfaces** per
>   Human-CEO call 2026-05-12 (see revision note below).
> - Service area: Inland Empire, CA (Redlands, San Bernardino, Loma Linda, Yucaipa, Highland)
> - Brief author: SEO Agent (Workflow A — lightweight dispatch)
> - Brief date: 2026-05-12

---

## 0. REVISION NOTE — Display-name rename + pricing visibility (2026-05-12)

This brief was authored before the Human CEO's session-locked decisions
on plan display names and pricing visibility. Where the body below
conflicts with this revision note, **this revision note wins.**

**Locked decisions (Human CEO 2026-05-12, see CLAUDE.md §0):**

1. **Visible display name rename: "Premium" → "Flagship" everywhere.**
   The URL slug `/premium-plan` is unchanged per CLAUDE.md §0 slug
   freeze. Every reference in the body below to "Premium" (as a visible
   plan-name — h1, hero, OG, FAQ Q&A, body copy, comparison-table)
   should be read as **"Flagship"** for implementation. JSON-LD URLs,
   `@id`s, and the route file `app/premium-plan/page.tsx` keep the slug.
2. **Visible pricing: HIDDEN.** No `$3,000/mo` (or any other dollar
   figure) anywhere user-facing — not in h1, title, meta description,
   hero rail, body copy, OG/Twitter, FAQ answers. Superseding values
   for the §6/§9 spec rows (implemented in
   `app/premium-plan/page.tsx`):
   - Title: `Flagship Plan · Custom Website + CRM | SoftwareStrategists`
   - Meta description: `Custom website, smart lead capture, self-booking, CRM integrations, multi-location support, and a priority 24-hour SLA for Inland Empire service businesses.`
   - h1: `Flagship Plan` (no price suffix)
   - OG title: `Flagship Plan · Custom Website + Lead Capture + CRM`
   - OG description: capability-led, no dollar amount
3. **Service JSON-LD changes:**
   - `name` → `"Flagship Plan"` (visible-name + JSON-LD-name parity is
     required by Google's structured-data guidelines).
   - `offers.price` → **RETAINED at `3000`.** Search engines continue
     to index the price; site visitors do not see it.
   - `description` → rewritten to drop dollar amount; opens with
     "A flagship-tier monthly platform…" (legacy text said
     "A premium-tier…").
   - `url` / `@id` → unchanged (`/premium-plan` slug freeze).
4. **Pricing CTA path: audit-led.** Plan page primary CTA → `/free-audit`
   ("Get a free audit — we'll propose the right plan"). Secondary CTA →
   `/contact`. The hero right rail is an audit-led prompt, not a price
   card.
5. **FAQ Q&A renames:**
   - "What makes Premium different from Standard?" → **"What makes
     Flagship different from Standard?"**
   - "Who is the Premium plan for?" → **"Who is the Flagship plan for?"**
   - "Can I upgrade from Standard to Premium later?" → **"Can I upgrade
     from Standard to Flagship later?"**
   - "Is there a contract?" — body answer drops "Premium" in favor of
     "Flagship".
6. **Carry-over callout copy** — "Everything in the Standard plan, plus:"
   stays, but the supporting prose drops "$1,500/mo" and any "Premium
   layers…" phrase reads "Flagship layers…".

---

## 1. Target keyword

### Primary keyword
**`marketing agency packages`** *(shared anchor with Standard — see §1 below for differentiation rationale)*

| Metric | Value | Source |
|---|---|---|
| Search volume | 40/mo (US) | `dataforseo_labs_google_keyword_overview` |
| Competition (Ads) | 0.15 (LOW) | `dataforseo_labs_google_keyword_overview` |
| Search intent | commercial (0.941) | `dataforseo_labs_search_intent` |

**Why the same anchor as Standard:**
- Both plan pages target post-decision visitors. The SERP for `marketing agency packages` rewards a *category-level* presence (Citypeak / Chatter Buzz / Odd Dog all show tiers, not single-tier pages).
- Title/h1/copy differentiation via "Premium plan" + price ($3,000/mo) prevents duplicate-content cannibalization. JSON-LD `@id`s are distinct.
- The actual ranking driver between Standard and Premium will be **internal-link weighting from the homepage** ("See Premium plan details") and **navigational queries** (e.g., "softwarestrategists premium" once GSC indexes the brand).

### Secondary keywords (3, all body-copy only)

| Keyword | Volume/mo | Intent | Source |
|---|---|---|---|
| `premium marketing package` | n/r | commercial (0.608) / transactional (0.384) | `dataforseo_labs_search_intent` |
| `monthly marketing retainer` | n/r | transactional (0.969) | `dataforseo_labs_search_intent` |
| `marketing agency monthly pricing` | n/r | commercial (0.923) | `dataforseo_labs_search_intent` |

**Why this mix:**
- `premium marketing package` directly maps to the page; mixed commercial/transactional signal makes it a perfect body-copy anchor (h1 already names it).
- `monthly marketing retainer` and `marketing agency monthly pricing` mirror Standard — natural mentions, no anchor.

---

## 2. Search intent classification

**Intent: COMMERCIAL.** Same as Standard. The Premium-page visitor is **self-qualified higher-budget** — they've already evaluated Standard and want more capacity, faster turnaround, or more services. Page job: prove the upgrade is justified.

---

## 3. Live SERP snapshot

**Shared with Standard brief.** Same SERP applies to both plan pages because the keyword is identical (`marketing agency packages`). See Standard §3 for the full snapshot — no new SERP call made for Premium.

**Strategic delta:** the Premium-page visitor is at the upper end of the SERP's price spectrum. Chatter Buzz's $5k Basic / $10k Pro / $20k Growth / $40k Enterprise is the competitive range Premium plays in (we sit between Basic and Pro). The homepage Maize Agency reference ($3,950/mo "Reach" tier) is the closest direct comparable to our $3,000/mo Premium.

---

## 4. Competitor "premium tier" content analysis

**Shared with Standard brief.** Citypeak's "Gold" tier and Odd Dog's "Build Your Own" / Digital Advertising package are the closest analogs. Pattern observations:

### Citypeak "Gold" tier (premium-equivalent)
- Pattern: "ALL IN SILVER" + escalated volume (e.g., "3 weekly posts" vs. Silver's 2 vs. Bronze's 1) + advanced capability (A/B testing, end-to-end tracking, expert strategy)
- Implementation:
  - Bronze SEO: 1 content page/mo, 2 backlinks, 2 keyword rounds
  - Silver SEO: ALL IN BRONZE + 2 content pages/mo, 4 backlinks, advanced citations, bi-weekly meetings
  - Gold SEO: ALL IN SILVER + 3 content pages/mo, 7 backlinks, expert citations, on-demand tasks, bi-weekly meetings
- Premium is **"Standard + more of each thing"** — not "Standard + entirely different services."

### Chatter Buzz tier escalation
- Basic ($5k): foundational
- Pro ($10k): basic + paid ads
- Growth ($20k): pro + advanced strategy + multi-channel
- Enterprise ($40k+): growth + dedicated team

### Synthesis — Premium positioning
**Premium = "Everything in Standard, plus:" (escalated volume + new capabilities).**
- Volume escalation: content pieces, keywords tracked, AI workflows, ad spend ceiling.
- New capability: priority response, dedicated point of contact, additional service area.

---

## 5. Local Pack & geo-grid (Local Falcon)

**Skipped — no Local Pack on `marketing agency packages`.** Same as Standard.

---

## 6. Recommended page structure

### Slug / route
`app/premium-plan/page.tsx` (locked per CLAUDE.md §0)

### `<title>` (≤60 chars, brand-suffixed)
`Premium Plan · $3,000/mo Marketing | SoftwareStrategists`
*(56 chars — verified)*

### `<meta name="description">` (140–160 chars)
`The Premium plan from SoftwareStrategists — $3,000/mo. Custom website, lead capture, self-booking, CRM integrations, multi-location, 24-hour SLA.`
*(146 chars — verified)*

### `<h1>` (single, ≤70 chars)
`Premium Plan — $3,000/mo`
*(24 chars)*

### `<h2>` outline — 4 sections (parallel to Standard for visitor cognitive ease)

1. **Hero — price + value prop** — h2: `Faster growth, more content, more coverage.`
   - Visible **$3,000/mo** price.
   - 1-line value prop: "Everything in Standard, with more content, more keywords tracked, additional AI workflows, and faster turnaround. Built for businesses pushing past the baseline."
   - Primary CTA → `/free-audit`. Secondary text-link → `/contact`.

2. **What's included** — h2: `What's included in the Premium plan.`
   - First line: **"Everything in the [Standard plan](/standard-plan), plus:"** — establishes carry-over without re-listing every Standard bullet.
   - 5–7 incremental bullets (see §6.5).

3. **How it works** — h2: `How it works.`
   - Same 3-step structure as Standard, with one differentiation note: "Premium clients get priority turnaround — most month-one setup completes in 2 weeks, not 4."

4. **FAQ** — h2: `Premium plan, common questions.`
   - 4 Q&A (see §6.5). Wrap in `FAQPage` JSON-LD.

5. **Final CTA strip** — embedded after FAQ.
   - Primary → `/free-audit`. Secondary → `/standard-plan` ("Looking for the baseline? See the Standard plan.")

### Word count target
**500–750 words** (revised upward from 280-380 to accommodate the 23 incremental bullets — bullets average 4-10 words each plus category headings + the "Everything in Standard" link callout).

### 6.5 — "What's included" incremental bullets — HUMAN CEO LOCKED (2026-05-12)

**Human CEO replaced the SEO Agent's 7 incremental bullets with this 24-item product spec (bullet 1 = "Everything in Standard," followed by 23 Premium-only bullets).** Premium is a meaningfully different product from Standard — it adds a custom-built website, advanced lead capture + booking, CRM integrations, and multi-location support, on top of everything Standard delivers.

**Visual treatment for Frontend:**
- Lead with a prominent callout: **"Everything in the Standard plan, plus:"** linking to `/standard-plan` (do not re-list the 21 Standard bullets — that's what the link is for).
- Group the 23 Premium-only bullets into 5 categories (headings shown). Same eyebrow-label treatment as Standard (small uppercase tracking-wide labels, NOT h3s — protects single-h1-and-h2s page hierarchy).
- Desktop: 2-column layout for the grouped bullets.
- Mobile: single column, grouped vertically.
- Keep bullet phrasing exactly as the Human CEO supplied. Frontend may add 6-12 word inline clarifications where useful (e.g., "Calendar sync — Google, Housecall Pro, Jobber, ServiceTitan") but label text stays verbatim.

#### Carry-over callout

1. **Everything in the [Standard plan](/standard-plan)** — full local-SEO + reputation + content platform from the $1,500/mo tier carries into Premium.

#### Category A — Website (5 bullets)

2. Custom website (built, hosted, maintained by us)
3. 10 minor website edits/month included
4. Edit request system with quota meter
5. Stage-then-publish workflow + version history
6. Geo-targeted landing pages (4/quarter)

#### Category B — Lead Capture & Booking (7 bullets)

7. Smart Lead Capture form widget
8. Instant business notifications (SMS / email / push, configurable)
9. Auto-Reply mode (typical hours + callback promise)
10. Self-Booking mode (Calendly-style live calendar)
11. Calendar sync (Google / Housecall Pro / Jobber / ServiceTitan)
12. Manual availability mode (no calendar required)
13. "How did you hear about us?" attribution field

#### Category C — Strategy & Service (4 bullets)

14. Bi-weekly strategy calls
15. Priority 24-hour SLA queue
16. Quarterly business review (QBR) module
17. Dedicated account strategist

#### Category D — Integrations (3 bullets)

18. Yelp integration (read-only API)
19. BBB integration (email parsing)
20. CRM integrations (Housecall Pro / Jobber / ServiceTitan)

#### Category E — Scale & Analytics (4 bullets)

21. Multi-location support
22. Revenue attribution loop (3-tier confidence model)
23. Dashboard view toggle (single number or 3-tier breakdown)
24. Website health monitoring (uptime, speed, broken links, SSL)

### FAQ section — 4 Q&A pairs

1. **Q:** *What makes Premium different from Standard?*
   **A draft:** Premium adds the parts of your business that sit upstream and downstream of the dashboard. Standard runs the local-SEO + reputation + content engine. Premium adds the website itself (built, hosted, and maintained by us with 10 edits a month included), the lead capture and booking layer (smart form widget, auto-reply, self-booking, calendar sync), CRM integrations into Housecall Pro / Jobber / ServiceTitan, multi-location support, and a priority 24-hour SLA. If you need the whole stack — site, leads, bookings, reviews, rankings, all under one roof — Premium is built for that. (See `/standard-plan` for the baseline.)

2. **Q:** *Who is the Premium plan for?*
   **A draft:** Service businesses that want a single roof for the whole funnel. The most common fit is a multi-location field-service operation (HVAC, plumbing, electrical, roofing) running Housecall Pro, Jobber, or ServiceTitan, where the website, booking layer, and CRM all need to talk to each other. Premium is also a fit for single-location businesses that don't want to manage their own website and want booking + lead-routing built in. If you already have a website you love and just want the local-SEO engine running underneath it, the Standard plan is usually the right place to begin.

3. **Q:** *Can I upgrade from Standard to Premium later?*
   **A draft:** Yes. Upgrade or downgrade anytime — no upgrade fee, no contract change, no renegotiation. We adjust the monthly invoice starting the next billing cycle. If you upgrade, we kick off the website build and integrations the same week.

4. **Q:** *Is there a contract?*
   **A draft:** No. Premium is month-to-month, same as Standard. We earn the next month by delivering the current one.

---

## 7. Structured data (JSON-LD)

### `Service` — required
Same builder signature as Standard, with the $3,000 price.

- `@type`: `Service`
- `@id`: `https://www.softwarestrategists.com/premium-plan#service`
- `name`: `Premium Plan`
- `serviceType`: `Marketing Retainer`
- `description`: "A premium-tier monthly platform for growing Inland Empire service businesses — everything in the Standard plan plus a custom-built website (hosted and maintained by us), smart lead capture and self-booking, CRM integrations (Housecall Pro, Jobber, ServiceTitan), multi-location support, and a priority 24-hour SLA."
- `provider`: `{ "@id": "https://www.softwarestrategists.com/#localbusiness" }` via `providerRef`
- `areaServed`: handled by builder (5 cities)
- `offerPrice`: `{ value: 3000, currency: "USD" }` → emits `Offer` + `UnitPriceSpecification` `unitText: "MONTHLY"`
- `url`: `https://www.softwarestrategists.com/premium-plan`

### `FAQPage` — required
- `mainEntity`: 4 `Question` items, each with `acceptedAnswer.text` matching visible FAQ copy verbatim

### `BreadcrumbList` — NOT required
Single-level page.

### Explicitly NOT on this page
- `LocalBusiness` — referenced by `@id` via `Service.provider`. Do not re-emit.
- `Organization` — globally inherited.

---

## 8. Internal links — required on this page

### Hero
- `/free-audit` — primary CTA button
- `/contact` — secondary text link

### Body
- `/standard-plan` — body link in §6 section 2 hero ("Everything in the [Standard plan](/standard-plan), plus:") AND FAQ #1 final sentence AND FAQ #2 final sentence AND final CTA strip — **the cross-tier link is the core internal-link motif on this page.**
- `/ai-automation`, `/local-seo`, `/full-service-marketing` — one natural mention each in body copy.

### Final CTA strip
- `/free-audit` (primary)
- `/standard-plan` (secondary — bidirectional with Standard's link to Premium)

### 5-city mention
Plain text in hero subhead + bullet 7. No links (Phase 3).

---

## 9. Open Graph / Twitter

- **og:title** (≤60 chars): `Premium Plan · $3,000/mo Marketing & AI Automation` *(50 chars)*
- **og:description** (≤200 chars): `Everything in Standard, plus a custom website, lead capture, self-booking, CRM integrations (Housecall Pro / Jobber / ServiceTitan), multi-location, and a priority 24-hour SLA. $3,000/mo.` *(190 chars)*
- **og:image**: Reuse homepage OG image; consider a dedicated card with "$3,000/mo" if Phase 1 polish adds time.
- **og:url**: `${NEXT_PUBLIC_SITE_URL}/premium-plan`
- **og:type**: `website`
- **twitter:card**: `summary_large_image`; same title/description/image as OG.

---

## 10. Notes for Frontend agent

- **Price MUST display visibly in the hero** as `$3,000/mo` (matches JSON-LD `offerPrice.value: 3000`).
- **"Everything in Standard, plus:" framing** must visibly carry over from Standard — Frontend should consider a small component pattern where Standard's bullets are linked but not re-listed (e.g., a styled callout box: "All Standard inclusions →" linking to `/standard-plan`).
- **Visual parity with Standard** — same h2 cadence, same CTA layout, same FAQ style. The visitor should feel like they're reading a "Premium tier of the same product."
- **GA4 tag** already in `app/layout.tsx` — do NOT re-inject.
- **Heading hierarchy:** h1 → h2s only.
- **Mobile-first:** $3,000/mo price visible without scroll on 375px viewport.
- **No `LocalBusiness` JSON-LD on this page** — `Service.provider` references shared `@id`.

---

## 11. Open questions / FLAGS FOR HUMAN CEO REVIEW

### Open Q #1 — Premium incremental bullets (CRITICAL)
Each Premium-incremental bullet in §6.5 must be operationally deliverable for the $1,500 price delta (Premium minus Standard). Confirm yes/no per bullet:
- (1) 4 pieces/mo content (vs. 2)?
- (2) 15 keywords tracked (vs. 5)?
- (3) Second AI workflow?
- (4) Up to 3 GBP locations?
- (5) Priority turnaround (2-week setup + 1-business-day ad-hoc)?
- (6) Bi-weekly strategy call?
- (7) Coverage of additional service area?

### Open Q #2 — Multi-location framing (bullet 4 + 7)
Bullets 4 and 7 imply multi-location operational capacity. If the Human CEO prefers Premium to NOT take multi-location at $3,000, drop both bullets. Default keeps them — multi-location SMBs are a real ICP segment in the Inland Empire (HVAC + plumbing operations often have 2 trucks / 2 ZIP codes).

### Open Q #3 — Priority-response SLA (bullet 5)
CLAUDE.md / dispatch authority prohibits SLA claims without operational confirmation. Default copy says "most month-one setup completes in 2 weeks" (hedged: "most") and "ad-hoc requests answered within one business day." Confirm both, or remove bullet 5.

### Open Q #4 — Pricing comparison anchor
Default copy does NOT compare Premium to competitor pricing (e.g., "less than Chatter Buzz's $5,000 Basic"). Brief recommends omitting comparative pricing claims per CLAUDE.md §4 honesty rule — comparing prices invites a defensive read of competitor data that we don't control. Confirm OK to skip.

---

## 12. Cited MCP calls (audit trail)

All calls made 2026-05-12. **Most are shared with the Standard plan brief** since both pages target the same keyword.

1. `dataforseo_labs_google_keyword_overview` — shared with Standard.
2. `dataforseo_labs_search_intent` — shared with Standard (includes `premium marketing package` 0.608 commercial).
3. `serp_organic_live_advanced` — shared with Standard.
4. `on_page_content_parsing` — Citypeak — shared with Standard.
5. `on_page_content_parsing` — Odd Dog — shared with Standard.

**Net-new MCP calls for Premium: 0** (entirely shared with Standard).

---

## 13. Publish-blockers

- [ ] Unique `<title>` ≤60 chars matches §6
- [ ] `<meta name="description">` 140–160 chars matches §6
- [ ] Canonical: `${NEXT_PUBLIC_SITE_URL}/premium-plan`
- [ ] `<meta name="robots" content="index,follow">`
- [ ] Open Graph + Twitter per §9
- [ ] `Service` JSON-LD per §7 (`offerPrice: { value: 3000, currency: "USD" }`, `providerRef` set, `serviceType: "Marketing Retainer"`)
- [ ] `FAQPage` JSON-LD with §6.5 FAQ verbatim
- [ ] NO `LocalBusiness` JSON-LD on this page
- [ ] Single `<h1>` matching §6
- [ ] Visible $3,000/mo price in hero
- [ ] "Everything in Standard, plus:" framing visibly carries over with link to `/standard-plan`
- [ ] All internal links per §8 resolve to Phase 1 routes
- [ ] **Premium incremental bullets reviewed by Human CEO** (Open Q #1)
- [ ] **Multi-location framing confirmed** (Open Q #2)
- [ ] **Priority-response SLA copy confirmed or removed** (Open Q #3)
- [ ] 5-city service area visible in body
- [ ] GA4 single mount (Workflow B)
- [ ] Mobile Lighthouse SEO ≥ 95, Performance ≥ 90 (Workflow B)

---