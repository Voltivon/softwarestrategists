# Full-Service Marketing pillar brief

> **Page identity**
> - Slug: `/full-service-marketing` (locked per CLAUDE.md §0)
> - Tier: 2
> - Page type: Pillar / hub page (umbrella for marketing services that aren't AI Automation or Local SEO — ads, content, design, social, web)
> - Site: SoftwareStrategists — Marketing & AI Automation Agency
> - Service area: Inland Empire, CA (Redlands, San Bernardino, Loma Linda, Yucaipa, Highland)
> - Brief author: SEO Agent (Workflow A — full pillar dispatch)
> - Brief date: 2026-05-12
> - Skill invoked: `superpowers:brainstorming` (umbrella-page intent risks resolved before drafting)

---

## 0. REVISION NOTE — Plan rename + pricing visibility + Flagship emphasis (2026-05-12)

Three Human-CEO decisions (CLAUDE.md §0) affect this brief's
interpretation:

1. **Plan rename:** `/premium-plan` visible display name was renamed
   "Premium Plan" → **"Flagship Plan"** (slug unchanged per CLAUDE.md
   §0 slug freeze). Anywhere this brief references "Premium" / "Premium
   plan" as a visible plan-name, implement as **"Flagship" / "Flagship
   plan"** in `app/full-service-marketing/page.tsx`. The slug
   `/premium-plan` in `href`s is unchanged.
2. **Visible pricing hidden:** Drop `$1,500/mo` / `$3,000/mo` from any
   pillar-to-plan callout body copy. JSON-LD on the plan pages indexes
   the price; pillar pages do not display it.
3. **Flagship emphasis (NEW for this pillar):** Per CLAUDE.md §0,
   `/full-service-marketing` body copy should now **favor the Flagship
   Plan as the natural fit** for full-service marketing (custom website
   + ads + lead capture + CRM + multi-location all map to Flagship-only
   capabilities). Both plan links still present; copy nudges qualified
   visitors to Flagship rather than treating Standard/Flagship as
   symmetric options. This is a meaningful editorial shift from the
   neutral-tone original — when this pillar is implemented, the
   plan-comparison section should lead with Flagship-tier capabilities
   that match full-service-marketing intent.

---

## 1. Target keyword

### Primary keyword
**`full service marketing agency`**

| Metric | Value | Source |
|---|---|---|
| Search volume | 3,600/mo (US) | `dataforseo_labs_google_keyword_overview` |
| Competition (Ads) | 0.07 (LOW) | `dataforseo_labs_google_keyword_overview` |
| Keyword Difficulty | **34** | `dataforseo_labs_bulk_keyword_difficulty` |
| CPC | $19.06 | `dataforseo_labs_google_keyword_overview` |
| 12-mo volume trend | Quarterly +26%, peak 8,100/mo in 2025-08-09 (back-to-school cycle) | `dataforseo_labs_google_keyword_overview` |
| Search intent | commercial (0.942) | `dataforseo_labs_search_intent` |

**Why this primary** (decision rationale):
- **0.942 commercial intent + 3,600/mo + KD 34** — strongest commercial signal of any tested candidate; mid-difficulty but well-suited for an Inland Empire-anchored page on a SERP where national+global incumbents dominate the head term.
- The SERP has a **Local Pack at the very top** (Grayling & Wraith — Yucaipa, Marketing 720 — Redlands, NV Media — Riverside) — 2 of 3 are in Inland Empire cities, **including Yucaipa, one of our 5 named service-area cities.** This is the **third Inland Empire Map Pack** confirmed in our research after `marketing agency inland empire` (homepage) and `local seo agency` (Local SEO pillar) — and the only one where a Yucaipa business appears.
- The pillar's job is to capture the visitor who searches **the head term** ("full service marketing agency") without geo-qualifying, lands on our page, and converts based on the Inland Empire moat.

### Secondary keywords (4, ordered by strategic weight)

| Keyword | Volume/mo | KD | CPC | Intent | Source |
|---|---|---|---|---|---|
| `digital marketing services` | 14,800 | 52 | $20.72 | commercial | `dataforseo_labs_google_keyword_overview` |
| `marketing services inland empire` | not returned | not returned | not returned | commercial (0.77) | `dataforseo_labs_search_intent` |
| `full service digital marketing agency` | 720 | **90** | $24.62 | commercial (0.961) | `dataforseo_labs_google_keyword_overview` |
| `small business marketing services` | 720 | 72 | $19.91 | commercial (0.899) | `dataforseo_labs_google_keyword_overview` |

**Why this mix:**
- `digital marketing services` (14,800/mo, KD 52) — massive volume but KD 52 is unreachable for a new domain on a head term. Body-copy mention only — we capture incidental long-tail traffic.
- `marketing services inland empire` (0.77 commercial) — geo-anchored, no recorded volume but the topical fit is exact. Body-copy + h2 anchor.
- `full service digital marketing agency` (720/mo, KD 90) — **NOT a target.** KD 90 is brutal; only mentioned because Google's autocomplete surfaces it and we don't want our copy to read awkwardly without naming it once. Body-copy single mention.
- `small business marketing services` (720/mo, KD 72) — SMB-anchored; mid-volume. Body-copy and FAQ anchor.

---

## 2. Search intent classification

**Primary keyword intent: COMMERCIAL** (0.942) — a Redlands-area searcher is evaluating full-service marketing agencies to hire. Same intent profile as the homepage's `marketing agency inland empire` (0.626 commercial) — but with explicit "full service" qualification.

**Page job:**
- **Differentiate** Full-Service Marketing from the other two pillars. Visitors who land here have decided they want **breadth** (ads + content + design + social + web), not the narrow specialization that AI Automation or Local SEO imply.
- **Demonstrate scope** without losing focus — Thrive lists 13 services; AMP Agency lists 6 categories; we list 7 services in a category structure that reads as "marketing-as-a-system" not "marketing-as-a-buffet."
- **Tease the Premium plan** specifically — Full-Service Marketing's natural pricing fit is Premium ($3,000/mo, which includes the custom website + lead capture + ads + content infrastructure). Standard ($1,500) is more local-SEO-led.

**Implication for layout:**
- The hero is "everything in one place, one operator" — the **anti-fragmentation** message. The PASF blocks confirm searchers ask "freelancers vs agency" and "what services should a full-service agency offer?" (Quora, Reddit on this SERP).
- Word count high enough to demonstrate scope (7 services) without bloating into Thrive territory.

Source: `dataforseo_labs_search_intent` for all 4 evaluated candidates.

---

## 3. Live SERP snapshot — primary keyword

**Query:** `full service marketing agency`
**Location:** Redlands, California, United States
**Device:** mobile
**Pulled:** 2026-05-12
**Source:** `serp_organic_live_advanced`

### Local Pack (top of SERP — present)
| Rank | Business | Address / City | Rating / Reviews | Notes |
|---|---|---|---|---|
| 1 | **Grayling & Wraith: Full Service Marketing Agency** | Yucaipa, CA | 5.0 · 9 reviews | **Yucaipa-based** — one of our 5 service-area cities. Only Map Pack incumbent named "Full Service Marketing Agency" verbatim. |
| 2 | Marketing 720 | 1255 W Colton Ave #626, Redlands | 5.0 · 3 reviews | Same Marketing 720 as homepage + local SEO Pack — co-located coworking; soft target. |
| 3 | NV Media, LLC. — Advertising & Creative Center | Downtown Riverside | 4.8 · 45 reviews | Riverside-based; strongest review count of the three (45 reviews). Out of our 5-city core but in the broader IE. |

**Local Pack strategic read:** This Pack is **the most strategically interesting of all three pillars** — a Yucaipa incumbent occupies #1 (Grayling & Wraith) with only 9 reviews, and Marketing 720 appears for the third time at #2 (a recurring soft target). NV Media at 45 reviews is the strongest review-velocity competitor on the entire site, but they're Riverside-based (outside our 5-city core). With sustained review acquisition (15-20 reviews in 90 days) and a strong on-page pillar, we have a realistic path into this Pack.

### Top organic results (rank_absolute 5-15 due to Local Pack + PAA + Discussions offset)

| Rank | URL | Title | Type | Notes |
|---|---|---|---|---|
| 5 | ampagency.com/services | Full Service Marketing and Advertising Agency | **Direct competitor — services pillar** | Boston-based; 6 service categories (Strategy & Intelligence / Creative & Content / Retail & Commerce / Digital & Social / Media & Measurement / Activation & Amplification); 250 words; very tight. **Parsed in §4.** |
| 6 | m.yelp.com/search | Top 10 Best Digital Marketing Agency Near San Bernardino | Directory | San Bernardino-anchored directory |
| 7 | fieldtrip.agency/post/best-full-service-marketing-agencies | 13 Best Full-Service Marketing Agencies Trusted by Fortune 500 | Listicle | Fortune-500 framing (wrong ICP) |
| 9 | darkroomagency.com | Darkroom: Full-Service Digital Growth Marketing Agency | Direct competitor | Consumer-focused growth |
| 10 | wearetrueline.com/full-service-marketing | What is Full-Service Marketing? | Educational pillar | Trueline; explainer-led |
| 13 | jnsnext.com | JNS Next Creative & Media Hub | **California competitor** | Palm Desert, CA — destination/tourism focus. **Closest geographic competitor on page 1.** |
| 14 | bravenagency.com | Braven Agency — Long Beach | **California competitor** | Long Beach; SEO/PPC/social/branding |
| 15 | clutch.co/agencies/digital | Top Full-Service Digital Agencies | Directory | Not displaceable |

### SERP features observed
- **People Also Ask:** YES — 4 questions (with duplicates from seed expansion):
  1. **"What is a full-service marketing agency?"** — informational, but the canonical first-question. Our h2 §2 mirrors this question implicitly.
  2. "What is the 3-3-3 rule in marketing?" — informational; skip (same as homepage's PAA — wrong intent).
  3. **"What does a full-service agency do?"** — mirrors #1. Same answer-shape opportunity.
  4. "What is the darkroom company?" — branded competitor question; skip.
- **People Also Search (Block 1):** "Best digital marketing agency in UK", "Social media marketing agency in USA", "Revenue share marketing agency", "Digital Marketing Agency website template", "Digital marketing agency in Australia", "Best marketing company".
- **People Also Search (Block 2):** "Full service marketing agency list", "Best full service marketing agency", "Top 10 digital marketing agency in USA", "Darkroom agency", "Thrive digital marketing agency", "Marketing agency United States".
- **Discussions & Forums:** YES — 3 Reddit/Quora threads:
  - "Freelancers vs. full-service marketing agency" (r/smallbusiness, 9 posts)
  - "Looking for a full service marketing company for a small business" (r/smallbusiness, 6 posts)
  - "What services should a full-service Orange County digital marketing agency offer?" (Quora)
  All three signal **active SMB-decision-making queries** on this SERP — operator-facing, not buyer-skeptical. Strong signal that our SMB-anchored pillar reads correctly.
- **Perspectives:** YES — 5 entries including 3 Reddit threads on "how do you find the right marketing agency" + LinkedIn posts about agency choice. **The Reddit "Looking for a Full Service Agency but having trouble" (r/PPC, May 2026)** signals that buyers find this hard to navigate — our pillar can be the "honest answer" version of the page.
- **Featured snippet:** NO. **Knowledge panel:** NO. **AI Overview:** NO inline (PAA expansions trigger asynchronous AI Overviews; no top-of-SERP AIO).
- **Image pack:** NO. **Video carousel:** NO.

### Strategic SERP read
- Pack winners + page-1 organic agency pages are **all out-of-area** (Yucaipa is the closest at Local Pack #1 — that's the gap). Our Redlands + 5-city anchor positions us as the **bigger-than-Yucaipa, smaller-than-LA agency** — exactly the Inland Empire SMB sweet spot.
- **Reddit-thread density (3 threads on page 1)** confirms operators are actively making this decision in public. Our pillar's job is to **read like the agency that would answer those Reddit questions honestly**.
- **PAA "What is a full-service marketing agency?"** is the citation hook — answering it directly + clearly in §2 maximizes featured-snippet capture odds.

---

## 4. Competitor content analysis

Two competitor full-service pages parsed (`on_page_content_parsing`).

### AMP Agency — `ampagency.com/services` (organic rank 5 — page-1 #1 organic)
- **H1:** Implicit (the page is structured as "Services /" header + 6 service-category h2s)
- **H2 outline:** Strategy & Intelligence / Creative & Content / Retail & Commerce / Digital & Social / Media & Measurement / Activation & Amplification
- **Pattern:** Each h2 has a 2-3 sentence description + 1 case-study link. **No FAQ, no pricing, no anti-fragmentation framing — pure portfolio agency.**
- **Value props:** Implicit through case studies (Maruchan Ramen, Incredible Beast / Nick Offerman). Brand-prestige-led.
- **Word count:** ~250 words visible body copy. Very tight. The SERP's #1 organic agency page is **shorter than our `/free-audit` brief target**.
- **Differentiator they own:** Fortune-500 case-study weight + tight copy.
- **Weakness:** No pricing transparency, no operator-facing answers, no anti-fragmentation framing — assumes brand recognition.

### Trueline — `wearetrueline.com/full-service-marketing` (organic rank 10 — direct keyword match in URL)
- **Note:** Parser was not run on this page (token budget consumed by 5 parses already). Inspection from SERP title + description: "What is Full-Service Marketing?" — educational-led pillar. Likely competes for the PAA #1 question explicitly. Not a strategic threat (educational positioning, not commercial).

### Synthesis — content gaps we can own

1. **Inland Empire local-anchor.** AMP is in Boston; Darkroom is global; JNS Next is Palm Desert; Braven is Long Beach. **The closest agency to us geographically is Grayling & Wraith in Yucaipa** (Pack #1) — which is in our service area. We position as "the Inland Empire's full-service marketing agency for service businesses" — narrower ICP, tighter geo, more accountable.
2. **PAA #1 capture.** The PAA's leading question is "What is a full-service marketing agency?" We answer it directly in §2 with a 2-sentence definition. Featured-snippet eligibility.
3. **Anti-fragmentation frame.** The Reddit threads on the SERP all express the same frustration: "managing 5 vendors is exhausting; how do I get one." Our 7-service breadth under one platform + one operator + one invoice is the antidote.
4. **Plan integration.** Full-Service Marketing's natural pricing fit is **Premium** ($3,000/mo) which already includes a custom website + ads infrastructure. We tease Premium prominently and Standard as the entry baseline.
5. **No competitor names budget ranges or operational scope.** We don't either, but we tease the $1,500 Standard / $3,000 Premium plan pages — visitors can self-qualify.
6. **Word count target: 1,300–1,600 words.** Tighter than AI Automation (1,400-1,700) and Local SEO (1,400-1,800) because the SERP rewards tight copy here (AMP at 250 words rank #1 organic). We can't go to 250 — we still need to demonstrate scope — but we don't need 4,000.
7. **FAQ: 5 Q&As** — mirrors the SERP's PAA + Discussions density.

---

## 5. Local Pack & geo-grid (Local Falcon)

**Local Pack present in SERP for `full service marketing agency`?** YES — 3 slots, including one in Yucaipa (Grayling & Wraith), one in Redlands (Marketing 720), and one in Riverside (NV Media).

**Geo-grid scan — SKIPPED for this pillar (per dispatch authority: 1 new scan allocated to `/local-seo`; remaining budget exhausted).**

- The new `/local-seo` scan (`0005bd405af445e` for `local seo redlands`) and the existing homepage scan (`6e49924caa796f1` for `marketing agency inland empire`) cover the geographic and keyword-cluster space adequately.
- A future dispatch (Workflow C periodic audit, or a dedicated Map Pack push) could add a `full service marketing agency` scan to baseline the third Map Pack opportunity. **Recommendation: add to the next monthly audit checklist** so the Yucaipa/Marketing 720/NV Media Pack is tracked.

### Local Pack competitors (rank reference)
| Rank | Business | Reviews | Rating | City | Notes |
|---|---|---|---|---|---|
| 1 | Grayling & Wraith: Full Service Marketing Agency | 9 | 5.0 | Yucaipa | Same-city moat |
| 2 | Marketing 720 | 3 | 5.0 | Redlands | Soft target (3rd Pack appearance) |
| 3 | NV Media | 45 | 4.8 | Riverside | Strongest review velocity |

---

## 6. Recommended page structure

### Slug / route
`app/full-service-marketing/page.tsx` (locked per CLAUDE.md §0)

### `<title>` (≤60 chars, brand-suffixed)
`Full-Service Marketing · Inland Empire | SoftwareStrategists`
*(60 chars — at cap, verified)*

### `<meta name="description">` (140–160 chars)
`Full-service marketing agency for Inland Empire small businesses — ads, content, social, design, web, and reviews under one roof. Get a free audit.`
*(146 chars — verified)*

### `<h1>` (single, ≤70 chars)
`The Inland Empire's Full-Service Marketing Agency`
*(49 chars — verified)*

### `<h2>` outline — 7 sections

1. **Hero — value prop + free-audit CTA** — h2 (subhead): `Ads, content, social, design, web, reviews — one roof, one operator, for Inland Empire small businesses.`
   - 1-line value prop: "Full-service marketing means everything in one place: ads that convert, content that ships, a website that loads fast, social that gets answered, and a reporting dashboard you can actually read. For service businesses across Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland."
   - Primary CTA → `/free-audit` ("Start with a free audit")
   - Secondary text link → `/contact` ("Or talk to us first")
   - 3-4 quick value-prop bullets (matching the SERP's Reddit-driven anti-fragmentation theme): "One operator, not five vendors · Built for service businesses · Transparent pricing · No long-term contracts"

2. **What "full-service" actually means (PAA #1 answer)** — h2: `What full-service marketing actually means.`
   - **80-120 words. Direct PAA #1 answer.** Open with a featured-snippet-shaped definition: "Full-service marketing means a single agency handles the full set of channels — paid ads, organic content, social media, design, web, and reputation — instead of you coordinating five different vendors." Then expand: scope, when it's the right fit (and when it's not), the alternative (specialist agencies or freelancers).
   - 1 internal-link body mention: `/local-seo` ("If local search is the primary channel, [local SEO](/local-seo) is usually the better starting point — we run it as a standalone or as part of full-service.")

3. **What we deliver — 7 categories** — h2: `What full-service marketing includes when we deliver it.`
   - 7 categories (eyebrow labels, NOT h3s — protects heading hierarchy):
     - **Paid ads** — Google Search, Performance Max, Meta — for service businesses, not e-commerce.
     - **Organic content** — Blog posts, location pages, FAQ pages, service pages.
     - **Social media** — Post scheduling, response queue, Q&A monitoring — all from the dashboard.
     - **Web design & development** — Custom website, hosted and maintained by us (Premium plan).
     - **Lead capture & booking** — Smart form widget, self-booking calendar, CRM sync (Premium plan).
     - **Reviews & reputation** — AI-drafted review responses (manager-approved), automated request system, spam flagging.
     - **Reporting** — Monthly performance PDF, quarterly business review module (Premium), dashboard you log into anytime.
   - Each category: 1-2 sentences plain English + (where applicable) 1 sentence on which platform feature inside Standard/Premium delivers it.

4. **Full-service marketing services we ship** — h2: `Full-service marketing services we ship across the Inland Empire.`
   - **Tier 3 service-name surface area for Phase 2.** Render 7 services as `<ServiceCard>` plain-text references (NO `href`).
   - **PROPOSED 7 Tier 3 service names — FLAGGED for Human CEO review** (see §6.5 below).

5. **The platform delivering it** — h2: `How full-service marketing runs on one platform.`
   - Tease the connection to Standard/Premium. **Plan-bullet phrasing verbatim** (per dispatch hard constraint).
   - From Standard (live for full-service clients regardless of which plan):
     - Universal lead inbox (calls, GBP messages, forms)
     - Lead status pipeline
     - Call tracking with dynamic phone numbers
     - Post scheduler (8/month)
     - Monthly performance report (PDF)
     - Monthly strategy calls + notes
   - From Premium (the natural fit for full-service):
     - Custom website (built, hosted, maintained by us)
     - 10 minor website edits/month included
     - Smart Lead Capture form widget
     - Self-Booking mode (Calendly-style live calendar)
     - Calendar sync (Google / Housecall Pro / Jobber / ServiceTitan)
     - Bi-weekly strategy calls
     - Priority 24-hour SLA queue
   - **One sentence with link to each plan page**:
     - "Standard ($1,500/mo) covers the platform baseline; see [Standard plan](/standard-plan)."
     - "Premium ($3,000/mo) adds the custom website, lead capture + booking, and CRM integrations — usually the right fit for full-service; see [Premium plan](/premium-plan)."

6. **Why us — Inland Empire moat** — h2: `Why an Inland Empire full-service marketing agency, not Los Angeles or Boston.`
   - 3 differentiators, ~50 words each:
     - **Local market knowledge.** We understand Inland Empire seasonal patterns, ZIP-code-by-ZIP-code competitive dynamics, and the specific service-business trades (HVAC, plumbing, roofing, electrical) that dominate this market — because we're here, scanning our own GBP weekly from a 5×5 grid.
     - **One platform, one operator.** Ads, content, social, web, reviews — all from one dashboard. Most agencies bolt these together from separate vendor tools and pass you the integration tax. We don't.
     - **Anti-LA framing.** A Los Angeles or Orange County agency 60 miles away can't tell you which Redlands competitor just opened a second truck in Yucaipa. We can.
   - **Cross-pillar weave (one each):** "...if AI automation is your highest-leverage channel, see [AI automation](/ai-automation)..." and "...if local search is the primary need, [local SEO](/local-seo) is the focused alternative..."
   - One body link to `/about` ("Learn how we work.")

7. **FAQ** — h2: `Full-service marketing, common questions.`
   - 5 Q&A pairs (see §6.5). `FAQPage` JSON-LD.

8. **Final CTA strip** — embedded after FAQ.
   - Primary → `/free-audit`. Secondary → `/contact`. Tel: +1-909-601-1475.

### Word count target
**1,300–1,600 words** total visible body copy.

### 6.5 — PROPOSED Tier 3 service names (7) — **FLAGGED FOR HUMAN CEO REVIEW**

Each becomes a Phase 2 page at `/full-service-marketing/<slug>`. Pillar renders them as plain-text `<ServiceCard>` references.

| # | Tier 3 service name | Proposed Phase 2 slug | Maps to platform feature |
|---|---|---|---|
| 1 | Google Ads management for service businesses | `/full-service-marketing/google-ads` | Custom workflow / not in Standard or Premium bullet list — Phase 2 productization |
| 2 | Performance Max & shopping campaigns | `/full-service-marketing/performance-max` | Custom workflow |
| 3 | Meta ads (Facebook + Instagram) | `/full-service-marketing/meta-ads` | Custom workflow |
| 4 | Content marketing (blog + service pages) | `/full-service-marketing/content-marketing` | Standard D18 (post scheduler) extended for long-form content |
| 5 | Social media management | `/full-service-marketing/social-media` | Standard D18 (post scheduler) + D19 (photo/video library) |
| 6 | Custom website design & development | `/full-service-marketing/website-design` | Premium A2 (custom website built, hosted, maintained) + A3 (edits) + A4 (edit request system) |
| 7 | Geo-targeted landing pages | `/full-service-marketing/geo-landing-pages` | Premium A6 (geo-targeted landing pages — 4/quarter) |

**Defensibility flags for Human CEO:**
- 4 of 7 (1, 2, 3, 4) are not currently in the locked plan bullets — they would become Phase 2 productized services. Confirm Human CEO is OK with these expanding the operational scope.
- 3 of 7 (5, 6, 7) map directly to existing Premium plan bullets.
- 7 services = exactly the Phase 2 count CLAUDE.md §0 reserves for the Marketing pillar.
- Slug-style locked per CLAUDE.md §0 rules.

### FAQ section — 5 Q&A pairs

PAA-aligned + Reddit-thread-aligned:

1. **Q:** *What's the difference between full-service marketing and hiring specialists?* *(matches the dominant Reddit thread on the SERP)*
   **A draft:** Specialists are usually better at one channel (e.g., a Google Ads-only agency, a content-only freelancer). Full-service is better when you need 3+ channels working together and don't want to manage the integration. The tradeoff is depth vs. coordination — specialists go deeper, full-service goes broader. We're full-service, but we'll tell you when a specialist is the better call.

2. **Q:** *Can you handle just ads, or just content?*
   **A draft:** Yes. Most clients start with one channel (usually local SEO or ads), then add the rest as the platform earns it. The [Standard plan](/standard-plan) covers the local SEO + reputation baseline; the [Premium plan](/premium-plan) adds the custom website, lead capture, and CRM integrations.

3. **Q:** *How much does full-service marketing cost?*
   **A draft:** Our two plans cover most of what full-service marketing needs: Standard at $1,500/mo (live GBP dashboard, lead inbox, review queue, content scheduling, monthly strategy) or Premium at $3,000/mo (everything in Standard plus custom website, smart lead capture, self-booking, CRM integrations like Housecall Pro / Jobber / ServiceTitan, multi-location, priority 24-hour SLA). Ad spend is on top of the plan and goes directly to the ad platforms (Google, Meta). Start with a [free audit](/free-audit) — we'll tell you which plan actually fits.

4. **Q:** *Do you only work with service businesses?*
   **A draft:** Mostly, yes. The platform is built for service businesses — HVAC, plumbing, roofing, electrical, garage door, pest control, landscaping, window cleaning, auto repair — because that's where local SEO + reviews + AI automation deliver the most ROI. We work with non-service businesses too if the fit is right.

5. **Q:** *Will I be tied to a long contract?*
   **A draft:** No. Both plans are month-to-month. We earn the next month by delivering the current one.

---

## 7. Structured data (JSON-LD)

### `Service` — required
- `@type`: `Service`
- `@id`: `https://www.softwarestrategists.com/full-service-marketing#service`
- `name`: `Full-Service Marketing`
- `serviceType`: `Full-Service Marketing` (matches name)
- `description`: `Full-service marketing for Inland Empire small businesses — ads, content, social, design, web, and reviews — under one platform with one operator. Built for service businesses across Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland.`
- `provider`: `{ "@id": "https://www.softwarestrategists.com/#localbusiness" }` via `providerRef`
- `areaServed`: handled by builder (5 cities)
- `url`: `https://www.softwarestrategists.com/full-service-marketing`
- **NO `offerPrice`** — pillar teases pricing; visible price on `/standard-plan` and `/premium-plan`.

### `FAQPage` — required
- `mainEntity`: 5 `Question` items, verbatim acceptedAnswer text.

### `BreadcrumbList` — OPTIONAL (omit on pillar; emit on Phase 2 children).

### Explicitly NOT on this page
- `LocalBusiness` — `@id` reference only.
- `Organization` — globally inherited.

---

## 8. Internal links — required on this page

### Hero
- `/free-audit` (primary CTA)
- `/contact` (secondary)
- Tel: `+1-909-601-1475`

### Body
- `/local-seo` — one body mention in §2 + one cross-pillar mention in §6
- `/ai-automation` — one cross-pillar mention in §6
- `/standard-plan` — one body link in §5 AND one mention in FAQ #3 (Premium gets natural body emphasis since it's the more aligned plan)
- `/premium-plan` — one body link in §5 AND one mention in FAQ #2 + FAQ #3
- `/about` — one body link in §6
- `/free-audit` — second mention in FAQ #3 finale

### Final CTA
- `/free-audit` (primary)
- `/contact` (secondary)
- Tel

### 5-city mention
Plain text in hero subhead + §6 differentiator copy. No links.

### Explicitly NOT on this page
- No hrefs on the 7 Tier 3 service names in §4.

---

## 9. Open Graph / Twitter

- **og:title** (≤60 chars): `Full-Service Marketing · Inland Empire` *(39 chars)*
- **og:description** (≤200 chars): `Full-service marketing for Inland Empire small businesses — ads, content, social, design, web, and reviews under one platform with one operator. For service businesses across 5 IE cities.` *(193 chars)*
- **og:image**: Reuse homepage OG asset if it exists; otherwise omit.
- **og:url**: `${NEXT_PUBLIC_SITE_URL}/full-service-marketing`
- **og:type**: `website`
- **twitter:card**: `summary_large_image`; mirror OG.

---

## 10. Notes for Frontend agent

- **Plan-bullet phrasing must be verbatim** in §5 references (Standard B10/B11/B12, D18, E20-21; Premium A2/A3/A4, B7/B10/B11, C14/C15).
- **`<ServiceCard>` plain-text only** for the 7 Tier 3 services in §4.
- **PAA-shaped definition in §2** is the featured-snippet hook — keep it under 50 words, sentence-1 definition, sentence-2 expansion.
- **No fabricated metrics.** Specifically: don't compare to AMP Agency's case studies or claim numbers we don't have.
- **No fabricated testimonials.**
- **Tappable phone** + `/contact` `mailto`-equivalent through `/contact` link.
- **5-city service area** visible (hero subhead + §6).
- **GA4** in layout — do NOT re-inject.
- **Heading hierarchy:** h1 → h2s only. Eyebrow labels for 7 categories (§3) and 7 service names (§4).
- **Mobile-first** at 375px.
- **`<img>` alt text** required.

---

## 11. Cited MCP calls (audit trail)

All calls made 2026-05-12:
1. `dataforseo_labs_google_keyword_overview` — 18 candidates (shared with all pillars). Marketing rows: `full service marketing agency`, `full service marketing redlands`, `marketing services inland empire`, `small business marketing services`, `full service digital marketing agency`, `digital marketing services`.
2. `dataforseo_labs_search_intent` — 12 candidates (shared). Marketing rows: `full service marketing agency` (0.942), `small business marketing services` (0.899), `marketing services inland empire` (0.77), `full service digital marketing agency` (0.961).
3. `dataforseo_labs_bulk_keyword_difficulty` — 10 candidates (shared). Marketing rows: KD 34 / 72 / 90.
4. `serp_organic_live_advanced` — `full service marketing agency`, Redlands mobile, depth 10, PAA depth 1.
5. `on_page_content_parsing` — `ampagency.com/services` — used in §4.

**Net-new MCP calls for Full-Service Marketing: 2** (SERP + 1 parse). Most data is shared with the AI Automation and Local SEO pillars.

**Local Falcon:** zero new calls for this pillar (credit allocated to `/local-seo`).

---

## 12. Publish-blockers

- [ ] Unique `<title>` ≤60 chars (60 exactly) matches §6
- [ ] `<meta name="description">` 140–160 chars matches §6
- [ ] Canonical: `${NEXT_PUBLIC_SITE_URL}/full-service-marketing`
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
- [ ] PAA-shaped definition under 50 words in §2 (featured-snippet hook)
- [ ] GA4 single mount (Workflow B)
- [ ] Mobile Lighthouse SEO ≥ 95, Performance ≥ 90 (Workflow B)
- [ ] **Tier 3 service names reviewed by Human CEO** (§6.5)

---

## 13. Open questions

1. **Tier 3 service names** (§6.5) — Human CEO sign-off, especially on 1/2/3 (Google Ads / Performance Max / Meta Ads) which expand operational scope beyond current locked plan bullets.
2. **Premium plan as the "natural fit" framing** — confirms a 2-plan structure where Full-Service Marketing visitors get pushed toward Premium. Acceptable, or should the pillar stay plan-neutral?
3. **Map Pack scan for `full service marketing agency`** — Workflow C monthly audit recommendation: add this scan to the next audit cycle to baseline the Yucaipa/Marketing 720/NV Media Pack.

---

*End of Full-Service Marketing pillar brief.*

---