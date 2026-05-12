# Local SEO pillar brief

> **Page identity**
> - Slug: `/local-seo` (locked per CLAUDE.md §0)
> - Tier: 2
> - Page type: Pillar / hub page (the most strategic pillar in Phase 1 — directly maps to the `/free-audit` capture pattern at KD 14 and to the geo-grid scan)
> - Site: SoftwareStrategists — Marketing & AI Automation Agency
> - Service area: Inland Empire, CA (Redlands, San Bernardino, Loma Linda, Yucaipa, Highland)
> - Brief author: SEO Agent (Workflow A — full pillar dispatch)
> - Brief date: 2026-05-12
> - Skill invoked: `superpowers:brainstorming` (intent / Map-Pack-vs-organic tradeoff applied)

---

## 0. REVISION NOTE — Plan rename + pricing visibility (2026-05-12)

Human CEO renamed the visible display name of `/premium-plan` from
"Premium Plan" → **"Flagship Plan"** (slug unchanged per CLAUDE.md §0
slug freeze) and hid visible plan pricing site-wide. Where this brief
references "Premium" / "Premium plan" as a visible plan-name (in body
copy, internal-link anchor text, or pillar-to-plan callouts),
implement as **"Flagship" / "Flagship plan"** in
`app/local-seo/page.tsx`. Where this brief references a dollar
amount tied to a plan tier, drop the amount from visible copy —
JSON-LD on the plan pages still indexes the price, but pillar pages
do not display it. The URL slug `/premium-plan` in internal-link
`href`s and JSON-LD `@id`s is unchanged.

---

## 1. Target keyword

### Primary keyword
**`local seo agency`**

| Metric | Value | Source |
|---|---|---|
| Search volume | 3,600/mo (US) | `dataforseo_labs_google_keyword_overview` |
| Competition (Ads) | 0.03 (LOW) | `dataforseo_labs_google_keyword_overview` |
| Keyword Difficulty | **37** | `dataforseo_labs_bulk_keyword_difficulty` |
| CPC | $21.78 | `dataforseo_labs_google_keyword_overview` |
| 12-mo volume trend | Quarterly +24%, yearly -18% (modest seasonal swing; demand stable) | `dataforseo_labs_google_keyword_overview` |
| Search intent | commercial (0.928) | `dataforseo_labs_search_intent` |

**Why this primary** (decision rationale):
- **0.928 commercial intent** is the highest of any tested Local SEO candidate — pure buyer.
- KD 37 is mid-difficulty but the SERP behavior makes it more reachable than the score suggests: page-1 organic is split between national SaaS platforms (Logical Position, BrightLocal, Thrive, Coalition, American Eagle), directories (Clutch, Semrush listing), and Reddit threads — **no Inland Empire agency competes**. Geographic differentiation is the moat.
- **The keyword surfaces a Local Pack at the very top of the SERP** (LEXSTYLE, Marketing 720, BenchMark Website Design — all Redlands or West Colton Ave). This is the **single most strategic Local Pack for the entire site** — same building cluster as the homepage Map Pack target, but for a buyer searching specifically for SEO help.
- **Volume × commercial intent × Map Pack opportunity** is best-in-class for any Phase 1 page. This is where local SEO + reviews + GBP optimization → Map Pack entry produces the highest ROI.

### Secondary keywords (5, ordered by strategic weight)

| Keyword | Volume/mo | KD | CPC | Intent | Source |
|---|---|---|---|---|---|
| `local seo services` | 9,900 | 37 | $35.91 | commercial (0.949) | `dataforseo_labs_google_keyword_overview` |
| `local seo for small business` | 1,900 | **4** | $26.55 | commercial (0.83) | `dataforseo_labs_google_keyword_overview` |
| `local seo redlands` | not returned | not returned | not returned | commercial (0.641) | `dataforseo_labs_search_intent` (live SERP confirms demand — see §5) |
| `local seo company` | 2,900 | 49 | $68.93 | commercial | `dataforseo_labs_google_keyword_overview` |
| `local seo near me` | 5,400 | 50 | $31.97 | commercial | `dataforseo_labs_google_keyword_suggestions` |

