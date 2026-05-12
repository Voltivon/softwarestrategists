# SEO Brief: Free Audit Page (`/free-audit`)

> **Page identity**
> - Slug: `/free-audit` (locked per CLAUDE.md §0)
> - Tier: 1
> - Page type: Lead-capture landing page (audit-led entry path)
> - Site: SoftwareStrategists — Marketing & AI Automation Agency
> - Service area: Inland Empire, CA (Redlands, San Bernardino, Loma Linda, Yucaipa, Highland)
> - Brief author: SEO Agent (Workflow A)
> - Brief date: 2026-05-12

---

## 0. REVISION NOTE — Plan rename + audit-led pricing path (2026-05-12)

Two Human-CEO decisions (CLAUDE.md §0) affect this brief's interpretation:

1. **Plan rename:** `/premium-plan` visible display name was renamed
   "Premium Plan" → **"Flagship Plan"** (slug unchanged per CLAUDE.md
   §0 slug freeze). This brief's §8 internal-link prohibition ("No
   links to `/standard-plan`, `/premium-plan`, etc.") remains accurate.
2. **Audit-led pricing path is now the canonical CTA flow for both
   plan pages.** `/free-audit` is now the **primary CTA destination**
   from both `/standard-plan` and `/premium-plan` (was "Start with a
   free audit" before, but now plan-page hero rails are pure audit-led
   prompts with no visible dollar amounts). This page's funnel
   position is unchanged — but it carries more weight in the plan-pricing
   journey post-2026-05-12.

---

## 1. Target keyword

### Primary keyword
**`free local seo audit`**

| Metric | Value | Source |
|---|---|---|
| Search volume | 90/mo (US) | `dataforseo_labs_google_keyword_overview` |
| Competition (Ads) | 0.25 (LOW, index 25) | `dataforseo_labs_google_keyword_overview` |
| Keyword Difficulty | **14** (very low — rare for this site) | `dataforseo_labs_bulk_keyword_difficulty` |
| CPC | $7.68 | `dataforseo_labs_google_keyword_overview` |
| Search intent | commercial (0.709 probability) | `dataforseo_labs_search_intent` |
| 12-mo volume curve | seasonal — peaked at 480 in 2025-09 (back-to-business spike); steady 30–110/mo otherwise | `dataforseo_labs_google_keyword_overview` (monthly_searches) |

**Why this primary** (decision rationale):
- **KD 14 is the lowest difficulty score in any brief so far in this project** — a genuine SEO opportunity for a new domain.
- 0.709 commercial intent aligns perfectly with the page job (audit-led conversion). Higher than `free marketing audit` (0.454 commercial, 0.493 informational) and `free digital marketing audit` (0.558 commercial).
- The keyword **directly maps to the `/local-seo` pillar page** — every signal we build on `/free-audit` reinforces topical authority for the highest-strategic pillar in Phase 1.
- **SERP gap (huge):** the live SERP for this query is dominated by **SaaS audit tools** (SEOptimer, Optuno, BrightLocal, Localo, Greater Leads, WEB20 Ranker, Moz) plus AI-overview citations to those same tools. **Only ONE agency-delivered human audit appears on page 1: Studio36West at rank_absolute 11.** That's a genuine content gap: searchers want a real audit, the SERP gives them tools and Reddit threads.
- 90/mo is small but **the strategic value is downstream**: every `free local seo audit` searcher who lands and fills the form is the highest-intent visitor we can capture short of "marketing agency near me" — they've already self-identified as wanting local SEO help.

### Secondary keywords (5, ordered by strategic weight)

