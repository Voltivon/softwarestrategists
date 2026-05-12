# Standard plan brief

> **Page identity**
> - Slug: `/standard-plan` (locked per CLAUDE.md §0)
> - Tier: 1
> - Page type: Service-plan / pricing-tier detail page
> - Site: SoftwareStrategists — Marketing & AI Automation Agency
> - Plan price: **$1,500/mo** — RETAINED in JSON-LD `Service.offers.price` for SEO indexing, **HIDDEN from all visible page surfaces** per Human-CEO call 2026-05-12 (see revision note below).
> - Service area: Inland Empire, CA (Redlands, San Bernardino, Loma Linda, Yucaipa, Highland)
> - Brief author: SEO Agent (Workflow A — lightweight dispatch)
> - Brief date: 2026-05-12

---

## 0. REVISION NOTE — Pricing visibility + display-name refactor (2026-05-12)

This brief was authored before the Human CEO's session-locked decisions on
plan display names and pricing visibility. Where the body below conflicts
with this revision note, **this revision note wins.**

**Locked decisions (Human CEO 2026-05-12, see CLAUDE.md §0):**

1. **Display name:** `/standard-plan` is shown to users as `Standard Plan`
   (unchanged). The sibling page `/premium-plan` is renamed visible-side
   from `Premium Plan` to `Flagship Plan`. URL slug `/premium-plan` is
   unchanged per CLAUDE.md §0 slug freeze. Every reference in this brief
   to "the Premium plan" / "Premium" (as a visible plan-name) should be
   read as **"Flagship plan" / "Flagship"** for visible-surface copy.
2. **Visible pricing: HIDDEN.** No `$1,500/mo` (or any other dollar
   figure) anywhere user-facing — not in h1, title, meta description,
   hero rail, body copy, OG/Twitter, FAQ answers, or comparison-table.
   The §6/§7/§8/§9 spec rows below that quote `$1,500/mo` in the title,
   meta description, h1, hero, OG/Twitter, or FAQ should be implemented
   per the **superseding values** in `app/standard-plan/page.tsx`:
   - Title: `Standard Plan · Local SEO Platform | SoftwareStrategists`
   - Meta description: `Month-to-month local-SEO and reputation platform — live GBP dashboard, lead inbox, review queue, content scheduling, and monthly strategy calls. Inland Empire.`
   - h1: `Standard Plan` (no price suffix)
   - OG title: `Standard Plan · Local SEO & Reputation Platform`
   - OG description: capability-led, no dollar amount
3. **Service JSON-LD `offers.price`: RETAINED at `1500`.** Search engines
   continue to index the price; site visitors do not see it. The
   `Service.description` field in §7 should be implemented as the
   capability-led string without a dollar amount.
4. **Pricing CTA path: audit-led.** Plan page primary CTA → `/free-audit`
   ("Get a free audit — we'll propose the right plan"). Secondary CTA →
   `/contact`. No "request a quote" copy. The hero right rail is an
   audit-led prompt, not a price card.
5. **FAQ #1 ("How is the Standard plan different from the Premium plan?")**
   — implement as **"How is the Standard plan different from the
   Flagship plan?"** with "Premium" renamed to "Flagship" inside the
   answer text. No dollar-amount references.
6. **FAQ #2 ("What if I outgrow the Standard plan?")** — soften
   "we adjust the monthly invoice" to "we adjust the monthly invoice
   based on the new plan."

---

## 1. Target keyword

### Primary keyword
**`marketing agency packages`**

| Metric | Value | Source |
|---|---|---|
| Search volume | 40/mo (US) | `dataforseo_labs_google_keyword_overview` |
| Competition (Ads) | 0.15 (LOW) | `dataforseo_labs_google_keyword_overview` |
| CPC | $8.70 | `dataforseo_labs_google_keyword_overview` |
| Search intent | commercial (0.941) | `dataforseo_labs_search_intent` |
| Trend | seasonal — peaked at 110/mo in 2025-04, dipped to 10/mo in 2025-10 | `dataforseo_labs_google_keyword_overview` (monthly_searches) |

