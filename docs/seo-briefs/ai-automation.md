# AI Automation pillar brief

> **Page identity**
> - Slug: `/ai-automation` (locked per CLAUDE.md §0)
> - Tier: 2
> - Page type: Pillar / hub page (deepest content in Phase 1; topical-authority anchor for the AI Automation cluster and parent of 8 planned Tier 3 service pages in Phase 2)
> - Site: SoftwareStrategists — Marketing & AI Automation Agency
> - Service area: Inland Empire, CA (Redlands, San Bernardino, Loma Linda, Yucaipa, Highland)
> - Brief author: SEO Agent (Workflow A — full pillar dispatch)
> - Brief date: 2026-05-12
> - Skill invoked: `superpowers:brainstorming` (intent vs. competence vs. credibility frame applied before drafting)

---

## 0. REVISION NOTE — Plan rename + pricing visibility (2026-05-12)

Human CEO renamed the visible display name of `/premium-plan` from
"Premium Plan" → **"Flagship Plan"** (slug unchanged per CLAUDE.md §0
slug freeze) and hid visible plan pricing site-wide. Where this brief
references "Premium" / "Premium plan" as a visible plan-name (in body
copy, internal-link anchor text, FAQ Q&A, or pillar-to-plan callouts),
implement as **"Flagship" / "Flagship plan"** in
`app/ai-automation/page.tsx`. Where this brief references a dollar
amount tied to a plan tier (`$1,500/mo`, `$3,000/mo`), drop the
amount from visible copy — JSON-LD on the plan pages still indexes the
price, but pillar pages do not display it. The URL slug
`/premium-plan` in internal-link `href`s and JSON-LD `@id`s is
unchanged.

---

## 1. Target keyword

### Primary keyword
**`ai automation agency`**

| Metric | Value | Source |
|---|---|---|
| Search volume | 2,900/mo (US) | `dataforseo_labs_google_keyword_overview` |
| Competition (Ads) | 0.16 (LOW) | `dataforseo_labs_google_keyword_overview` |
| Keyword Difficulty | **16** | `dataforseo_labs_bulk_keyword_difficulty` |
| CPC | $14.46 | `dataforseo_labs_google_keyword_overview` |
| 12-mo volume trend | **YoY +326%, monthly +125%** — among the hottest trending B2B terms in DataForSEO Labs | `dataforseo_labs_google_keyword_overview` (`search_volume_trend`) |
| Search intent | commercial (0.488) / foreign navigational (0.321) — bulk run; the more recent intent call flipped it to navigational primary, commercial foreign — split signal explained §2 | `dataforseo_labs_search_intent`, `dataforseo_labs_google_keyword_overview` |

**Why this primary** (decision rationale):
- **KD 16 + 2,900/mo + +326% YoY** is the rarest combination this project has tested in any brief — high-momentum demand at a difficulty score new domains can compete for. The category is genuinely young; SERP incumbents are 2-year-old single-purpose pages and Reddit/YouTube content.
- It is the page's clearest topical anchor — every Tier 3 service Phase 2 ships under `/ai-automation/*` reinforces the same root term.
- The SERP is **dominated by national agencies + how-to-start-an-agency content + listicles** (DesignRush, Voiceflow, Skool, Reddit, Xtract Framer template). **There is no Inland Empire AI automation agency ranking on page 1 nationally** — and the SERP location-anchored to Redlands shows only two weak `local_pack` entries at rank_absolute 14-15 (Automation Ace, 1 review; RMA AI Automation, 2 reviews). The local moat is wide open.
- The brand promise "Marketing & **AI Automation** Agency" in CLAUDE.md §0 is literal — this pillar is where that promise gets demonstrated.

### Secondary keywords (4, ordered by strategic weight)

| Keyword | Volume/mo | KD | CPC | Intent | Source |
|---|---|---|---|---|---|
| `ai automation services` | 590 | not returned (high-volume term, KD field blank) | $29.61 | commercial (0.79) | `dataforseo_labs_google_keyword_overview` + `_search_intent` |
| `ai automation agency services` | 210 | **5** | $17.02 | navigational (foreign: commercial) | `dataforseo_labs_google_keyword_suggestions` |
| `small business ai automation` | not returned (sub-Ads-threshold) | not returned | not returned | commercial (0.861) | `dataforseo_labs_search_intent` |
| `ai automation for local business` | 10/mo | not returned | $13.24 | commercial | `dataforseo_labs_google_keyword_overview` |