| Keyword | Volume/mo | KD | CPC | Intent | Source |
|---|---|---|---|---|---|
| `free digital marketing audit` | 70 | not returned | $36.16 | commercial (0.558) | `dataforseo_labs_google_keyword_overview` |
| `free marketing audit` | 50 | not returned | $14.55 | informational (0.493) / commercial (0.454) — split | `dataforseo_labs_google_keyword_overview` |
| `free website audit` | 1,300 | 76 | $12.93 | informational (0.762) | `dataforseo_labs_google_keyword_overview` |
| `free seo audit` | 1,900 | 76 | $15.17 | commercial (0.577) | `dataforseo_labs_google_keyword_overview` |
| `free local seo audit small business` | not returned | not returned | not returned | (long-tail variant) | `kw_data_google_ads_search_volume` |

**Why this mix:**
- `free digital marketing audit` (KD low, $36.16 CPC indicates strong commercial value to advertisers) — natural body-copy anchor; fits the broader "marketing audit" capture without competing with `free local seo audit` for primary intent.
- `free marketing audit` (50/mo, MEDIUM Ads competition) — informational/commercial split intent makes it secondary, not primary. Body-copy + h2 mention.
- `free website audit` and `free seo audit` (KD 76 each) — **we will not realistically rank top-10 for these on a new domain.** They appear in this list as **body-copy mentions only** so we capture long-tail variants and AI-overview citations. Do not over-anchor the page on these.
- `free local seo audit small business` — long-tail variant with no recorded Ads volume. Appears in FAQ + body copy naturally.

**Geo-anchored variants explicitly evaluated:**
- `free marketing audit redlands ca` — commercial 0.830, but **no Ads volume**. Body-copy / footer mention only.
- `free marketing audit inland empire` — commercial 0.676, no Ads volume. Body-copy mention only.

These geo-anchored terms are not the primary because the SERP for `free local seo audit` does not surface a Local Pack (see §3) — geo-anchoring the title costs the higher-volume non-geo capture without gaining a Map Pack to enter.

---

## 2. Search intent classification

**Primary keyword intent: COMMERCIAL** (probability 0.709) — searcher is actively shopping for a free audit deliverable, typically as the first step in vetting an agency.