**Why this primary:**
- 0.941 commercial intent is the highest of any tested plan-page candidate — pure post-decision visitor.
- LOW competition (0.15) on a national term is rare and reachable for a new domain with strong on-page.
- The SERP is dominated by **legitimate-agency plan pages** (Citypeak, Chatter Buzz, Mix Digital, Odd Dog, The Postcard Agency) plus one Reddit thread — content gap is around **transparent, defensible pricing displayed inline**.
- Volume is small (40/mo) but every searcher is post-decision; intent quality > intent quantity.

### Secondary keywords (4, ordered by strategic weight)

| Keyword | Volume/mo | KD | CPC | Intent | Source |
|---|---|---|---|---|---|
| `small business marketing package` | 260 | n/r | $8.57 | commercial (0.847) | `dataforseo_labs_google_keyword_overview` |
| `marketing agency pricing` | 110 | 1 (KD via keyword_properties) | $11.31 | commercial (0.905) | `dataforseo_labs_google_keyword_overview` |
| `monthly marketing retainer` | n/r | n/r | n/r | transactional (0.969) | `dataforseo_labs_search_intent` |
| `marketing agency monthly pricing` | n/r | n/r | n/r | commercial (0.923) | `dataforseo_labs_search_intent` |

**Why this mix:**
- `small business marketing package` (260/mo, KD ~low) — strongest secondary; SMB-targeted volume. Body-copy + h2 mention.
- `marketing agency pricing` (110/mo, KD 1) — KD of 1 is functionally "no competition." Natural mention in hero subhead.
- `monthly marketing retainer` (transactional 0.969) — captures bottom-funnel comparison queries. Body-copy only.
- `marketing agency monthly pricing` (commercial 0.923) — natural in copy: "monthly pricing, no surprise scope."

---

## 2. Search intent classification

**Intent: COMMERCIAL** (0.941 on primary; 0.847–0.923 on secondaries). The visitor has clicked "Standard plan from $1,500/mo" on the homepage or arrived via SERP, and they want **details + price + what's included + how to start**.

**Page job:** Convert. Show what's included, contrast with Premium, give the CTA. Not a persuasion page (the homepage already persuaded) — a transparency page.

---

## 3. Live SERP snapshot — primary keyword

**Query:** `marketing agency packages`
**Location:** Redlands, California, United States
**Device:** mobile
**Pulled:** 2026-05-12
**Source:** `serp_organic_live_advanced`

### Local Pack
**ABSENT** for `marketing agency packages`. Confirms no geo-grid scan warranted.

### Top 10 organic results (rank_absolute 4–15; Local Pack offsets)

| Rank | URL | Title | Type | Notes |
|---|---|---|---|---|
| 1 | citypeakmarketing.com/marketing-packages | Marketing Packages for Small Business \| Citypeak Grow Sales | Agency plan page | Direct competitor — full tier display |
| 2 | chatterbuzzmedia.com/digital-marketing-plans-and-packages | Digital Marketing Packages \| Internet Marketing Pricing | Agency plan page | **Displays prices: Basic $5k, Pro $10k, Growth $20k, Enterprise $40k+** |
| 3 | mixdigital.agency/blog/digital-marketing-packages | Digital Marketing Packages for Small Business | Blog/listicle | Multi-tier breakdown |
| 4 | reddit.com/r/DigitalMarketing/.../marketing_package_prices | Do these marketing package prices make sense for small business | Forum | Real-pricing comparison thread |
| 5 | thepostcardagency.com/pricing | Marketing Agency Pricing \| Transparent Prices & Fee Structures | Agency plan page | **"Transparent pricing" anchor — same positioning we want** |
| 6 | embertribe.com/blog/social-media-marketing-packages | Social Media Marketing Packages: What's Actually Included | Blog | Niche (social only) |
| 7 | odd.dog/packages | Small Business Marketing Packages | Agency plan page | "Build your own package" — flexible-tier framing |
| 8 | buzzdigitalagency.com/digital-marketing-package-complete-guide | Digital Marketing Package: Maximize Your Online Success | Blog/guide | Education-led |

### SERP features observed
- **People Also Ask:** YES — 4 questions:
  1. "What is the 3-3-3 rule in marketing?" (informational, skip)
  2. **"What does a marketing package include?"** — informational, but mirrors the page's job. Body copy answers it implicitly.
  3. "What is the 70/20/10 rule for marketing budget?" (informational, skip)
  4. "What is the 7 11 4 rule of marketing?" (informational, skip)