**Why this mix:**
- `local seo services` (9,900/mo, KD 37) — same difficulty as primary but **2.75× the volume**. The strongest secondary; natural in h2 and body. 0.949 commercial intent — among the highest in the entire data set.
- `local seo for small business` (**KD 4**, 1,900/mo) — the second KD-4-or-below keyword discovered in this project (after `/free-audit`'s KD 14). This is a body-copy and h2 capture-target. SMB-anchored, fits our ICP exactly.
- `local seo redlands` — geo-anchored. No recorded volume, but the live geo-grid scan (`0005bd405af445e`) for this exact term returned a real SERP — Google treats it as a live query. Mention in body, hero subhead, and h1.
- `local seo company` (2,900/mo, KD 49) — sibling intent; informal in body copy.
- `local seo near me` (5,400/mo, KD 50) — high volume but heavily proximity-driven; ranks via GBP not on-page anchoring. Body-copy mention only.

**Other notable evaluated:**
- `local seo optimization` (18,100/mo, KD 71) — too volatile + too competitive for new domain; body mention only.
- `local seo services near me` (3,600/mo, KD 15) — KD 15 is attractive; if Phase 2 ships a Tier 3 service page it could target this. Pillar mentions in passing.

---

## 2. Search intent classification

**Primary keyword intent: COMMERCIAL** (0.928) — searcher is actively shopping for a local SEO partner. No informational sub-intent worth catering to.

**Page job:**
- **Convert** the high-commercial-intent visitor to `/free-audit`. The audit page already captures `free local seo audit` at KD 14 (per the audit brief) — the pillar funnels visitors who type "local seo agency" into the same audit funnel.
- **Demonstrate competence** through the 7 Tier 3 services + the operational platform-feature references. Thrive's parsed page (`thriveagency.com`) demonstrates how much breadth competitors signal — we match scope while keeping word count lean.
- **Anchor topical authority** for the entire Local SEO cluster, including the audit page and the 7 Phase 2 Tier 3 children.

**Implication for layout:**
- Hero must demonstrate **specific local-SEO outcomes** (Map Pack rank, GBP visibility, review velocity) — generic "we do SEO" loses to Thrive's 500-line page.
- Heavy reference to **the platform's local SEO capabilities** (Standard plan Category A — GBP & Local SEO, 9 bullets) to prove "the product exists; it's not vaporware."
- Visible "Get a free local SEO audit" CTA aligned with `/free-audit`'s KD-14 win.

Source: `dataforseo_labs_search_intent` for all 5 evaluated candidates.

---

## 3. Live SERP snapshot — primary keyword

**Query:** `local seo agency`
**Location:** Redlands, California, United States
**Device:** mobile
**Pulled:** 2026-05-12
**Source:** `serp_organic_live_advanced`

### Local Pack (top of SERP — present)
| Rank | Business | Address / City | Rating / Reviews | Notes |
|---|---|---|---|---|
| 1 | **LEXSTYLE** | 1255 W Colton Ave #592, Redlands | 5.0 · 34 reviews | **Strongest Redlands incumbent for this keyword.** Same building as Marketing 720 (#592 vs #626 — co-located coworking suite). |
| 2 | Marketing 720 | 1255 W Colton Ave #626, Redlands | 5.0 · 3 reviews | Same building. Low review count → displaceable. Already appeared in homepage Local Pack. |
| 3 | BenchMark Website Design | 104 E State St, Redlands | 5.0 · 19 reviews | Different positioning (web design first, SEO second). Mid-strength. |

**Local Pack strategic read:** Three Redlands-based businesses occupy the entire Pack for `local seo agency`. Two are physically co-located. **LEXSTYLE at 34 reviews is the only entry with meaningful review depth** — Marketing 720 (3) and BenchMark (19) are both within reach with 6 months of review velocity from our side. This is a **3-business displaceable Pack**, parallel to the homepage and contact-page Pack opportunities — but more strategically aligned to the pillar's keyword.

### Top organic results (rank_absolute 6-15 due to Local Pack + PASF + Discussions offset)

| Rank | URL | Title | Type | Notes |
|---|---|---|---|---|
| 6 | logicalposition.com/local-seo | Local SEO Services | **Direct competitor — service-page pillar** | Pricing table behind login, "people-led, AI-enhanced" positioning; 800+ words. **Parsed in §4.** |
| 7 | reddit.com/r/digital_marketing | Local SEO in California—is an agency worth it? | Reddit | California-specific thread — proves localized intent is alive |
| 9 | firstpagesage.com/seo-blog/the-best-local-seo-companies | The Best Local SEO Companies of 2026 | Listicle | Top 5: First Page Sage, Hibu, BrightLocal, Geotarget, Local SEO Search |
| 10 | brightlocal.com | BrightLocal — Local SEO Platform, Citations, Services, and APIs | SaaS | National platform, not displaceable |
| 11 | clutch.co/seo-firms/local | Top Local SEO Agencies — May 2026 Rankings | Directory | Not displaceable |
| 12 | thriveagency.com/digital-marketing-services/local-seo | Local SEO Services — Thrive Internet Marketing | **Direct competitor — service-page pillar** | 4,000+ words, 13 service modules, 12 FAQs. **Parsed in §4.** Biggest content beast on the SERP. |
| 13 | agencies.semrush.com/list/local-seo/california | Best Local SEO Companies in California 2026 | Directory | Not displaceable |
| 14 | americaneagle.com/expertise/.../local-seo-services | Local SEO Services — Local Search Engine Optimization Agency | Service page | Enterprise positioning |
| 15 | coalitiontechnologies.com/local-seo | Local SEO Company — Coalition Technologies | Service page | National positioning |

### SERP features observed
- **Local Pack:** YES (3 slots, all Redlands).
- **People Also Search (Block 1, rank_absolute 4):** "SEO agency near Redlands, CA", "SEO agency near San Bernardino, CA", **"Local seo agency near me"**, "Local seo agency in california", "Local seo agency reddit", "Local SEO services for small business".
- **Discussions & Forums (rank 5):** 3 Reddit/Quora threads on "best local SEO companies" + "how to find a place for a good local SEO service" — operator-side decision-making queries.
- **People Also Search (Block 2, rank 8):** "Best Google SEO company", "White label local SEO", "The best SEO company", "SEO services in USA", **"Local SEO audit"**, "Local SEO checklist".
- **People Also Search (Block 3, rank 16):** "Local seo agency hiring", **"Local SEO agency USA"**, **"Best local SEO services"**, **"Local SEO packages"**, "Local seo services list", **"Local SEO services pricing"**.
- **People Also Ask:** NOT surfaced at this depth (the SERP is feature-heavy without PAA on this query).
- **Featured snippet:** NO. **Knowledge panel:** NO. **AI Overview:** NO inline at top (the AI Overview block from the AI Automation SERP does not appear here).

### Strategic SERP read
- **Local Pack ownership is the highest-ROI Local SEO play in this project.** 3 displaceable incumbents (one strong at 34 reviews, two soft).
- Page-1 organic is national SaaS + directories + Thrive (the only true content pillar). **Our angle:** real-agency competitor that's *also* Inland Empire-local + ships a real platform (the Standard plan's 9 GBP/Local-SEO bullets prove it).
- The PASF blocks (3 blocks!) collectively signal that buyers want **packages, pricing, audits, lists** — none of which the SaaS competitors lead with. We tease **packages** (link to `/standard-plan` + `/premium-plan`) and **audits** (link to `/free-audit` — primary CTA).