**Why this mix:**
- `ai automation services` (590/mo, $29.61 CPC) — high commercial intent + premium CPC means advertisers will pay for this traffic. Body-copy and h2 anchor.
- `ai automation agency services` (KD 5, 210/mo, +86% YoY) — explicit page-job match. Natural in "What we deliver" h2.
- `small business ai automation` (0.861 commercial intent) — strongest SMB-ICP qualifier. No recorded Ads volume but the intent score makes it a body-copy gold candidate.
- `ai automation for local business` — perfect long-tail for our positioning (AI Automation for **local** business). Body-copy and FAQ anchor.

**Geo-anchored variants explicitly evaluated and dropped:** `ai automation inland empire` returned no overview data. Geo-anchoring this pillar's `<title>` costs more than it gains because (a) the AI Automation SERP is national, (b) there is no Map Pack at the top of `ai automation agency` (Local Pack appears at rank_absolute 14-15 only — afterthought zone), (c) our `/contact`-page LocalBusiness + 5-city service area body copy already does the geo signaling. We'll mention "Inland Empire" in the h1, body, and OG description — just not in the title.

---

## 2. Search intent classification

**Primary keyword intent: COMMERCIAL** (0.488) with strong navigational foreign intent (0.321). This is a **split-personality keyword** — users land here for three reasons:

1. **Commercial vetting** (~50%) — business owners evaluating whether AI automation is a real category they should hire for.
2. **Navigational** (~30%) — searching for "The AI Automation Agency" specifically (the .ai-domain incumbent at rank #2).
3. **How-to-start-an-agency** (~20%) — people researching the AAA business model itself (Reddit, YouTube, Voiceflow).

**Page job:** Convert the commercial 50% to free-audit submission. Capture the navigational 30% by being a credible alternative ("not just The AI Automation Agency"). Politely lose the 20% how-to-start traffic — they're not our ICP and we won't write listicles for them.

**Implication for layout:**
- Hero must define what we do for the **operator** (not the agency builder) immediately.
- Demonstrate scope through use-case examples (chatbots, missed-call text-back, lead routing) — these are the SERP's most-cited categories (per AI Overview source list + competitor sites).
- Word count high enough to demonstrate competence + earn AI Overview citation eligibility (the SERP has an inline AI Overview at position 1 that quotes 5 sources; we can become one of them).

Sources: `dataforseo_labs_search_intent`, AI Overview body parsed from `serp_organic_live_advanced`.

---

## 3. Live SERP snapshot — primary keyword

**Query:** `ai automation agency`
**Location:** Redlands, California, United States
**Device:** mobile
**Pulled:** 2026-05-12
**Source:** `serp_organic_live_advanced`

### SERP features observed
- **AI Overview (asynchronous, top of SERP):** YES — large 7-element block citing YouTube · Jason Wardrop, theaiautomationagency.ai, Voiceflow, Eliya.io, DesignRush, Innofied, Midsummer Agency, Aloa.co. **Defines AAA's core service categories:** Conversation AI & Chatbots / Workflow Automation / Lead Generation & CRM Automation / Content Automation / Missed Call Text-Back. **We mirror these 5 categories in our "What we deliver" section to maximize AI Overview citation eligibility** — same playbook used on `/free-audit` brief.
- **People Also Ask:** YES — 6 questions. **Notable: most are AAA-business-model questions** ("Can you make money with AI automation Agency?", "Who are the Big 4 AI agents?", "What is the AI Automation Agency Hub?", "What are the top 3 AI agents?", "How to earn $500/day?", "What is the best AI side hustle?"). **Wrong intent for our SMB-operator ICP** — we do NOT mirror these in FAQ. Use them as negative signals (what NOT to write).
- **People Also Search:** YES (2 blocks) — "AI automation agency USA", "White label AI automation agency", "How to get clients for AI automation agency" (block 1, agency-builder); "AI automation agency pricing", "AI automation agency reviews", "AI automation agency Reddit", "AI automation Agency course", "AI automation Agency course free", "AI automation agency services" (block 2 — **`pricing`, `reviews`, `services` are commercial signals worth weaving in body copy**).
- **Discussions & Forums:** YES — 3 Reddit/Quora threads, all AAA-business-model framed.
- **Perspectives:** YES — 12 entries (mostly YouTube/Reddit on the AAA business model). 1 standout: `r/EntrepreneurRideAlong` "Running an AI automation agency for service businesses, here's what's actually working and what isn't" (2026-04-21) — **service-business framing matches our ICP**; signals that the operator-side conversation is happening but not yet owned in organic.
- **Local Pack:** YES, but **buried at rank_absolute 14-15** (two weak entries: Automation Ace 1 review, RMA AI Automation 2 reviews). The Pack is afterthought-positioned for this keyword — not our ranking priority for this pillar, but easy to enter with our existing GBP if Google decides to feature it.
- **Featured snippet:** NO. **Knowledge panel:** NO. **Image pack:** NO. **Video carousel:** YES (3 YouTube results on starting an AAA — informational, not commercial).

### Top organic results (rank_absolute, AI Overview offset by 1)

| Rank | URL | Title | Type | Notes |
|---|---|---|---|---|
| 2 | theaiautomationagency.ai | The Ai Automation Agency | **Agency homepage** | Exact-match domain (.ai). UK-based, 90-day done-for-you model, advisory-only. The brand to beat for navigational searchers. |
| 4 | linkedin.com (Nadia Privalikhina post) | What I learned building an AI Automation Agency... | LinkedIn pulse | Educational/operator commentary |
| 5 | reddit.com/r/automation | "I'm a retail business owner, here's what 'AI automation agencies' really are" | Forum | Skeptical operator perspective ranking page 1 — strong signal that authenticity wins |
| 8 | skool.com | AI Automation Agency Hub | Community / course | $18M+ revenue claim, agency-builder community |
| 9 | xtract.framer.ai | Xtract — AI automation agency framer template | **Framer template** | Page-1 organic for a TEMPLATE = how much real-agency competition there isn't |
| 11 | voiceflow.com/blog/ai-agency | How To Start An AI Automation Agency In 7 Days | Blog | Tool-vendor content marketing |
| 13 | facebook.com (Dan Martell post) | Want to start an AI automation agency? | Social post | Agency-builder framing |
| 16 | brihaspatitech.com | AI Automation Agency | India-based services agency | One of only ~2 actual service-delivery agency pages on page 1 |

### Strategic SERP read
- **Only 2 real service-delivery agency pages on page 1: theaiautomationagency.ai (#2) and brihaspatitech.com (#16).** The rest are how-to-start-a-business content. **Content gap to own:** a U.S.-based, locally-anchored, **operator-facing** AI automation agency page that explicitly serves service businesses, names categories, prices transparently, and uses the AI Overview's own taxonomy.
- The Reddit-thread skepticism at #5 ("75% of AI agencies are glorified white-labelers") signals operators are tired of being sold to. **Anti-vapor positioning** — concrete deliverables with operational defensibility — is the winning frame, parallel to the `/free-audit` anti-tool framing.
- The Inland Empire angle is **completely undefended** on this SERP. Every page-1 organic is national/global/listicle.

---

## 4. Competitor content analysis

Two competitor AI Automation pages parsed via `on_page_content_parsing`. One competitor (`midsummer.agency/ai-digital-agency/`) returned a parser error and is excluded.

### The Ai Automation Agency — `theaiautomationagency.ai` (organic rank 2 — the brand-to-beat)
- **H1:** "Done-for-you AI / Plan. Build. Deploy. / In just 90 Days"
- **H2 outline:** Why Most UK Companies (Fail with AI) → AI fully integrated within 90 days → Why Choose AI Automation → AI in Business → The AI Automation Agency (about) → We Know the Systems → Don't Fall Into the AI Trap → We Create Hands-Off AI Systems → Leading AI Companies We Work With → Simple Flexible Pricing → Testimonials → FAQs (8) → Expert Team → Latest Posts → Final CTA
- **Value props:**
  - "Done-for-you in 90 days"
  - "Money back guarantee"
  - "£45 million in combined client revenue, last two years" (specific, defensible if asked)
  - **Anti-vendor moat:** "Many AI systems cost large monthly fees but what most businesses don't know is that the same agents we can build and deploy for a fraction of the price" — the exact same anti-vapor frame we're adopting.
- **Pricing structure (3 tiers):** "£call" (90-day done-for-you) / "£call" (ongoing monthly) / **"£87/mo" (Expert AI support, daily access)** — only one named price; the rest hidden behind "call"
- **FAQ:** 8 Q&As — "What does the agency offer?" / "Do I need technical expertise?" / "Who is this for?" / "What results can I expect?" / "What tasks can be automated?" / "Will this replace my team?" / "How do you choose the right tools?" / "What's your process?"
- **Word count:** ~870 words (long pillar)
- **Differentiator they own:** UK market + 90-day fixed-window + money-back guarantee. **Weakness:** UK-only (we own US/IE), inflated client claims ("£45M" with no breakdown), confused-positioning (advisory-only but also "done-for-you" — pick one)

### Brihaspati Tech — `brihaspatitech.com/ai/ai-automation-agency/` (organic rank 16 — India services agency)
- Parser was not run on this one (token budget); inspection from SERP description: services-led, India-based, low domain authority. Not a strategic competitor for us; mentioned for completeness.

### Synthesis — content gaps we can own
1. **Inland Empire local moat.** Zero competitors on page 1 (or page 2) anchor the Inland Empire or even California. We name 5 cities + state.
2. **Operator-facing (not agency-builder).** SERP is bloated with "how to start an AAA" content. We write for the **buyer**, not the operator.
3. **AI Overview category alignment.** We hit all 5 AI-Overview-cited categories explicitly (Conversation AI & Chatbots / Workflow Automation / Lead Generation & CRM Automation / Content Automation / Missed Call Text-Back) — earning citation eligibility.
4. **Concrete tier link to the plan pages.** Competitors hide pricing behind "call" or quote $5K–$40K (Chatter Buzz from `/standard-plan` brief). Our $1,500 Standard + $3,000 Premium are visible upstream on the homepage and one click away. We tease the plans from this pillar.
5. **Real-platform demonstration.** Competitors describe abstract systems. We point at concrete platform capabilities from the locked plan spec (e.g., "AI-drafted review responses (manager-approved)" from the Standard plan; "calendar sync (Google / Housecall Pro / Jobber / ServiceTitan)" from Premium) — and frame those capabilities as proof that AI automation is something we already ship, not vaporware.
6. **No competitor pairs Local SEO + AI Automation under one roof.** The cross-pillar link (one body mention each to `/local-seo` and `/full-service-marketing`) is a uniquely-ours topical-authority signal.
7. **Word count target: 1,400–1,700 words** (above competitor median of ~870; within the dispatch's 1,200-2,000 pillar band; long enough for AI Overview citation eligibility and to demonstrate scope across the 8 Tier 3 sub-services).

---

## 5. Local Pack & geo-grid (Local Falcon)

**Local Pack present in SERP for `ai automation agency`?** Technically yes — but **buried at rank_absolute 14-15** behind AI Overview + 13 organic results, with only 2 entries (1 review and 2 reviews). This is **afterthought-zone** Local Pack, not strategic.

**Geo-grid scan — SKIPPED for this pillar (per dispatch authority: at most 1 new scan across all 3 pillars; allocated to `/local-seo`).**
- The homepage scan `6e49924caa796f1` (5×5 at 2 mi, centered Redlands, keyword `marketing agency inland empire`) and the new `/local-seo` scan (`0005bd405af445e` — see Local SEO pillar brief §5) cover the brand's overall geographic visibility adequately.
- AI Automation's SERP rewards content authority + AI Overview eligibility, not Map Pack rank — the credit allocation is correct.

---

## 6. Recommended page structure

### Slug / route
`app/ai-automation/page.tsx` (locked per CLAUDE.md §0)

### `<title>` (≤60 chars, brand-suffixed)
`AI Automation Agency · Inland Empire | SoftwareStrategists`
*(57 chars — verified)*

### `<meta name="description">` (140–160 chars)
`AI automation agency for Inland Empire service businesses — chatbots, lead routing, review responses, and workflows that ship. Get a free audit.`
*(146 chars — verified)*

### `<h1>` (single, ≤70 chars)
`The Inland Empire's AI Automation Agency`
*(40 chars)*

### `<h2>` outline — 7 sections

1. **Hero — operator-facing value prop + primary CTA** — h2 (subhead): `AI that ships, for service businesses across the Inland Empire.`
   - 1-line value prop: "We build AI workflows that handle real work — lead intake, missed-call text-back, review drafting, scheduling — and run them on the same platform we use for local SEO and reviews. Built for HVAC, plumbing, roofing, garage door, and other service businesses across Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland."
   - Primary CTA → `/free-audit` ("Start with a free audit")
   - Secondary text link → `/contact` ("Or talk to us first")
   - Quick value-prop bullets (3-4): "Built for service businesses · One automation, deployed in weeks · Runs on the same dashboard as your local SEO + reviews · No vapor, no vendor lock-in"

2. **What "AI automation" actually means** — h2: `What AI automation means when we say it.`
   - 100-150 words: define AI automation in plain English. Explicitly contrast with **AI-the-chatbot** (people often mean ChatGPT when they say "AI"). Reference the AI Overview's own definition framing without copying it. Plant the keywords `ai automation services`, `ai automation for local business` naturally.
   - 1 internal-link body mention: `/local-seo` ("Most of our AI automation work runs underneath the same platform we use for [local SEO](/local-seo) — one dashboard, one operator, no integration tax.")

3. **What we deliver — 5 AI automation categories** — h2: `Five things we automate for service businesses.`
   - Mirror the AI-Overview-cited 5 categories explicitly. Each gets a small subsection with eyebrow label (same uppercase tracking-wide pattern Standard/Premium use, **NOT h3** — protects heading hierarchy):
     - **Conversation AI & chatbots** — Site chat that books appointments and answers FAQs.
     - **Workflow automation** — Connecting your CRM, calendar, email, and SMS so the same data doesn't get re-typed.
     - **Lead generation & CRM automation** — Capturing leads, scoring them, and routing them.
     - **Content automation** — Drafting review responses, social posts, and follow-up emails.
     - **Missed-call text-back** — Automatic SMS when a missed call hits the business number.
   - Each subsection includes 1-2 sentences of plain-English description + 1 sentence on what platform feature inside our Standard/Premium plan delivers it.

4. **AI automation services we ship** — h2: `AI automation services we ship in the Inland Empire.`
   - This is the **Tier 3 service-name surface area** for Phase 2. Render 8 services as `<ServiceCard>` plain-text references (NO `href` — per dispatch hard constraint).
   - **PROPOSED 8 Tier 3 service names — FLAGGED for Human CEO review** (see §6.5 below).

5. **How the platform delivers it** — h2: `How AI shows up in the platform.`
   - Tease the connection to Standard/Premium. **One sentence with link to each plan page**:
     - "Most clients run AI automation as part of the [Standard plan](/standard-plan) — the platform ships with AI-drafted review responses (manager-approved), automated review request systems, post scheduling, and lead routing into one inbox."
     - "Premium adds [the lead capture and self-booking layer](/premium-plan) — smart lead capture form widget, auto-reply mode, self-booking calendar, calendar sync with Housecall Pro, Jobber, and ServiceTitan."
   - 2-3 bullets calling out **bullets phrased exactly as on the plan pages** (per dispatch hard constraint — no paraphrasing):
     - "AI-drafted review responses (manager-approved)" *(from Standard, Category C bullet 14)*
     - "Universal lead inbox (calls, GBP messages, forms)" *(from Standard, Category B bullet 10)*
     - "Call tracking with dynamic phone numbers" *(from Standard, Category B bullet 12)*
     - "Smart Lead Capture form widget" *(from Premium, Category B bullet 7)*
     - "Auto-Reply mode (typical hours + callback promise)" *(from Premium, Category B bullet 9)*

6. **Why us — Inland Empire moat** — h2: `Why an Inland Empire AI automation agency, not a national one.`
   - 3 differentiators, ~50 words each:
     - **Local context.** We know your competitor list, your call volume rhythms, and the seasonal patterns (HVAC summer, roofing post-rain) that decide which automation matters first.
     - **One roof.** Local SEO, reviews, content, AI automation — all on one platform, one strategist, one invoice. Most agencies bolt AI on top of a marketing stack they don't own.
     - **Honest scope.** We won't sell you a chatbot you don't need. The free audit is where we tell you whether AI automation moves your number or not.
   - **Cross-pillar weave (one each):** "...most of our AI automation work pairs naturally with [local SEO](/local-seo)..." and "...for clients who want the whole stack, see [full-service marketing](/full-service-marketing)..."
   - One body link to `/about` ("Learn how we work.")

7. **FAQ** — h2: `AI automation, common questions.`
   - 5 Q&A pairs (see §6.5). Wrap in `FAQPage` JSON-LD.

8. **Final CTA strip** — embedded after FAQ; not a separate h2 (final section visual treatment, not new heading).
   - Primary → `/free-audit`. Secondary → `/contact`. Tel: +1-909-601-1475.

### Word count target
**1,400–1,700 words** total visible body copy (heading text + plain prose). Well within the dispatch's 1,200-2,000 band; sized for AI Overview citation eligibility + 8-service breadth without bloat.

### 6.5 — PROPOSED Tier 3 service names (8) — **FLAGGED FOR HUMAN CEO REVIEW**

Each becomes a Phase 2 page at `/ai-automation/<slug>`. Pillar renders them as plain-text `<ServiceCard>` references (no hrefs in Phase 1).

| # | Tier 3 service name | Proposed Phase 2 slug | Maps to platform feature |
|---|---|---|---|
| 1 | Missed-call text-back automation | `/ai-automation/missed-call-text-back` | Standard B10 (lead inbox) + B12 (dynamic phone) |
| 2 | AI-drafted review responses | `/ai-automation/ai-review-responses` | Standard C14 (AI-drafted review responses, manager-approved) |
| 3 | Automated review request sequences | `/ai-automation/automated-review-requests` | Standard C16 (automated review request system) |
| 4 | Smart lead-capture form widget | `/ai-automation/smart-lead-capture` | Premium B7 (smart lead capture form widget) |
| 5 | Self-booking calendar with CRM sync | `/ai-automation/self-booking-calendar` | Premium B10–B11 (self-booking + calendar sync) |
| 6 | Universal lead inbox with call tracking | `/ai-automation/universal-lead-inbox` | Standard B10 + B12 |
| 7 | AI chatbot for service businesses | `/ai-automation/ai-chatbot` | Currently delivered as a custom workflow in Premium; would become a productized service in Phase 2 |
| 8 | Workflow automation (CRM ↔ calendar ↔ SMS) | `/ai-automation/workflow-automation` | Premium B11 (calendar sync — Google / Housecall Pro / Jobber / ServiceTitan) + custom workflows |

**Defensibility flags for Human CEO:**
- All 8 map to either existing platform capabilities or natural extensions of them. None invent new product surface.
- Slug-style locked: short, keyword-leading, no stop words, no plurals (consistent with CLAUDE.md §0 slug rules).
- 8 services = exactly the Phase 2 count CLAUDE.md §0 reserves for the AI Automation pillar.

### FAQ section — 5 Q&A pairs

Skipping PAA mirroring (PAA is dominated by agency-builder queries — wrong ICP). FAQ targets buyer-side pre-conversion concerns.

1. **Q:** *What's the difference between AI automation and just using ChatGPT?*
   **A draft:** ChatGPT is a tool. AI automation is what happens when that tool is wired into your business — your calendar, your CRM, your SMS, your review queue — so the work happens without anyone having to log in. We don't sell ChatGPT access. We build the wiring around tools like it.

2. **Q:** *Will AI automation replace my team?*
   **A draft:** No, and we'll push back if a prospect suggests that's the goal. AI automation is best at repetitive, low-judgment work — drafting review responses, routing leads, sending appointment reminders, handling missed calls — so your team can focus on the high-judgment work (estimating, selling, problem-solving). When a job has a real "this needs a human" moment, our automations escalate to a person every time.

3. **Q:** *What does AI automation cost?*
   **A draft:** Most AI automation work ships as part of the [Standard plan](/standard-plan) at $1,500/mo — that includes the universal lead inbox with call tracking, AI-drafted review responses, automated review request system, and post scheduling. If you want the smart lead-capture form widget, self-booking calendar, and CRM integrations (Housecall Pro / Jobber / ServiceTitan), those ship with the [Premium plan](/premium-plan) at $3,000/mo. We start every engagement with a free audit so we can tell you what's actually worth automating first.

4. **Q:** *Can you automate something specific to my business?*
   **A draft:** Probably, yes. Most service businesses have 3-5 repetitive workflows that eat staff hours — and most of them are automatable. The free audit identifies them. If a custom workflow is in scope, we'll quote it after the audit.

5. **Q:** *Do you work with businesses outside the Inland Empire?*
   **A draft:** Our primary service area is the Inland Empire — Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland — and most clients are within a 30-minute drive. AI automation work is largely remote, so we work with select California-wide businesses too. Outside California, send a message and we'll let you know.

---

## 7. Structured data (JSON-LD)

**Required on this page (in addition to globally-mounted `Organization` from `app/layout.tsx`):**

### `Service` — required
Uses `buildService()` from `lib/seo/json-ld-builders.ts`. **No `offerPrice`** — pillar pages do not expose a fixed monthly price; pricing teases to plan pages.

- `@type`: `Service`
- `@id`: `https://www.softwarestrategists.com/ai-automation#service`
- `name`: `AI Automation`
- `serviceType`: `AI Automation` (matches name; no override needed)
- `description`: `AI automation services for Inland Empire service businesses — chatbots, lead routing, review drafting, missed-call text-back, workflow automation, and self-booking. Delivered through one platform alongside local SEO and reviews.`
- `provider`: `{ "@id": "https://www.softwarestrategists.com/#localbusiness" }` via `providerRef` parameter
- `areaServed`: handled by builder (5 cities)
- `url`: `https://www.softwarestrategists.com/ai-automation`
- **NO `offerPrice` and NO `offer`** — pillar does not sell a single SKU; per `buildService()` design, both are optional → omit them.

### `FAQPage` — required
- `mainEntity`: 5 `Question` items, each with `acceptedAnswer.text` matching visible FAQ copy verbatim

### `BreadcrumbList` — OPTIONAL (recommended)
Pillar pages are still single-level under root, so CLAUDE.md §4 does not strictly require it. **Recommendation: include it anyway** to seed the pattern for Phase 2 Tier 3 pages — Frontend's `buildBreadcrumbList()` already exists in the builders. Single-item breadcrumb: `[{ name: "AI Automation", url: "https://www.softwarestrategists.com/ai-automation" }]` — or skip the breadcrumb on the pillar and only add it on Phase 2 children (cleaner; AI CEO call OK).

### Explicitly NOT on this page
- `LocalBusiness` — referenced by `@id` via `Service.provider` only. Do not re-emit the full block.
- `Organization` — globally inherited from `app/layout.tsx`.

---

## 8. Internal links — required on this page

All targets are Phase 1 shipped or planned-Phase-1 routes. **No Tier-3+ links** per CLAUDE.md §0 phase-leak rule.

### Hero
- `/free-audit` (primary CTA button)
- `/contact` (secondary text link)
- Tel: `+1-909-601-1475` → `tel:+19096011475` (visible mobile-friendly)

### Body
- `/local-seo` — one natural body mention in §2 ("What 'AI automation' actually means") AND a cross-pillar mention in §6 ("Why us")
- `/full-service-marketing` — one natural body mention in §6 ("Why us")
- `/standard-plan` — one body link in §5 ("How the platform delivers it") AND one mention in FAQ #3
- `/premium-plan` — one body link in §5 ("How the platform delivers it") AND one mention in FAQ #3
- `/about` — one body link in §6 ("Learn how we work")

### Final CTA
- `/free-audit` (primary)
- `/contact` (secondary)
- Tel: same as hero

### 5-city mention
Plain text in hero subhead + §6 differentiator copy. No links (cities don't exist as routes until Phase 4).

### Explicitly NOT on this page
- **No hrefs on the 8 Tier 3 service names in §4.** They are rendered as `<ServiceCard>` plain-text references only (per CLAUDE.md §0 phase-leak rule and the Phase 1 type-safe guard on `<ServiceCard>` having no `href` prop).

---

## 9. Open Graph / Twitter

- **og:title** (≤60 chars): `AI Automation Agency · Inland Empire` *(38 chars)*
- **og:description** (≤200 chars): `AI automation for Inland Empire service businesses — chatbots, lead routing, review drafting, missed-call text-back, workflow automation. Delivered on one platform alongside local SEO.` *(190 chars)*
- **og:image**: 1200×630. Reuse homepage OG asset if it exists; otherwise omit until Phase 1 polish (matches `/free-audit` and `/contact` decision pattern).
- **og:url**: `${NEXT_PUBLIC_SITE_URL}/ai-automation`
- **og:type**: `website`
- **twitter:card**: `summary_large_image`
- **twitter:title** / **twitter:description** / **twitter:image**: mirror OG.

---

## 10. Notes for Frontend agent

- **Plan-bullet phrasing must be verbatim** when §5 references platform features — no paraphrasing per dispatch hard constraint. Pull from `/standard-plan` brief §6.5 (21 bullets, grouped A-E) and `/premium-plan` brief §6.5 (23 incremental bullets, grouped A-E).
- **`<ServiceCard>` plain-text only** for the 8 Tier 3 services. The component has no `href` prop in Phase 1 (type-safe phase-leak guard — confirmed per dispatch authority).
- **AI Overview citation eligibility:** the 5 categories in §3 must appear with the AI Overview's exact noun phrasing (Conversation AI & Chatbots, Workflow Automation, Lead Generation & CRM Automation, Content Automation, Missed Call Text-Back) — these are the citation hook for Google's AI Overview generator.
- **No fabricated metrics.** Especially: no "X workflows deployed" or "Y million in client revenue" — competitor `theaiautomationagency.ai` uses "£45M in combined revenue" as a moat; we explicitly skip this until we have defensible attribution.
- **No fabricated testimonials.** Same rule as homepage; if Frontend adds a testimonials section, it ships empty or omits.
- **Tappable phone** in hero and final CTA. `+1-909-601-1475` → `tel:+19096011475`.
- **5-city service area** visible in body (§1 hero subhead).
- **GA4 tag (`G-5V1G92HRCM`)** already in `app/layout.tsx` — do NOT re-inject.
- **Heading hierarchy:** h1 → h2s only. Use eyebrow-label spans for the 5 category labels in §3 and the 8 service names in §4 (matches Standard/Premium plan visual treatment).
- **Mobile-first:** test at 375px viewport; the 5-category grid in §3 should stack vertically on mobile.
- **Every `<img>` needs descriptive `alt`** (decorative icons = `alt=""`).

---

## 11. Cited MCP calls (audit trail)

All calls made 2026-05-12:
1. `dataforseo_labs_google_keyword_overview` — 18 candidates across all three pillars (shared call). AI Automation rows: `ai automation agency`, `ai automation inland empire`, `ai workflows for small business`, `ai automation for local business`, `ai automation services`, `small business ai automation`.
2. `dataforseo_labs_search_intent` — 12 candidates (shared with all pillars). AI Automation rows: `ai automation agency`, `ai automation services`, `small business ai automation`, `ai workflows for small business`.
3. `dataforseo_labs_bulk_keyword_difficulty` — 10 candidates (shared). AI Automation rows: `ai automation agency` (KD 16), `ai automation services` (blank), `small business ai automation` (blank), `ai workflows for small business` (blank).
4. `serp_organic_live_advanced` — `ai automation agency`, Redlands mobile, depth 10, PAA depth 1.
5. `dataforseo_labs_google_keyword_suggestions` — seed `ai automation agency`, SV>50 filter; surfaced `ai automation agency services` (KD 5, 210/mo).
6. `dataforseo_labs_google_keyword_ideas` — seed `["ai automation agency", "small business ai automation"]` — **noisy result set** (returned generic AI terms like `character ai`, `google ai`); not usable for keyword selection but documented for completeness.
7. `on_page_content_parsing` — `theaiautomationagency.ai` — used in §4.
8. `on_page_content_parsing` — `midsummer.agency/ai-digital-agency/` — **FAILED** (parser error: "Cannot read properties of undefined").

**Local Falcon:** zero new calls for this pillar (credit allocated to `/local-seo`).

---

## 12. Publish-blockers / things that must be true before merge

Per CLAUDE.md §4:
- [ ] Unique `<title>` ≤60 chars matches §6
- [ ] `<meta name="description">` 140–160 chars matches §6
- [ ] Canonical: `${NEXT_PUBLIC_SITE_URL}/ai-automation`
- [ ] `<meta name="robots" content="index,follow">`
- [ ] Open Graph + Twitter per §9
- [ ] `Service` JSON-LD per §7 (no `offerPrice`, `providerRef` set, `@id` stamped)
- [ ] `FAQPage` JSON-LD with §6.5 FAQ verbatim
- [ ] NO `LocalBusiness` JSON-LD on this page (referenced by `@id` only)
- [ ] Single `<h1>` matching §6
- [ ] All internal links per §8 resolve to Phase 1 routes
- [ ] Tier 3 service names rendered as plain-text `<ServiceCard>` (NO hrefs)
- [ ] Plan-bullet phrasing verbatim where referenced (§5)
- [ ] 5-city service area visible in body
- [ ] GA4 single mount (Workflow B)
- [ ] Mobile Lighthouse SEO ≥ 95, Performance ≥ 90 (Workflow B)
- [ ] **Tier 3 service names reviewed by Human CEO** (§6.5)

---

## 13. Open questions for AI CEO / Human CEO

1. **Tier 3 service names** (§6.5) — Human CEO sign-off on the 8 proposed names before Phase 2 dispatches author them.
2. **Breadcrumb decision** (§7) — include single-item breadcrumb on pillar pages, or wait until Phase 2 Tier 3 children where breadcrumb is actually multi-level? **SEO Agent recommends: omit on pillar pages; emit only on Tier 3 children.**
3. **AI chatbot scope** (proposed Tier 3 #7) — current plan spec ships this as a custom workflow in Premium; do we want to productize it as a Phase 2 page? Default: yes (it's the SERP's most-searched AI Automation use case).

---

*End of AI Automation pillar brief.*

---