- **People Also Search (block 1):** "Digital marketing packages", "WebFX pricing", "Digital marketing services for small business"
- **People Also Search (block 2):** "Marketing agency packages near me", "Marketing agency packages for small business", "Best marketing agency packages", "Marketing packages examples", "Marketing agency pricing packages"
- **Discussions & Forums:** YES — 3 Reddit/Quora threads about pricing transparency. **Pattern signal: users actively want to see real prices, not "Contact us."**
- **Featured snippet:** NO. **Knowledge panel:** NO. **AI Overview:** NO inline on `marketing agency packages` (asynchronous on PAA only).

### Strategic SERP read
- 6 of 8 page-1 organic are **legitimate agency plan pages** — this is a competitive but ranking-realistic SERP.
- **The Postcard Agency's "transparent prices" angle is the closest positioning match** to ours. We anchor on the same word.
- **Chatter Buzz displays prices inline** ($5k/$10k/$20k/$40k+) — proves Google rewards transparent pricing on this query. Our $1,500/mo Standard inline is the table-stakes pattern.
- **Reddit thread #4 on page 1** is users specifically debating whether marketing prices are fair. Searchers value transparency — we win by showing the price unambiguously.

---

## 4. Competitor plan-page analysis

Two competitor plan pages parsed (`on_page_content_parsing`).

### Citypeak — `citypeakmarketing.com/marketing-packages` (organic rank 1)
- **H1:** "digital Marketing packages"
- **Structure:** Hero → 5 sub-package categories (All Inclusive / Website / SEO / Social Media / Paid Ads) → each with **3 tiers (Bronze / Silver / Gold)** displayed as bullet lists. Plus "Full Service" tier with **named percentage discounts (5%/10%/15% OFF)**.
- **What's typically in a tier (Bronze/Silver/Gold pattern):**
  - **Bronze (entry):** "All-in-Bronze" + SEO Bronze + Social Bronze + PPC Bronze + Data Reports + Monthly Meetings + 24/7 Client Support + Account IT Specialist
  - **Silver (mid):** Everything in Bronze + advanced strategy + more keyword targeting + Email Marketing + bi-weekly meetings
  - **Gold (top):** Everything in Silver + expert strategy + multi-campaign + A/B testing + Zoom reports + monthly meetings
- **Specific bullet patterns we steal (defensible):** "Monthly meetings", "Monthly reports", "Keyword research: 2 rounds", "1 weekly post / 2 weekly posts / 3 weekly posts" (volume escalation), "Manage budget < $1k / < $3k / < $5k" (ad-spend tier ceiling).
- **Word count:** ~2,200 words (very long — they list every variable across 5 categories × 3 tiers). **Too long for us.**
- **Trust framing:** "We've helped over 20 clients" (verifiable claim with low number — they're honest), "contract-free", "speak directly to our founder."
- **Differentiator they own:** Granularity per category. Reader can see exactly what's in every cell of the matrix.

### Odd Dog — `odd.dog/packages` (organic rank 7)
- **H1:** "What Package is Right For My Business?"
- **Structure:** 4 categories (Website / Build Your Own / Digital Advertising / SEO) — each with a paragraph + bullet list. Less granular than Citypeak.
- **Bullet patterns:** "Modern & Professional", "UX Design", "Technical Integrations" (website); "Review Building", "PPC Advertising", "SEO Services", "Social Media", "Website Development" (build-your-own).
- **Word count:** ~520 words (closer to our target).
- **Anchor differentiator:** "Build Your Own Package" — flexibility-as-positioning. They identify decision paralysis as the user's real problem.
- **No prices shown.** Loses to Chatter Buzz/Citypeak on transparency.

### Synthesis — what we adopt, what we skip
1. **Adopt:** Inline price display ($1,500/mo). The SERP rewards transparency; the homepage tease already exposed the price; hiding it on the plan detail page defeats the funnel.
2. **Adopt:** Citypeak's volume-escalation framing for the bullet structure (e.g., "Up to 5 keywords tracked" → Premium "Up to 15 keywords tracked"). Concrete numbers beat vague "more keywords."
3. **Adopt:** Citypeak's "contract-free" framing — homepage FAQ #4 already established this for the project; the plan page reinforces it.
4. **Adopt:** Odd Dog's category-level paragraph + bullets structure (more readable than Citypeak's overwhelming matrix).
5. **Skip:** Citypeak's matrix density. Our Standard page is monolithic ("here's the $1,500 plan") not multi-tier within itself.
6. **Skip:** Chatter Buzz's $5k–$40k anchor — wrong market segment. We're SMB at $1,500.
7. **Word count target:** **280–380 words** (above Odd Dog's section-density; below Citypeak's overwhelming page).