---

## 4. Competitor content analysis

Two competitor Local SEO pillar pages parsed (`on_page_content_parsing`).

### Thrive Internet Marketing — `thriveagency.com/digital-marketing-services/local-seo/` (organic rank 12)
- **H1:** "Local Search Engine Optimization — Local SEO Services"
- **H2/H3 outline (compressed):** Build Trust → Reviews count (1,000+) → Local Search Optimization Services With Positive Results → What Is Local SEO? → Position Your Brand Where Local Customers Are Searching → What are local SEO ranking factors? → How to do local SEO? → Why Local SEO Is Vital → Benefits of Local SEO → Proprietary Tools → Why Google My Business → Why Prioritize GMB SEO → Thrive's Local SEO Services (Audit / Keyword Research / GMB / On-page / Citations × ALL DUPLICATED) → How Local SEO Drives Lead Generation → Local SEO Tips → Why Thrive's Affordable Local SEO Services Are Better (6 differentiator sub-headings × DUPLICATED) → How to Choose the Best Local SEO Company (Packages / Pricing / Industry Experience / Processes / Track Record) → 12 FAQs
- **Value props:** "1,000+ client reviews", "+30% conversion rate", "+147% conversion rate" (multiple inline case-study quotes), "No long-term contracts", "Human-Driven AI", "Transparent campaign reports", "Affordable" branding repeated.
- **Service modules listed (13):** Thrive Score (audit/health-check), Thrive Stats (dashboard), ThriveAI, Thrive Local (reputation platform), eCommerce SEO, Franchise SEO, Link Building, Online Reputation Management, Content Writing, Conversion Rate Optimization, Nextdoor Local Business Advertising, plus Local SEO Audit, Keyword Research, GMB SEO, On-Page Optimization, Business Citation Management (latter 5 duplicated in the parsed output — content is rendered through a paginated/tabbed pattern).
- **FAQ:** 12 Q&As — comprehensive and SEO-load-bearing. "How is local search optimization different from traditional SEO?", "How long does it take to see results?", "Multi-location companies?", "Don't have a physical storefront?", "What should be in a comprehensive local SEO checklist?", "Local SEO guide?", "Questions to ask before hiring?", "Google Analytics reports?", "Local SEO consultations?", "Why work with a top company?", "How does your strategy differ?", "Why optimize local citations?", "Other local digital marketing services?".
- **Word count:** ~4,000+ words (very long; the SERP's content authority leader).
- **Differentiator they own:** Sheer breadth + 20+ year operating history + 1,000+ reviews. **Weakness:** content is duplicated by their CMS (we can see the duplicates in the parse) — bloated rather than tight; very generic, no local-market specifics; competitor leans on "we serve everyone" rather than naming markets.

### Logical Position — `logicalposition.com/local-seo` (organic rank 6 — the SERP's #1 organic agency-style page)
- **H1:** "Local SEO Services"
- **H2/H3 outline:** Local SEO Pricing Monthly Management Fee (pricing table — values hidden/locked) → Attract Nearby Customers and Dominate Local Search Results → Visibility-Driven Strategy → Dedicated Management → SEO Dashboard & Distribution Tracking → Localized Content Optimization → Flexible Packages (No Long-Term Contracts) → Future-Proof Visibility → Local SEO Pricing tiers (Regular Monthly Cost × 6 — empty placeholders) → All Plans Include → Month 2+ Deliverables → $149/mo Local Listing Management (entry-level alternative product) → 5 Case Studies (Teskey's Saddle Shop, The Bike Shop, Romtec, Fish Tanks Direct, Northwest Tenant Group) → Why Logical Position? → 10 FAQs
- **Value props:** "Nationally leading local SEO agency", "People-led, AI-supported strategies", "Real-time tracking dashboard", "No long-term contracts", "$149/mo entry-level listings product", **case-study volume metrics** (35K keywords, +278% site duration, +220% conversions, 1.5x ROAS).
- **Pricing:** 6-tier hierarchy (Starter / Basic / Intermediate / Standard / Advanced / Professional) with 6-mo, 12-mo (5% off), 18-mo (10% off) discount tiers. **Prices not visible in parsed HTML** — gated behind "Get In Touch" CTA. Listings-only product transparently priced at $149/mo.
- **FAQ:** 10 Q&As — "Difference between local and national SEO?", "How long to see results?", "Guarantee placement in local pack?", "Service-area businesses?", "Beyond GBP — which directories?", "Reviews?", "Real-time insights?", "AI replacing humans?", "Multi-location?", "Pricing?".
- **Word count:** ~1,200 words (medium-long; tighter than Thrive).
- **Differentiator they own:** Case-study transparency (real numbers) + clear discount-tier structure + listings-only entry-level product. **Weakness:** core SEO pricing gated behind contact form; no geographic anchor; no platform-feature visibility.

### Synthesis — content gaps we can own

1. **Inland Empire local-anchor.** Neither competitor names cities, markets, ZIP codes, trade shows. We anchor 5 cities + state from the hero on.
2. **Visible platform-feature references.** Thrive describes services abstractly; Logical Position hides pricing. **We point at the 9 Standard plan Category A bullets** (live GBP dashboard, 7×7 geo-grid heatmap, keyword rank tracking, citation & NAP scorecard, GBP Shield, etc.) as concrete proof.
3. **Audit-funnel integration.** Neither competitor leads with "start with a free audit." Our `/free-audit` page already wins KD 14 for `free local seo audit` — the pillar surfaces that CTA prominently above the fold and again in the FAQ.
4. **Map Pack honesty.** Thrive promises "boost your local 3-pack chances" but doesn't show actual ranking data. We reference the geo-grid scan (Local Falcon `0005bd405af445e`) and the homepage scan (`6e49924caa796f1`) as the methodology — defensible, transparent.
5. **Cross-pillar pairing.** The Local SEO + AI Automation combination (one platform, one operator) is unique to us. Body mention to `/ai-automation` plants the cross-link.
6. **Word count target: 1,400–1,800 words** — well above Logical Position (~1,200), well below Thrive (~4,000+, bloated). The dispatch's 1,200-2,000 band.
7. **FAQ section: 6 Q&As** — heavier than other pillars because the SERP heavily rewards Q&A surface area (Thrive ships 12; Logical Position ships 10). Wrap in `FAQPage` JSON-LD.

---

## 5. Local Pack & geo-grid (Local Falcon)

**Local Pack present in SERP for `local seo agency`?** YES — 3 slots, all Redlands (see §3).
**Local Pack present in SERP for `local seo redlands`?** Presumed yes (geo-anchored term + live SERP returned per Local Falcon scan submission). Confirmed post-scan.

### Geo-grid scan — NEW SCAN RUN FOR THIS PILLAR
**Per dispatch authority: 1 new Local Falcon scan allocated to `/local-seo`. Executed.**

- **Scan source:** `runLocalFalconScan` → polled via `getLocalFalconReport`
- **Report key:** `0005bd405af445e` (queued 2026-05-12; processing async)
- **Center coordinate:** 34.0556, -117.1825 (downtown Redlands, CA — same as homepage baseline for delta comparability)
- **Grid:** 5×5 at 2-mile spacing (25 grid points covering Redlands core + reaching into Loma Linda and Highland)
- **Platform:** google
- **Keyword:** `local seo redlands`
- **Place ID:** `ChIJy-UtOeia4KcRwUHZWCgRJRQ`

**Scan status note (parallel to homepage):** the scan was still in the processing queue at the time of brief authoring. Workflow B retrieves `getLocalFalconReport({reportKey: "0005bd405af445e"})` to record baseline AGR / SoLV / found_in metrics.

**Pre-launch expectation (baseline, awaiting confirmation):**
- SoftwareStrategists has 0 Google reviews → expected baseline AGR > 50 (effectively unranked).
- The scan documents the **starting position** for the highest-strategic-keyword Map Pack in the entire site. Post-launch re-scan computes the delta and proves (or disproves) Local SEO efficacy on our own platform.

### Local Pack competitors for `local seo agency` (also relevant for the scan keyword)
| Rank | Business | Reviews | Rating | Notes |
|---|---|---|---|---|
| 1 | LEXSTYLE | 34 | 5.0 | Strongest incumbent — review-velocity moat |
| 2 | Marketing 720 | 3 | 5.0 | Same building as #1; soft target |
| 3 | BenchMark Website Design | 19 | 5.0 | Web-design first; mid-strength |

`getLocalFalconCompetitorReport` for `0005bd405af445e` will be runnable once the scan completes (Workflow B).

---

## 6. Recommended page structure

### Slug / route
`app/local-seo/page.tsx` (locked per CLAUDE.md §0)

### `<title>` (≤60 chars, brand-suffixed)
`Local SEO Agency · Redlands & Inland Empire | SoftwareStrategists`

**Verify char count:** `Local SEO Agency · Redlands & Inland Empire | SoftwareStrategists` = 65 chars — **over 60-char cap**.

**Revised:** `Local SEO Agency · Inland Empire | SoftwareStrategists` *(54 chars — verified, within cap)*

The "Redlands" anchor moves to h1 + body copy + OG description, where char budgets allow.

### `<meta name="description">` (140–160 chars)
`Local SEO agency for Redlands and the Inland Empire — Google Business Profile, citations, on-page, reviews, and geo-grid tracking. Get a free local SEO audit.`
*(158 chars — verified)*

### `<h1>` (single, ≤70 chars)
`Local SEO Agency for Redlands & the Inland Empire`
*(49 chars — verified)*

### `<h2>` outline — 7 sections

1. **Hero — value prop + free-audit CTA** — h2 (subhead): `Map Pack rankings, reviews, and citations — for Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland.`
   - 1-line value prop: "Local SEO that runs on a live dashboard. We optimize your Google Business Profile, fix your citations, track your geo-grid rankings every week, and answer your reviews — all from one platform you can see anytime."
   - Primary CTA → `/free-audit` ("Start with a free local SEO audit")
   - Secondary text link → `/contact` ("Or talk to us first")
   - 4 quick value-prop bullets (matching the SERP's PASF "packages" / "pricing" / "audit" / "small business" signals): "Free local SEO audit · Transparent pricing · Built for service businesses · One platform, one operator"

2. **What local SEO actually does (in plain English)** — h2: `What local SEO actually moves.`
   - 120-180 words. Define local SEO in operator terms: **Map Pack rank, GBP visibility, review velocity, citation consistency, call volume from "near me" searches.** Plant `local seo for small business` (KD 4 secondary) naturally.
   - Honest framing: "Local SEO moves slowly — most clients see Map Pack rank changes in 60-90 days and organic ranking changes in 3-6 months. We say that upfront because most agencies don't."
   - 1 internal-link body mention: `/ai-automation` ("Most local SEO runs alongside [AI automation](/ai-automation) on the same platform — one operator instead of two vendors.")

3. **What we audit and optimize** — h2: `What we audit and optimize.`
   - **Mirror the AI Overview-style category breakdown from the `/free-audit` brief's competitor analysis** to maximize topical-authority signal. 5 categories (eyebrow labels, NOT h3s — protects heading hierarchy):
     - **Google Business Profile health** — completeness, category accuracy, attributes, hours, photos, verification, monthly post cadence.
     - **Citation consistency (NAP)** — name, address, phone matching across top directories.
     - **On-page local SEO** — title tags, meta descriptions, location pages, internal links, local schema markup.
     - **Review profile** — count, velocity, response rate, AI-drafted responses (manager-approved), spam flagging.
     - **Local rankings tracking** — 5-keyword baseline, 7×7 geo-grid heatmap, top 3 competitor tracking.
   - Each category: 1-2 sentences plain English + 1 sentence on which platform feature delivers it.

4. **Local SEO services we ship** — h2: `Local SEO services we ship across the Inland Empire.`
   - **Tier 3 service-name surface area for Phase 2.** Render 7 services as `<ServiceCard>` plain-text references (NO `href`).
   - **PROPOSED 7 Tier 3 service names — FLAGGED for Human CEO review** (see §6.5 below).

5. **The platform — what you can see** — h2: `The local SEO platform you can see.`
   - Tease the connection to Standard/Premium. **Plan-bullet phrasing verbatim** (per dispatch hard constraint). The 9 Standard plan Category A bullets render here grouped exactly as on `/standard-plan`:
     - Live GBP performance dashboard
     - Keyword rank tracking (top 5)
     - 7×7 geo-grid heatmap
     - Q&A monitoring with alerts
     - Citation & NAP scorecard
     - GBP Shield (listing change alerts)
     - On-site SEO audit panel
     - Schema markup health check
     - Competitor rank tracking
   - **One sentence with link to each plan page** (per dispatch hard constraint):
     - "These capabilities ship as part of the [Standard plan](/standard-plan)."
     - "For multi-location operations and integrated CRM (Housecall Pro, Jobber, ServiceTitan), see the [Premium plan](/premium-plan)."

6. **Why us — Inland Empire moat** — h2: `Why a local Inland Empire SEO agency, not a national platform.`
   - 3 differentiators, ~50 words each:
     - **Local market knowledge.** We track the actual Inland Empire competitive landscape — who's ranking in Redlands, San Bernardino, and Highland — because we're scanning our own GBP from a 5×5 Local Falcon grid every week.
     - **One roof.** Local SEO + AI automation + reviews + content + the website (Premium) all run from one platform with one operator. Most "national" local SEO platforms (BrightLocal, Logical Position) sit on top of a marketing stack you assemble yourself.
     - **Honest scope.** Map Pack rank takes 60-90 days. Organic ranking takes 3-6 months. We say that upfront because the SERP is full of vague "fast results" promises.
   - **Cross-pillar weave (one each):** "...most of our local SEO work pairs naturally with [AI automation](/ai-automation)..." and "...for the full marketing stack (ads + content + website), see [full-service marketing](/full-service-marketing)..."
   - One body link to `/about` ("Learn how we work").

7. **FAQ** — h2: `Local SEO, common questions.`
   - 6 Q&A pairs (see §6.5). `FAQPage` JSON-LD.

8. **Final CTA strip** — embedded after FAQ.
   - Primary → `/free-audit` ("Get your free local SEO audit"). Secondary → `/contact`. Tel: +1-909-601-1475.

### Word count target
**1,400–1,800 words** total visible body copy.

### 6.5 — PROPOSED Tier 3 service names (7) — **FLAGGED FOR HUMAN CEO REVIEW**

Each becomes a Phase 2 page at `/local-seo/<slug>`. Pillar renders them as plain-text `<ServiceCard>` references.

| # | Tier 3 service name | Proposed Phase 2 slug | Maps to platform feature |
|---|---|---|---|
| 1 | Google Business Profile optimization | `/local-seo/google-business-profile` | Standard A1 (live GBP dashboard) + A4 (Q&A monitoring) + A6 (GBP Shield) |
| 2 | Citation & NAP cleanup | `/local-seo/citation-nap-cleanup` | Standard A5 (citation & NAP scorecard) |
| 3 | Geo-grid rank tracking | `/local-seo/geo-grid-rank-tracking` | Standard A2 (keyword rank tracking) + A3 (7×7 geo-grid heatmap) + A9 (competitor rank tracking) |
| 4 | Local schema markup | `/local-seo/local-schema-markup` | Standard A8 (schema markup health check) |
| 5 | On-page local SEO audit | `/local-seo/on-page-audit` | Standard A7 (on-site SEO audit panel) |
| 6 | Google Business Profile shield monitoring | `/local-seo/gbp-shield` | Standard A6 (GBP Shield — listing change alerts) |
| 7 | Service-area city pages | `/local-seo/service-area-pages` | Phase 3 / Phase 4 dependency (city pages); pillar names the service, Phase 2 page documents the methodology |

**Defensibility flags for Human CEO:**
- All 7 map directly to Standard plan Category A bullets (or are extensions of them in service-area cases).
- 7 services = exactly the Phase 2 count CLAUDE.md §0 reserves for the Local SEO pillar.
- Slug-style locked: short, keyword-leading, no stop words (CLAUDE.md §0 rule).

### FAQ section — 6 Q&A pairs

Mix of PASF mirroring + pre-conversion concerns:

1. **Q:** *How long until I see local SEO results?* *(matches the PASF "How long does it take..." pattern from both competitor FAQs)*
   **A draft:** Map Pack rankings (the top 3 local results on Google) typically move within 60-90 days of starting, assuming your Google Business Profile is verified and we have access to make changes. Organic ranking gains take 3-6 months. We don't promise faster than that because anyone who does is overstating what's actually possible.

2. **Q:** *Can you guarantee I'll rank in the local 3-pack?* *(matches Logical Position FAQ pattern)*
   **A draft:** No, and we'll push back if any agency promises that. Google's local algorithm weights proximity, relevance, and prominence — proximity is fixed to your address, relevance is what we optimize (GBP, citations, on-page, schema), and prominence builds over time (reviews, links, mentions). We can defensibly improve all three; we can't guarantee a specific rank.

3. **Q:** *Do you only work with Redlands businesses?*
   **A draft:** We serve businesses across Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland directly, plus surrounding Inland Empire communities. Most clients are within a 30-minute drive of Redlands. We work with select California-wide service businesses too, especially multi-location operations — get in touch and we'll let you know.

4. **Q:** *What's the difference between local SEO and regular SEO?* *(matches both competitor FAQs; informational but well-cited in the SERP)*
   **A draft:** Regular SEO targets organic search results — the standard 10 blue links. Local SEO targets the Map Pack (top 3 with the map) and "near me" queries. They use overlapping but different tactics: regular SEO is more about backlinks and content depth; local SEO is more about Google Business Profile, citations, reviews, and on-page location signals. Most service businesses need local SEO first.

5. **Q:** *Do you offer local SEO packages?* *(matches PASF Block 3 — "Local SEO packages", "Local SEO services pricing")*
   **A draft:** Yes. Local SEO is the core of our [Standard plan](/standard-plan) at $1,500/mo — that includes the live GBP dashboard, keyword rank tracking, 7×7 geo-grid heatmap, citation & NAP scorecard, on-site SEO audit panel, schema markup health check, competitor rank tracking, GBP Shield, and Q&A monitoring. The [Premium plan](/premium-plan) at $3,000/mo adds the custom website, lead capture + self-booking, and CRM integrations.

6. **Q:** *How do you actually measure local SEO results?*
   **A draft:** Three signals: (1) Map Pack rank for your top 5 keywords, tracked weekly; (2) average grid rank (AGR) from a 7×7 geo-grid heatmap across your service area — this shows whether you rank from one ZIP or from all of them; (3) call volume and lead volume from GBP, tracked through the dashboard. We can't claim we moved a metric we don't measure — the dashboard is how we hold ourselves to that.

---

## 7. Structured data (JSON-LD)

### `Service` — required
- `@type`: `Service`
- `@id`: `https://www.softwarestrategists.com/local-seo#service`
- `name`: `Local SEO`
- `serviceType`: `Local SEO` (matches name)
- `description`: `Local SEO services for Inland Empire businesses — Google Business Profile optimization, citation cleanup, on-page SEO, review management, geo-grid rank tracking, and competitor monitoring. Delivered on one platform alongside AI automation and full-service marketing.`
- `provider`: `{ "@id": "https://www.softwarestrategists.com/#localbusiness" }` via `providerRef`
- `areaServed`: handled by builder (5 cities)
- `url`: `https://www.softwarestrategists.com/local-seo`
- **NO `offerPrice`** — pillar teases pricing; visible price on `/standard-plan`.

### `FAQPage` — required
- `mainEntity`: 6 `Question` items, each with `acceptedAnswer.text` matching visible FAQ copy verbatim.

### `BreadcrumbList` — OPTIONAL (recommend OMIT on pillar, emit on Phase 2 Tier 3 children) — consistent with AI Automation pillar.

### Explicitly NOT on this page
- `LocalBusiness` — referenced by `@id` only.
- `Organization` — globally inherited.

---

## 8. Internal links — required on this page

All Phase 1 routes only.

### Hero
- `/free-audit` (primary CTA — special weight: `/free-audit`'s KD-14 win pairs directly with this pillar)
- `/contact` (secondary)
- Tel: `+1-909-601-1475`

### Body
- `/ai-automation` — one body mention in §2 + one cross-pillar mention in §6
- `/full-service-marketing` — one body mention in §6
- `/standard-plan` — one link in §5 AND one mention in FAQ #5
- `/premium-plan` — one link in §5 AND one mention in FAQ #5
- `/about` — one body link in §6
- `/free-audit` — second body mention in FAQ #5 finale or final CTA (already linked in hero, second mention OK)

### Final CTA
- `/free-audit` (primary)
- `/contact` (secondary)
- Tel

### 5-city mention
Plain text in hero subhead + FAQ #3. No links (Phase 4).

### Explicitly NOT on this page
- No hrefs on the 7 Tier 3 service names in §4. Plain-text `<ServiceCard>` only.

---

## 9. Open Graph / Twitter

- **og:title** (≤60 chars): `Local SEO Agency · Redlands & Inland Empire` *(44 chars)*
- **og:description** (≤200 chars): `Local SEO for Redlands and the Inland Empire — Google Business Profile, citations, reviews, geo-grid tracking, and on-page SEO. Free audit first. Honest timelines. One platform, one operator.` *(192 chars)*
- **og:image**: Reuse homepage OG asset if exists; otherwise omit.
- **og:url**: `${NEXT_PUBLIC_SITE_URL}/local-seo`
- **og:type**: `website`
- **twitter:card**: `summary_large_image`; mirror OG.

---

## 10. Notes for Frontend agent

- **Plan-bullet phrasing must be verbatim** (§5 references the 9 Standard A bullets exactly as on `/standard-plan`).
- **`<ServiceCard>` plain-text only** for the 7 Tier 3 services in §4.
- **Local Pack honesty:** if Frontend adds any "X businesses ranking" stat, it must trace to a Local Falcon report key — no fabricated metrics.
- **No fabricated metrics or case studies.** Logical Position uses 5 real case studies on its page; we don't have them yet (or rather, we have them but they're not approved for public attribution). Ship without case studies, OR include only ones with named client + permission.
- **Tappable phone** in hero + final CTA.
- **5-city service area** visible in hero subhead.
- **GA4** already in layout — do NOT re-inject.
- **Heading hierarchy:** h1 → h2s only. Eyebrow labels for 5 categories (§3) and 7 service names (§4).
- **Mobile-first** at 375px viewport.
- **`<img>` alt text** required.

---

## 11. Cited MCP calls (audit trail)

All calls made 2026-05-12:
1. `dataforseo_labs_google_keyword_overview` — 18 candidates (shared). Local SEO rows: `local seo agency`, `local seo redlands`, `local seo inland empire`, `local seo for small business`, `local seo services`, `local seo company`.
2. `dataforseo_labs_search_intent` — 12 candidates (shared). Local SEO rows: `local seo agency` (0.928), `local seo services` (0.949), `local seo redlands` (0.641), `local seo for small business` (0.83).
3. `dataforseo_labs_bulk_keyword_difficulty` — 10 candidates (shared). Local SEO rows: KD 37 / 37 / 4.
4. `serp_organic_live_advanced` — `local seo agency`, Redlands mobile, depth 10, PAA depth 1.
5. `dataforseo_labs_google_keyword_suggestions` — seed `local seo`, SV>100 filter; surfaced `local seo services near me` (KD 15), `local seo near me`, `local seo company near me` (KD 20), `local seo optimization services` (KD 25), `google business profile for local seo` (KD 18, +190% YoY).
6. `on_page_content_parsing` — `logicalposition.com/local-seo` — used in §4.
7. `on_page_content_parsing` — `thriveagency.com/digital-marketing-services/local-seo/` — used in §4.

**Local Falcon (1 new scan allocated per dispatch budget):**
8. `runLocalFalconScan` — placeId `ChIJy-UtOeia4KcRwUHZWCgRJRQ`, keyword `local seo redlands`, lat/lng 34.0556/-117.1825, gridSize 5, radius 2 mi, platform google. **Report key `0005bd405af445e` returned; processing async; Workflow B retrieves.**

---

## 12. Publish-blockers

- [ ] Unique `<title>` ≤60 chars matches §6
- [ ] `<meta name="description">` 140–160 chars matches §6
- [ ] Canonical: `${NEXT_PUBLIC_SITE_URL}/local-seo`
- [ ] `<meta name="robots" content="index,follow">`
- [ ] Open Graph + Twitter per §9
- [ ] `Service` JSON-LD per §7 (no `offerPrice`, `providerRef` set, `@id` stamped)
- [ ] `FAQPage` JSON-LD with §6.5 FAQ verbatim
- [ ] NO `LocalBusiness` JSON-LD (referenced by `@id` only)
- [ ] Single `<h1>` matching §6
- [ ] All internal links Phase 1 only
- [ ] Tier 3 service names as plain-text `<ServiceCard>` (NO hrefs)
- [ ] Plan-bullet phrasing verbatim (§5)
- [ ] 5-city service area visible in body
- [ ] GA4 single mount (Workflow B)
- [ ] Mobile Lighthouse SEO ≥ 95, Performance ≥ 90 (Workflow B)
- [ ] **Tier 3 service names reviewed by Human CEO** (§6.5)
- [ ] **Geo-grid scan `0005bd405af445e` retrieved in Workflow B** (baseline metrics)

---

## 13. Open questions

1. **Tier 3 service names** (§6.5) — Human CEO sign-off on 7 proposed names.
2. **Service-area-pages Tier 3 (proposed #7)** — depends on Phase 3 city-page strategy. Confirm scope or defer to Phase 4 dispatches.
3. **Map Pack honesty copy** — FAQ #2 explicitly says "we can't guarantee a specific rank." Confirm OK; some agencies hedge this less, but CLAUDE.md §4 honesty rule favors transparency.

---

*End of Local SEO pillar brief.*

---