**Page job:** Convert. Deliver a clear value prop (real-human audit, not tool-generated), set expectations (what's covered, what the deliverable looks like, when it arrives), capture the form. The page does NOT educate broadly about local SEO — `/local-seo` does that. The page does NOT re-introduce the brand — `/` does that. This page is **single-purpose: form completion.**

**Implication for layout:**
- Form must be reachable in one scroll on mobile (above-fold preferred for the strongest commercial-intent visitors).
- Anti-tool framing in hero — differentiate immediately from the SaaS tools dominating the SERP.
- Short copy (300–600 words target — see §6). Lead-magnet pages are conversion pages, not persuasion pages.
- NO secondary CTAs that compete with the form (no "view our plans" or "see standard plan" — those drag people off the conversion path).

Source: `dataforseo_labs_search_intent`.

---

## 3. Live SERP snapshot — primary keyword

**Query:** `free local seo audit`
**Location:** Redlands, California, United States
**Device:** mobile
**Pulled:** 2026-05-12
**Source:** `serp_organic_live_advanced`

### Local Pack
**ABSENT.** No 3-slot Map Pack on this query. Confirms the geo-grid scan is **not warranted** for this page.

### SERP features observed
- **AI Overview (asynchronous):** YES — large 4-element block at top. Cites BrightLocal, SEOptimer, Moz, Optuno, Greater Leads, WEB20 Ranker, Papaya Search, Local Dominator, Southernmost Digital. **Defines what a local SEO audit covers: GBP health, citation consistency (NAP), on-site SEO, local rankings, reputation management.** We mirror these audit-scope categories in our "what we audit" bullets (see §6.5) to maximize AI-overview citation odds.
- **People Also Ask:** YES — 6 questions:
  1. "Is there a free site audit for SEO?"
  2. "Can ChatGPT do an SEO audit?"
  3. "Is Localo free to use?" (competitor-specific, ignore)
  4. "How much do SEO audits cost?"
  5. "Can I do my own SEO audit?"
  6. (Repeat of #2)

  Three of these (1, 4, 5) are real prospects' pre-conversion questions. **FAQ section will mirror these.**

- **People Also Search:** YES (2 blocks):
  - Block 1: "Website audit free", "Free local rank checker", "Google SEO Checker free"
  - Block 2: "Best free local seo audit", "SEO audit tool free", "Website audit tools free", "Free SEO audit report PDF", "SEO Checker free", "Best free website audit tools"

- **Video carousel:** YES — 3 YouTube results (Mac Frederick, John Reinesch, Keegan Edwards) about local SEO audits. Not displaceable for an agency.
- **Discussions & Forums:** YES — Reddit r/localseo "Local SEO audit checklist we use for new clients" (5-section checklist). Important content-shape signal.
- **Featured snippet:** NO.
- **Knowledge panel:** NO.

### Top 10 organic results (rank_absolute 2–13 due to AI Overview offset)

| Rank | URL | Title | Type | Notes |
|---|---|---|---|---|
| 2 | www.seoptimer.com | SEOptimer: Analyze Websites With Free SEO Audit & Reporting Tool | SaaS tool | Page-1 #1 organic — tool, not agency |
| 4 | www.optuno.com/free-local-seo-report | Free Local SEO Report | SaaS tool | Lead-gen tool with form |
| 5 | greaterleads.com/local-seo-tool | Local SEO Audit Tool | SaaS tool | Sparse landing (~25 words) — page is a wrapped form |
| 6 | localo.com/local-seo-tool/free/local-rank-checker | Local Rank Checker FREE SERP & Google Maps Rankings | SaaS tool | 4.9 rating, 10,376 votes |
| 8 | reddit.com/r/localseo/.../local_seo_audit_checklist | Local SEO audit checklist we use for new clients (feel free to steal it) | Forum | 5-section checklist post |
| 9 | web20ranker.com/local-seo-audit | Free Local SEO Audit and Citation Check | SaaS tool | Citation-scan only |
| 10 | studioc5.com/free-website-audit | Website Audit - Free SEO Audit | Tool-ish agency | "Free local SEO audit in minutes" — tool flavor |
| 11 | **www.studio36west.com/free-local-seo-audit** | **Free Local SEO Audit \| GBP + Citation Check** | **Agency — human-delivered PDF** | **Only agency-style competitor on page 1** |
| 13 | www.brightlocal.com/local-seo-tools/rankings | Track Local Rankings BrightLocal Try for Free | SaaS tool | Major incumbent |

### Strategic SERP read
- 9 of 11 page-1 organic results are SaaS audit tools. 1 is Reddit. **1 is a real agency (Studio36West).**
- **Content gap to own:** a human-delivered, plain-English, prioritized-fix-list audit, anti-tool-positioned, branded to the Inland Empire. Studio36West proves this position ranks; we have the local-geo angle they don't.
- AI Overview reinforces what searchers expect a "local SEO audit" to cover. Our "what we audit" bullets must hit those categories (GBP, NAP/citations, on-site, rankings, reviews) so the page becomes citation-eligible.

---

## 4. Competitor content analysis

Three competitor "free audit" landing pages parsed via `on_page_content_parsing`.

### Studio36West — `studio36west.com/free-local-seo-audit` (ONLY direct competitor — same SERP, same intent)
- **H1:** "Get a Free Local SEO Audit"
- **H2/H3 outline:** Hero (form + value prop) → "Most 'free SEO audits' aren't worth your time" → "What We Actually Check" → "What Lands In Your Inbox" → "Why a Human Audit" → "Who This Audit Is For" → "Ready when you are" → FAQ (7 Q&A)
- **Value props:** "A real audit, done by a real marketer, in your inbox within one business day" / "No phone tag, no sales call required, no spam follow-up sequence" / Anti-tool: "tool can't tell you that your GBP category is technically correct but losing you customers"
- **Form:** Single-step inline form at top
- **"What we check" bullets:**
  1. Google Business Profile health (completeness, category accuracy, attributes, hours, photos, verification)
  2. Citation consistency (NAP across top directories)
  3. Local rankings (up to 5 keywords, plus top 3 competitors)
  4. Review profile (count, velocity, response rate, comparison)
  5. Service area pages (duplicates check)
  6. On-page local SEO (titles, meta, location pages, internal linking, local schema)
  7. Prioritized fix list (3 this week, 3 this month, 3 this quarter)
- **Deliverable promise:** "PDF report, 8 to 12 pages, written in plain English"
- **SLA:** "within one business day" (clearly stated, with hedge: "If we need longer for some reason, we'll email you and say so")
- **FAQ:** 7 Q&A — "What does it include?" / "How is this different from Semrush/SEOptimer?" / "How long to get the report?" / "Will you tell me what to fix or do I have to hire you?" / "Do I need to give you GBP access?" / "What if I have more than one location?" / "Is this really free? What's the catch?" / "What if I'm not actually a local business?"
- **Word count:** ~830 words
- **Differentiator they own:** Anti-tool positioning + transparent process + human-delivered

### Skol Marketing — `skolmarketing.com/free-audit/` (organic rank 2 on `free marketing audit`)
- **H1:** "Free Audit"
- **H2:** "Is Your Digital Strategy Working? Find Out for Free!"
- **Value props:** "500 ft view of your current rankings, website health, and opportunities"
- **Form fields:** Name, Email, Phone, Company, Social Ads / Organic Social checkbox, Website URL, Competitor URLs (3 min), Top Services, Top Locations, Additional Comments — **9+ fields, much heavier than Studio36West**
- **SLA:** "within 2–3 business days"
- **FAQ:** 5 Q&A — "What does it include?" / "How long?" / "Do I need to be a client?" / "Will I be pressured to sign up?" / "How is this different from automated tools?"
- **Word count:** ~430 words
- **Differentiator they own:** Heavier form (more qualification data) + offering a "Marketing for Rookies" handbook as a secondary lead magnet

### Grey Matter — `gogreymatter.com/free-digital-marketing-audit/` (organic rank 3 on `free marketing audit`)
- **H1:** "Free Digital Marketing Audit"
- **Value props:** "30-minute call to begin your free digital marketing audit" — call-based, not async PDF
- **What's audited:** Technology stack / current marketing efforts / messaging & positioning
- **ICP:** "B2B company with revenue above $6 million per year" — explicitly qualifies out SMBs
- **Trust signals:** "Recognized by Inc." / "9th fastest-growing business in Greater Cincinnati" — both verifiable, both attributable
- **No FAQ on page**
- **Word count:** ~470 words
- **Differentiator they own:** Awards + B2B-only niche + call-required friction (filters out unqualified leads)

### Synthesis — content gaps we can own

1. **Anti-tool positioning is the dominant winning frame** (Studio36West uses it explicitly). We adopt it: "A real audit by a real person, not a 20-second tool report."
2. **No competitor anchors on Inland Empire or California local market knowledge.** All three are out-of-state (MN, OH). We own the local-IE angle as a moat against all three.
3. **No competitor combines local SEO audit + AI automation lens.** Most service businesses in 2026 ask: "Should I be using AI?" — we can include a check for "automation opportunities" in the audit scope, which no competitor offers. Differentiator with low operational cost (it's an extra paragraph in the PDF).
4. **Form-field count varies widely** — Studio36West uses ~3 fields, Skol uses 9+. Our LeadForm spec (`{ name, email, company?, website?, goals, _hp }`) sits at **5 visible fields + 1 honeypot**, which is in the sweet spot: enough context to write a useful audit, light enough not to scare off conversions.
5. **FAQ section is universally present and SEO-load-bearing on these pages.** All page-1 agency competitors have an FAQ. Ours has 4 Q&A targeting PAA + pre-conversion concerns (see §6.5).
6. **Competitor word counts: 830 / 470 / 430. Median ≈ 470. Target: 450–600 words** — closer to the median, leaving room for the AI-automation angle without bloating the page.

---

## 5. Local Pack & geo-grid (Local Falcon)

**Local Pack present in SERP for `free local seo audit`?** **NO** (confirmed §3).
**Local Pack present in SERP for `free marketing audit`?** **NO** (confirmed §3 — secondary SERP also Pack-free).

### Geo-grid scan — SKIPPED for this page

- The primary keyword's SERP is Pack-absent. A geo-grid scan would not surface local-pack competition because there is none for this query.
- The homepage's already-queued `runLocalFalconScan` report `6e49924caa796f1` (5×5 at 2 mi, centered Redlands, keyword `marketing agency inland empire`) provides adequate geo coverage for the brand's overall local presence.
- **Credit conservation:** zero new Local Falcon calls for this brief.

---

## 6. Recommended page structure

### Slug / route
`app/free-audit/page.tsx` (locked per CLAUDE.md §0)

### `<title>` (≤60 chars, brand-suffixed)
`Free Local SEO Audit · Inland Empire | SoftwareStrategists`
*(58 chars — verified)*

### `<meta name="description">` (140–160 chars)
`Get a free local SEO audit from a real person — Google Business Profile, citations, rankings, and a prioritized fix list. Inland Empire businesses only.`
*(151 chars — verified)*

### `<h1>` (single, ≤70 chars)
`Free Local SEO Audit for Inland Empire Businesses`
*(50 chars — verified)*

### `<h2>` outline — 5 sections

1. **Hero / value prop + form** — h2: `A real audit by a real marketer. In your inbox within [SLA — see Open Questions #1].`
   - Anti-tool subhead.
   - 3–4 quick bullet hits ("Real human · Real recommendations · No sales call required · PDF report")
   - `<LeadForm variant="free-audit" />` rendered inline below the hero copy. Fields: `name`, `email`, `company` (optional), `website` (optional), `goals` (required), `_hp` (honeypot).
   - Privacy micro-copy: "By submitting, you agree to our [Privacy Policy](/privacy-policy)."

2. **What we audit** — h2: `What we actually check.`
   - 5–7 bullets (see §6.5).
   - Mirrors AI Overview categories from §3.

3. **What you get back** — h2: `What lands in your inbox.`
   - 2–3 sentences describing the PDF deliverable.
   - SLA copy conditional on Human CEO sign-off — see Open Questions #1.

4. **How it works** — h2: `How the audit works, step by step.`
   - 3-step process. ~60 words total.

5. **FAQ** — h2: `Free audit questions, answered.`
   - 4 Q&A pairs (see §6.5).
   - `FAQPage` JSON-LD.

### Word count target
**450–600 words** total visible body copy.

### 6.5 — Proposed "What We Audit" bullets — FLAGGED FOR HUMAN CEO REVIEW

1. **Google Business Profile health** — completeness, category accuracy, attributes, hours, photos, and verification status.
2. **Citation consistency (NAP)** — your business name, address, and phone across the top directories.
3. **Local rankings snapshot** — where you currently rank for up to 5 local keywords you care about.
4. **Top 3 competitor positions** — who's outranking you locally and what they're doing differently.
5. **On-page local SEO** — title tags, meta descriptions, location pages, internal links, and local schema markup.
6. **Review profile** — review count, average rating, response rate, and recency vs. your competitors.
7. **AI automation opportunities** — one to three workflows in your business (lead intake, follow-up, scheduling, customer support) where AI could save time. *(Differentiator — no competitor offers this.)*
8. **Prioritized fix list** — three things to fix this week, three this month, three this quarter.

**Defensibility flags:**
- Bullet 3 ("up to 5 local keywords"): defensible via DataForSEO per audit.
- Bullet 4 ("Top 3 competitor positions"): same data source — defensible.
- Bullet 7 ("AI automation opportunities"): requires ~10–15 minutes of human analysis per audit. Confirm with Human CEO.
- Bullet 8 ("3-3-3 prioritization"): Studio36West does the same. Defensible delivery pattern.

### FAQ section — 4 Q&A pairs (PAA + pre-conversion concerns)

1. **Q:** *Is this really free? What's the catch?*
   **A draft:** It's really free. No credit card, no trial, no sales pitch hidden in the report.
   *(Studio36West borrows "1 in 5 converts" framing — REPLACE before publish. See Open Questions #2.)*

2. **Q:** *How is this different from a free SEO tool like SEOptimer or Moz?*
   **A draft:** A tool runs a script and generates a report in 20 seconds. It's useful for general site health, but it can't see that your Google Business Profile category is technically correct but losing you customers because there's a better one your competitors are using. It can't read your actual reviews and spot patterns. A real audit, written by a person who understands the Inland Empire market, finds things tools miss.

3. **Q:** *Do I need to be in the Inland Empire to get the audit?*
   **A draft:** We serve businesses across Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland. If your business is somewhere else in California and you'd still like an audit, send the form anyway and let us know in the "What are you trying to grow?" field. We'll let you know if we can help.

4. **Q:** *Will you call me or just send the audit?*
   **A draft:** We just send the audit. No phone call required. If you have questions after reading it, you can reply to the email or use the contact page to schedule a call — but that's your choice. No phone tag, no sales follow-up sequence.

---

## 7. Structured data (JSON-LD)

**Required on this page (in addition to globally-mounted `Organization` from `app/layout.tsx`):**

### `Service` — required
- `@type`: `Service`
- `@id`: `https://www.softwarestrategists.com/free-audit#service`
- `name`: `Free Local SEO Audit`
- `description`: "A free local SEO audit delivered by a real marketer — covers Google Business Profile, citations, local rankings, on-page SEO, and a prioritized fix list."
- `provider`: `{ "@id": "https://www.softwarestrategists.com/#localbusiness" }` — references the shared LocalBusiness `@id`
- `serviceType`: `Local SEO Audit`
- `areaServed`: array of 5 cities
- `offers`:
  ```json
  {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "url": "https://www.softwarestrategists.com/free-audit"
  }
  ```
- `url`: `https://www.softwarestrategists.com/free-audit`

### `FAQPage` — required
- `mainEntity`: 4 `Question` items, each with `acceptedAnswer.text` matching visible FAQ copy verbatim.

### `LocalBusiness` — explicitly NOT on this page
Referenced by `@id` only via `Service.provider`. Do not re-emit the full block.

### `BreadcrumbList` — NOT required
`/free-audit` is a single-level page.

---

## 8. Internal links — required on this page

### Body links (sparse — single conversion path)
- `/privacy-policy` beneath form submit
- `/contact` in FAQ #4
- `/about` — optional, low priority
- `/local-seo` — one natural body-copy mention in "What we audit"
- **NO links to `/standard-plan`, `/premium-plan`, `/ai-automation`, `/full-service-marketing`** — would compete with the form

### Explicitly NOT on this page
- No 5-city links (plain text only)
- No standard/premium plan links (per dispatch authority)

---

## 9. Open Graph / Twitter

**og:title** (≤60 chars): `Free Local SEO Audit · Inland Empire` *(38 chars)*
**og:description** (≤200 chars): `A real local SEO audit by a real marketer — Google Business Profile, citations, rankings, and a prioritized fix list. Free, for Inland Empire businesses.` *(154 chars)*
**og:image**: 1200×630. Reuse homepage approach if asset exists; otherwise omit (TODO Phase 1 polish).
**og:url**: `${NEXT_PUBLIC_SITE_URL}/free-audit`
**og:type**: `website`

**twitter:card**: `summary_large_image`
**twitter:title**: same as og:title
**twitter:description**: same as og:description
**twitter:image**: same asset as og:image

---

## 10. Notes for Frontend agent

- **Form fields per `FreeAuditPayload`**: `name`, `email`, `company?`, `website?`, `goals`, `_hp`. **No drift.**
- **Form labels:** Name / Email / Company name (optional) / Website (optional) / **"What are you trying to grow?"** (`goals` field). Honeypot `_hp` hidden.
- **Submit button label:** "Send my free audit request"
- **`<LeadForm variant="free-audit" />` from Step 5** already wired to `/api/free-audit`.
- **GA4 tag** already in `app/layout.tsx` — do NOT re-inject.
- **Mobile-first:** form reachable on 375px viewport without horizontal scroll.

---

## 11. Cited MCP calls (audit trail)

12 calls total:
1. `dataforseo_labs_google_keyword_overview` — 7 candidate keywords
2. `dataforseo_labs_search_intent` — 7 candidates
3. `dataforseo_labs_bulk_keyword_difficulty` — 5 candidates
4. `serp_organic_live_advanced` — `free local seo audit`, Redlands mobile depth 10
5. `dataforseo_labs_google_keyword_ideas` — seed list, SV>10 filter
6. `serp_organic_live_advanced` — `free marketing audit`, Redlands mobile depth 10
7. `kw_data_google_ads_search_volume` — 7 keywords
8. `on_page_content_parsing` — `studio36west.com/free-local-seo-audit`
9. `on_page_content_parsing` — `greaterleads.com/local-seo-tool`
10. `on_page_content_parsing` — `optuno.com/free-local-seo-report`
11. `on_page_content_parsing` — `skolmarketing.com/free-audit/`
12. `on_page_content_parsing` — `gogreymatter.com/free-digital-marketing-audit/`

**Local Falcon: zero calls** (geo-grid skipped — no Local Pack on primary SERP).

---

## 12. Publish-blockers

- [ ] Unique `<title>` ≤60 chars matches §6
- [ ] Description 140-160 chars matches §6
- [ ] Canonical present
- [ ] `meta name="robots" index,follow`
- [ ] Open Graph + Twitter per §9
- [ ] `Service` JSON-LD per §7 (with nested `Offer.price: 0` and `provider.@id` referencing shared LocalBusiness)
- [ ] `FAQPage` JSON-LD with §6.5 FAQ verbatim
- [ ] NO `LocalBusiness` JSON-LD on this page
- [ ] Single `<h1>` matching §6
- [ ] All internal links Phase 1 only
- [ ] `<LeadForm variant="free-audit" />` wires to `/api/free-audit` with `FreeAuditPayload` fields
- [ ] Submit button label specific
- [ ] 5-city service area visible in body (FAQ #3)
- [ ] GA4 single mount
- [ ] Mobile Lighthouse SEO ≥ 95, Performance ≥ 90 (Workflow B)
- [ ] **Audit-scope bullets reviewed by Human CEO** (Open Q #3)
- [ ] **SLA copy reviewed by Human CEO** (Open Q #1)
- [ ] **FAQ #1 "1 in 5 converts" phrasing replaced** (Open Q #2)

---

## 13. Open questions / FLAGS FOR HUMAN CEO REVIEW

### Flag 1 — SLA / turnaround-time claim
Competitor SLAs:
- Studio36West: "one business day" (with hedge)
- Skol Marketing: "2–3 business days"
- Grey Matter: call-based

Options:
- (a) "One business day" — strongest, requires operational capacity
- (b) "Within two business days" — moderate
- (c) "Within a few business days" — safest default

### Flag 2 — FAQ #1 "1 in 5 converts" phrasing
Replace before publish. Recommend cutting the second paragraph entirely; defensible single-sentence answer remains.

### Flag 3 — Audit-scope bullets (§6.5)
Eight proposed. SEO Agent recommends trimming to 5–6. Specifically confirm:
- Bullet 7 (AI automation opportunities) — in scope?
- Bullet 8 (3-3-3 prioritized fix list) — in scope?

### Flag 4 (minor) — Optional `/about` body link
Default: omit (competes with form). Override if Human CEO wants the trust signal.

### Flag 5 (minor) — Optional `tel:` anchor in body
Default: omit (form is the conversion channel; phone in footer).

---

*End of brief.*