---

## 5. Local Pack & geo-grid (Local Falcon)

**Skipped — no Local Pack on `marketing agency packages`.** Per dispatch authority. Homepage scan `6e49924caa796f1` covers brand-level local presence.

---

## 6. Recommended page structure

### Slug / route
`app/standard-plan/page.tsx` (locked per CLAUDE.md §0)

### `<title>` (≤60 chars, brand-suffixed)
`Standard Plan · $1,500/mo Marketing | SoftwareStrategists`
*(57 chars — verified)*

### `<meta name="description">` (140–160 chars)
`Standard plan from SoftwareStrategists — $1,500/mo platform with live GBP dashboard, lead inbox, review queue, content scheduling, and monthly strategy.`
*(152 chars — verified)*

### `<h1>` (single, ≤70 chars)
`Standard Plan — $1,500/mo`
*(25 chars)*

### `<h2>` outline — 4 sections

1. **Hero — price + value prop** — h2: `Month-to-month marketing for Inland Empire small businesses.`
   - Visible **$1,500/mo** price front-and-center.
   - 1-line value prop: "A complete marketing baseline — local SEO, an AI workflow we build with you, content that actually ships, and clear reporting. Month-to-month, no long contracts."
   - Primary CTA → `/free-audit` ("Start with a free audit"). Secondary text-link → `/contact` ("Or talk to us first").

