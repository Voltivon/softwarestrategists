# Premium plan brief

> **Page identity**
> - Slug: `/premium-plan` (locked per CLAUDE.md §0)
> - Tier: 1
> - Page type: Service-plan / pricing-tier detail page
> - Site: SoftwareStrategists — Marketing & AI Automation Agency
> - Plan price: **$3,000/mo** (locked per CLAUDE.md §0)
> - Service area: Inland Empire, CA (Redlands, San Bernardino, Loma Linda, Yucaipa, Highland)
> - Brief author: SEO Agent (Workflow A — lightweight dispatch)
> - Brief date: 2026-05-12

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
`The Premium plan from SoftwareStrategists — $3,000/mo. Everything in Standard, plus more content, more keywords, faster turnaround, and dedicated support.`
*(154 chars — verified)*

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
**280–380 words** (parallel to Standard; bullets are shorter because of carry-over framing).

### 6.5 — Proposed "What's included" incremental bullets — FLAGGED FOR HUMAN CEO REVIEW

**Header: "Everything in the Standard plan, plus:"** (visible on page). Then 5–7 bullets describing the incremental value.

**Operational defensibility flag — Human CEO must confirm Premium can deliver each delta vs. Standard.**

1. **More content** — 4 pieces of original content per month (vs. 2 in Standard).
2. **More keywords tracked** — up to 15 local keywords (vs. 5 in Standard).
3. **A second AI workflow** — one additional automation in your business (total of 2 vs. Standard's 1).
4. **Up to 3 GBP locations managed** — for multi-location businesses (vs. Standard's 1).
5. **Priority turnaround** — setup completes in ~2 weeks; ad-hoc requests answered within one business day.
6. **Bi-weekly strategy call** — 30 minutes every two weeks instead of monthly.
7. **Coverage of an additional service area** — we expand local SEO targeting beyond a single city (e.g., Redlands + Yucaipa + Highland), instead of one primary city.

**Defensibility notes:**
- Bullet 1 (4 pieces vs. 2) — operational delta of 2 extra pieces/mo. Reasonable for the $1,500 price delta. Confirm.
- Bullet 2 (15 vs. 5 keywords) — 3× the tracking; same DataForSEO underlying data, so cost delta is small. Defensible.
- Bullet 3 (2 vs. 1 AI workflow) — second workflow is double the AI scope. **Confirm operational fit.**
- Bullet 4 (3 vs. 1 GBP) — only matters for multi-location clients. **Confirm willingness to scope multi-location at $3,000.**
- Bullet 5 (priority turnaround) — defensibly the strongest differentiator. Requires capacity. **Confirm SLA.**
- Bullet 6 (bi-weekly vs. monthly call) — small operational lift; defensible.
- Bullet 7 (additional service area) — natural for businesses serving multiple Inland Empire cities. **Confirm willingness to extend local SEO across cities at $3,000.**

**Operationally tighter alternative (5 bullets):** if Human CEO wants a leaner Premium, drop bullets 4 and 7 (those imply multi-location ops). Keep 1, 2, 3, 5, 6.

### FAQ section — 4 Q&A pairs

1. **Q:** *What makes Premium different from Standard?*
   **A draft:** Premium is the same engine running harder. You get everything in Standard — GBP management, local SEO, the AI workflow, content, monthly reporting — plus more content (4 pieces vs. 2), more keywords tracked (15 vs. 5), a second AI workflow, faster turnaround, and bi-weekly strategy calls instead of monthly. If your business is growing past what a single-location, single-workflow baseline can handle, Premium is the next step. (See `/standard-plan` for the baseline.)

2. **Q:** *Who is the Premium plan for?*
   **A draft:** Two kinds of businesses: (1) ones that already have local marketing handled and want to scale — more keywords, more content, more channels — and (2) multi-location service businesses where one GBP isn't enough. If you're a single-location starter, the Standard plan is usually the right place to begin.

3. **Q:** *Can I upgrade from Standard to Premium later?*
   **A draft:** Yes. Upgrade or downgrade anytime — no upgrade fee, no contract change, no renegotiation. We adjust the monthly invoice starting the next billing cycle.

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
- `description`: "A premium-tier monthly marketing and AI automation retainer for growing Inland Empire businesses — everything in the Standard plan plus expanded content production, multiple AI workflows, multi-location GBP management, and priority turnaround."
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
- **og:description** (≤200 chars): `Everything in Standard, plus more content, more keywords, additional AI workflows, multi-location GBP management, and priority turnaround. $3,000/mo, month-to-month.` *(168 chars)*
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