2. **What's included** — h2: `What's included in the Standard plan.`
   - 6–8 bullets (see §6.5 below). FLAGGED — Human CEO operational sign-off required.

3. **How it works** — h2: `How it works.`
   - 3-step process, ~60 words total:
     1. **Free audit first.** We tell you whether the Standard plan is actually the right fit — sometimes it's not, and we'll say so.
     2. **Month one: setup.** We build the AI workflow, optimize your Google Business Profile, set up tracking, and ship the first content.
     3. **Month two onward: execution + reporting.** Every month you get visible work and a one-page report showing what we did and what moved.

4. **FAQ** — h2: `Standard plan, common questions.`
   - 4 Q&A (see §6.5 below). Wrap in `FAQPage` JSON-LD.

5. **Final CTA strip** — embedded after FAQ; not a separate h2.
   - Primary → `/free-audit`. Secondary → `/premium-plan` ("Need more? See the Premium plan.")

### Word count target
**500–700 words** total visible body copy (revised upward from 280-380 to accommodate the 21-bullet product spec — bullets average 4-10 words each plus category headings; price + h1 not counted).

### 6.5 — "What's included" bullets — HUMAN CEO LOCKED (2026-05-12)

**Human CEO replaced the SEO Agent's 7 generic retainer bullets with this 21-item product spec.** The Standard plan is a real platform offering, not a thin agency retainer — it ships a live dashboard, lead inbox, review queue, GBP shield, and on-site SEO audit panel alongside the human services. Frontend MUST group bullets into the categories below to avoid a wall-of-21-bullets layout.

**Visual treatment for Frontend:**
- Group into 5 categories (headings shown). Each category is a small subsection with its own header + bulleted list. **Headings can be small uppercase tracking-wide labels (matching the legacy site's section-eyebrow style)**, NOT h3s (would break the h1→h2 hierarchy on a single page).
- Desktop: optionally 2-column layout for the grouped bullets to keep the page from feeling tall.
- Mobile: single column, grouped vertically.

#### Category A — GBP & Local SEO (9 bullets)

1. Live GBP performance dashboard
2. Keyword rank tracking (top 5)
3. 7×7 geo-grid heatmap
4. Q&A monitoring with alerts
5. Citation & NAP scorecard
6. GBP Shield (listing change alerts)
7. On-site SEO audit panel
8. Schema markup health check
9. Competitor rank tracking

#### Category B — Lead Management (3 bullets)

10. Universal lead inbox (calls, GBP messages, forms)
11. Lead status pipeline
12. Call tracking with dynamic phone numbers

#### Category C — Review Management (5 bullets)

13. Review monitoring & response queue
14. AI-drafted review responses (manager-approved)
15. Manager approval required for negative reviews
16. Automated review request system
17. Spam review flagging & dispute tracker

#### Category D — Content (2 bullets)

18. Post scheduler (8/month)
19. Photo/video library (10–15/month refresh)

#### Category E — Reporting & Strategy (2 bullets)

20. Monthly performance report (PDF)
21. Monthly strategy calls + notes

**Note for Frontend:** keep bullet phrasing exactly as the Human CEO supplied — these are product-feature names that map to actual platform capabilities. Do not paraphrase, expand, or "improve" them. If a bullet benefits from a 6-12 word inline tooltip/clarification (e.g., "7×7 geo-grid heatmap — covers ~49 grid points across the Inland Empire"), Frontend may add it, but the bullet label stays verbatim.

### FAQ section — 4 Q&A pairs (PAA + cross-tier comparison)

1. **Q:** *How is the Standard plan different from the Premium plan?*
   **A draft:** Standard gives you the full local-SEO + reviews + reporting platform: live GBP dashboard, lead inbox, review queue, content scheduling, monthly strategy calls. Premium adds the custom website (built, hosted, and maintained by us), advanced lead-capture and booking tools, CRM integrations (Housecall Pro, Jobber, ServiceTitan), multi-location support, and a priority 24-hour SLA. If you already have a working website and want the local-SEO and reputation engine running underneath it, Standard is usually the right place to start. (See `/premium-plan` for the full comparison.)

2. **Q:** *What if I outgrow the Standard plan?*
   **A draft:** Move up to Premium whenever you need a custom website, booking tools, CRM integration, or multi-location support. There's no upgrade fee and no contract renegotiation — we adjust the monthly invoice starting the next billing cycle.

3. **Q:** *Is there a contract?*
   **A draft:** No. Standard is month-to-month. We earn the next month by delivering the current one.

4. **Q:** *What happens in month one?*
   **A draft:** Setup. We get the dashboard live, port your Google Business Profile into the management queue, set up call tracking with dynamic numbers, configure the review system, and audit your on-site SEO. By the end of month one, the platform is running and the first monthly report is in your inbox. Month two onward is execution and improvement.

---

## 7. Structured data (JSON-LD)

### `Service` — required
Uses the existing `buildService()` signature (`lib/seo/json-ld-builders.ts`) with the `offerPrice` shape for monthly retainers.

- `@type`: `Service`
- `@id`: `https://www.softwarestrategists.com/standard-plan#service`
- `name`: `Standard Plan`
- `serviceType`: `Marketing Retainer` (`serviceType` override per builder; differs from page name)
- `description`: "A month-to-month local-SEO and reputation platform for Inland Empire small businesses — live GBP dashboard, lead inbox, review queue, content scheduling, on-site SEO audit panel, and monthly strategy calls."
- `provider`: `{ "@id": "https://www.softwarestrategists.com/#localbusiness" }` via `providerRef` parameter
- `areaServed`: handled by builder (5 cities)
- `offerPrice`: `{ value: 1500, currency: "USD" }` — builder emits `Offer` + nested `UnitPriceSpecification` with `unitText: "MONTHLY"`
- `url`: `https://www.softwarestrategists.com/standard-plan`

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
- `/premium-plan` — one body link in FAQ #1 ("See `/premium-plan` for the full comparison.")
- `/ai-automation`, `/local-seo`, `/full-service-marketing` — one natural mention each in body copy (hero subhead or "What's included" intro paragraph)
- `/privacy-policy` — handled by Footer registry (no inline link needed)

### Final CTA strip
- `/free-audit` (primary)
- `/premium-plan` (secondary)

### 5-city mention
Plain text in hero subhead ("Inland Empire small businesses") + optional list mention in body. No links (Phase 3).

---

## 9. Open Graph / Twitter

- **og:title** (≤60 chars): `Standard Plan · $1,500/mo Marketing & AI Automation` *(51 chars)*
- **og:description** (≤200 chars): `$1,500/mo platform for Inland Empire small businesses — live GBP dashboard, lead inbox with call tracking, AI-drafted review responses, content scheduler, monthly strategy calls. Month-to-month.` *(195 chars)*
- **og:image**: Reuse homepage OG image; consider dedicated card with "$1,500/mo" visible if Phase 1 polish adds time.
- **og:url**: `${NEXT_PUBLIC_SITE_URL}/standard-plan`
- **og:type**: `website`
- **twitter:card**: `summary_large_image`; same title/description/image as OG.

---

## 10. Notes for Frontend agent

- **Price MUST display visibly in the hero** as `$1,500/mo` (matches JSON-LD `offerPrice.value: 1500`).
- **No fabricated client counts, retention rates, or testimonials** on this page.
- **Bullet content must match what `lib/business.ts` (or a plan record) defines** so JSON-LD and copy don't drift — consider a `lib/plans.ts` or similar single-source.
- **GA4 tag** already in `app/layout.tsx` — do NOT re-inject.
- **Heading hierarchy:** h1 → h2s only.
- **Mobile-first:** $1,500/mo price visible without scroll on 375px viewport.
- **No `LocalBusiness` JSON-LD on this page** — `Service.provider` references shared `@id`.

---

## 11. Open questions / FLAGS FOR HUMAN CEO REVIEW

### Open Q #1 — Operational defensibility of "What's included" bullets (CRITICAL)
Each bullet in §6.5 must be operationally deliverable for $1,500/mo. Confirm yes/no per bullet:
- (1) GBP management — one location, monthly posts + review responses?
- (2) Local SEO baseline — on-page for 5 pages, monthly citations, 5 keywords tracked?
- (3) One AI workflow built + managed — one automation per client?
- (4) Content production — 2 pieces/mo?
- (5) Monthly reporting — one-page format?
- (6) Monthly strategy call — 30 minutes? (drop if can't commit)
- (7) Month-to-month, no contract — confirmed?

### Open Q #2 — Volume numbers (defensible-or-vague)
The brief uses concrete numbers (5 keywords, 2 pieces, 1 workflow, 30-min call). Operationally these are easier to defend than vague "we'll do some content." Confirm OK to ship as written.

### Open Q #3 — "Up to" hedges
Default: use "Up to" prefixes on quantities (e.g., "Up to 5 keywords tracked") — gives operational flexibility. Override if Human CEO prefers fixed numbers.

---

## 12. Cited MCP calls (audit trail)

All calls made 2026-05-12:
1. `dataforseo_labs_google_keyword_overview` — 8 candidates (shared with Premium brief).
2. `dataforseo_labs_search_intent` — 7 candidates (shared with Premium brief).
3. `serp_organic_live_advanced` — `marketing agency packages`, Redlands mobile depth 10.
4. `serp_organic_live_advanced` — `small business marketing package`, Redlands mobile depth 10.
5. `on_page_content_parsing` — `citypeakmarketing.com/marketing-packages` — used in §4.
6. `on_page_content_parsing` — `odd.dog/packages` — used in §4.

**Total: 6 MCP calls for this brief.** Within 4-6 budget.

---

## 13. Publish-blockers

- [ ] Unique `<title>` ≤60 chars matches §6
- [ ] `<meta name="description">` 140–160 chars matches §6
- [ ] Canonical: `${NEXT_PUBLIC_SITE_URL}/standard-plan`
- [ ] `<meta name="robots" content="index,follow">`
- [ ] Open Graph + Twitter per §9
- [ ] `Service` JSON-LD per §7 (`offerPrice: { value: 1500, currency: "USD" }`, `providerRef` set, `serviceType: "Marketing Retainer"`)
- [ ] `FAQPage` JSON-LD with §6.5 FAQ verbatim
- [ ] NO `LocalBusiness` JSON-LD on this page
- [ ] Single `<h1>` matching §6
- [ ] Visible $1,500/mo price in hero
- [ ] All internal links per §8 resolve to Phase 1 routes
- [ ] **"What's included" bullets reviewed by Human CEO** (Open Q #1)
- [ ] 5-city service area visible in body
- [ ] GA4 single mount (Workflow B)
- [ ] Mobile Lighthouse SEO ≥ 95, Performance ≥ 90 (Workflow B)

---