# About brief

> **Page identity**
> - Slug: `/about` (locked per CLAUDE.md §0)
> - Tier: 1
> - Page type: Brand / story / "why us" trust page
> - Site: SoftwareStrategists — Marketing & AI Automation Agency
> - Service area: Inland Empire, CA (Redlands, San Bernardino, Loma Linda, Yucaipa, Highland)
> - Brief author: SEO Agent (Workflow A — lightweight dispatch)
> - Brief date: 2026-05-12

---

## 0. REVISION NOTE — Plan rename (2026-05-12)

Where this brief references "Premium" as a plan-name in visible body
copy (§6 paragraph-2 "Standard and Premium are month-to-month"),
implement as **"Flagship"** in `app/about/page.tsx`. The URL slug
`/premium-plan` is unchanged per CLAUDE.md §0 slug freeze, so the §8
internal-links note ("No links to `/standard-plan` or `/premium-plan`")
remains accurate as written.

---

## 1. Target keyword

### Primary keyword
**`inland empire marketing agency about`** — *but only nominally.*

| Metric | Value | Source |
|---|---|---|
| Search volume | Not returned (empty from `keyword_overview`) | `dataforseo_labs_google_keyword_overview` |
| Brand variant 1: `about softwarestrategists` | Not returned (empty) | `dataforseo_labs_google_keyword_overview` |
| Brand variant 2: `softwarestrategists about` | Not returned (empty) | `dataforseo_labs_google_keyword_overview` |
| Search intent (`about softwarestrategists`) | informational (0.963) | `dataforseo_labs_search_intent` |

**Decision: this is a "no-SERP-target" brand page.** All three candidate queries returned zero indexed Ads volume. This is consistent with the homepage and contact briefs, both of which found brand seeds empty. The page's SEO job is NOT to rank for a competitive head term — it is to:
- Capture branded "about [company]" searches once GSC indexes the brand (organic, post-launch);
- Carry E-E-A-T trust signals (Experience, Expertise, Authoritativeness, Trustworthiness) that Google reads across the whole domain;
- Convert nav-click visitors who are vetting us before they reach out.

### Secondary keywords (body-copy only, no anchor)
None. Brand pages don't anchor on commercial terms — that would dilute the homepage's `marketing agency inland empire` capture and risks duplicate-h1 cannibalization. Body copy will use "Inland Empire marketing agency" once or twice naturally.

---

## 2. Search intent classification

**Intent: INFORMATIONAL/NAVIGATIONAL.** Visitor clicked "About" from the nav — they're not in research mode for the head term, they're vetting us as a known entity. Probability 0.963 informational on the closest brand variant.

**Page job:** Establish credibility and local authenticity. Move the qualified visitor from "About" → "/free-audit" (primary CTA from a trust page) or "/contact" (secondary).

---

## 3. SERP snapshot
No SERP snapshot — none of the candidate queries had a populated SERP worth analyzing. Documented for the audit trail.

---

## 4. Competitor about-page analysis

Two competitor about-pages parsed (`on_page_content_parsing`).

### Moxie Creative Solutions — `needmoxie.com/about-moxie`
- **H1:** "About Moxie Creative Solutions"
- **H2 outline:** "The IE's Marketing Agency. Built for Service-Based Businesses" → "We start with a 30-minute diagnostic, not a sales pitch" → "Who We're a Good Fit For" → "Marketing Doesn't Need to be Complicated"
- **Anchor differentiator:** "Not based here. From here." — origin-local positioning. Founder named (Stephanie Munson, LinkedIn link). Founding year named (2018). Certification named (WOSB).
- **Trust signals:** founder LinkedIn, podcast features, case-studies link, "no 6-month retainers", "no 'trust the process' without proof."
- **Word count:** ~360 words
- **CTAs:** "30-minute diagnostic" (soft entry — anti-sales-call framing)
- **Pattern they own:** Founder voice + concrete local roots + anti-big-agency positioning + identify-the-problem-first framing

### Ben Worthen — `benworthen.com/about`
- **H1:** "About our Digital Agency"
- **H2 outline:** "About US" → "Do You WANT TO WORK WITH A TEAM…" → "How we work harder for you" → "Why Security Matters" → "How you're getting more with us" → "We Also Give FREE Workshops & Talks"
- **Anchor differentiator:** Security credentials + Inland Empire origin + "ZERO sales people" + "white-label for a dozen of the biggest agencies in Southern California"
- **Trust signals:** "50+ websites in different industries" / "every team member has a security credential" / "more content than any agency" — most are unverifiable claims (we do NOT mirror)
- **Word count:** ~1,100 words (long for an about page)
- **CTAs:** Phone (951) 290-3885 + email + FREE workshops
- **Pattern they own:** Technical-depth-as-trust + counter-positioning against big agencies + free-value-first lead magnet

### Synthesis — what we adopt, what we skip
1. **Adopt:** Moxie's "identify the problem first, not the pitch" framing. Fits our anti-tool / honest-positioning pattern from `/free-audit`.
2. **Adopt:** Local-roots framing — "from the Inland Empire, not just serving it." We have legitimate Redlands GBP, we live the claim.
3. **Adopt:** Counter-positioning against LA/OC agencies (homepage FAQ #5 already does this — `/about` reinforces it deeper).
4. **Skip:** Moxie names founder + founding year. **We CANNOT — pending Human CEO confirmation (see Open Questions).**
5. **Skip:** Worthen's unverifiable trust signals ("50+ websites", "every team member has a security credential", "white-label for a dozen big agencies"). Per CLAUDE.md §4 honesty rule, we do not invent these.
6. **Word count target:** **350–500 words.** Median of parsed (~360 and ~1,100). We err short because we have less to honestly claim than Worthen, and a brand page that pads with vague copy reads as filler.

---

## 5. Local Pack & geo-grid (Local Falcon)

**Skipped — no Local Pack on any About-page query.** The page does not target a local-pack-relevant keyword. Homepage scan `6e49924caa796f1` covers geographic relevance for the brand at large.

---

## 6. Recommended page structure

### Slug / route
`app/about/page.tsx` (locked per CLAUDE.md §0)

### `<title>` (≤60 chars, brand-suffixed)
`About SoftwareStrategists · Inland Empire Marketing Agency`
*(58 chars — verified)*

### `<meta name="description">` (140–160 chars)
`SoftwareStrategists is an Inland Empire marketing and AI automation agency built for service-area businesses in Redlands and the surrounding cities.`
*(149 chars — verified)*

### `<h1>` (single, ≤70 chars)
`About SoftwareStrategists`
*(25 chars)*

### `<h2>` outline — 3 sections (Team section flagged optional pending Human CEO sign-off)

1. **Our story** — h2: `Built in the Inland Empire, for the Inland Empire.`
   - 1–2 paragraphs (~120 words) describing the brand's positioning and origin **without making fabricable factual claims**.
   - Anchor on the Redlands location, the 5-city service area, and the deliberate choice to focus on AI-era marketing for service-area businesses.
   - **Avoid:** founder name, founding year, "we've been doing this for X years", headcount, client count. (Open Q #1 below.)
   - **Acceptable:** "We're a marketing and AI automation agency based in Redlands, California. We work with service businesses across the Inland Empire — the people who fix HVAC systems, install roofs, manage rental properties, run shops downtown. Local SEO, AI automation, and full-service marketing, all from people who actually live here."

2. **How we work** — h2: `How we work.`
   - 3 short paragraphs (~150 words total) describing the *approach*, not the *biography*. Defensible because it describes a method, not unverifiable history.
   - Paragraph 1: **Identify the problem first.** Mirrors Moxie's strongest pattern. "Before we talk about retainers or scope, we figure out what's actually blocking your growth — usually it's positioning, local visibility, or conversion. We tell you which one." Links naturally to `/free-audit`.
   - Paragraph 2: **No long contracts, no surprise scope.** Mirrors the plans pages — Standard and Premium are month-to-month per dispatch.
   - Paragraph 3: **You talk to the people doing the work.** Counter-positioning against larger agency layers.

3. **Who we work with** — h2: `Who we work with.`
   - 4–6 short bullets describing the ICP (no fabricated counts):
     - Service-area businesses in Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland
     - Owners who get referrals but want a more predictable lead source
     - Local businesses that want to use AI without buying a stack of disconnected tools
     - Companies that want clear monthly reporting, not a black-box agency
     - SMBs that have a website but aren't sure if it's helping them
   - End with a clear two-CTA strip: primary → `/free-audit`, secondary → `/contact`.

### OPTIONAL section 4 — Team
**FLAGGED FOR HUMAN CEO REVIEW.** Default = OMIT. See Open Q #1.

If Human CEO confirms team facts (names, roles, photos with permission), Frontend can add an h2: `Who's behind SoftwareStrategists.` Until then, omit — a "Meet the team" section with stock photos or vague "Our team of experts" copy is the worst-case brand signal.

### Word count target
**350–500 words** total visible body copy.

### No FAQ section
A brand page does not benefit from an FAQ — that surface lives on `/`, `/free-audit`, and the plan pages. Adding one here would dilute the page's purpose (convert nav-clicks, not capture long-tail).

---

## 7. Structured data (JSON-LD)

**No new schemas on this page.** The page inherits the global `Organization` JSON-LD from `app/layout.tsx`. That's enough.

### Explicitly NOT on this page
- `LocalBusiness` — only `/` and `/contact` emit the shared `@id`. About inherits Organization globally.
- `Person` — would require named founder/team. Pending Human CEO confirmation. Skip until then.
- `Service` — pillar pages.
- `BreadcrumbList` — single-level page; not required per CLAUDE.md §4.

**Optional:** if Frontend wants to demonstrate the `BreadcrumbList` pattern for Phase 2 readiness, a single-level breadcrumb `Home › About` is harmless. Default = omit.

---

## 8. Internal links — required on this page

All targets are Phase 1 shipped routes.

### Body / outbound conversion links
- `/free-audit` — primary CTA (linked in §6 section 2 paragraph 1: "we figure out what's actually blocking your growth — `<a>start with a free audit</a>`")
- `/contact` — secondary CTA (final CTA strip)
- `/ai-automation` — one natural mention in §6 section 1
- `/local-seo` — one natural mention in §6 section 1
- `/full-service-marketing` — one natural mention in §6 section 1

### 5-city mention
Plain text only (no city-page links — Phase 3).

### Explicitly NOT on this page
- No links to `/standard-plan` or `/premium-plan` — about-page traffic is upstream of pricing; tease lives on `/`.

---

## 9. Open Graph / Twitter

- **og:title** (≤60 chars): `About SoftwareStrategists · Inland Empire Marketing Agency` *(58 chars)*
- **og:description** (≤200 chars): `Marketing and AI automation, built in Redlands for service businesses across the Inland Empire. Local roots, transparent pricing, month-to-month plans.` *(151 chars)*
- **og:image**: Reuse homepage OG image (Option A, fastest). Frontend may build a dedicated card later.
- **og:url**: `${NEXT_PUBLIC_SITE_URL}/about`
- **og:type**: `website`
- **twitter:card**: `summary_large_image`; same title/description/image as OG.

---

## 10. Notes for Frontend agent

- **No fabricated team facts.** No founding date. No headcount. No "we've worked with X clients." If Human CEO confirms any of these post-Open-Question-#1, Frontend updates copy; otherwise, ship the "describe the approach, not biography" version.
- **Inland Empire local-roots framing** must read as legitimate (we have a real Redlands GBP — we can say "based in Redlands" without hedging).
- **Phone tappable** if used (footer covers this — body copy doesn't need to repeat). Default: no tel link in body.
- **5-city service area visible** in body copy.
- **GA4 tag** already in `app/layout.tsx` — do NOT re-inject.
- **Heading hierarchy:** h1 → h2s only. No h3 needed at this length.
- **Mobile-first:** 375px viewport tested.

---

## 11. Open questions / FLAGS FOR HUMAN CEO REVIEW

### Open Q #1 — Team & biographical facts
The brief defaults to **OMIT all biographical claims**: no founder name, no founding year, no headcount, no "years in business." This is the strongest defensible position pending Human CEO sign-off.

If the Human CEO confirms any of the following on a per-item basis, Frontend updates copy and Open Q #1 closes:
- Founder name + LinkedIn URL (yes/no)
- Founding year (e.g., "founded in 2024")
- Headcount or "team size" framing
- "We've worked with X clients in the Inland Empire" — only if X is real and attributable

**Default until then:** describe the approach + positioning, not the biography.

### Open Q #2 — Optional Team section
Default = OMIT. Override only if Human CEO confirms named team members + permission to publish their photos/bios.

### Open Q #3 — Single body-link to `/free-audit` vs. final-CTA strip
Brief recommends both: one contextual body-link in §6 section 2, plus a final CTA strip with primary `/free-audit` + secondary `/contact`. Frontend can collapse to a single CTA strip if the body link feels heavy-handed.

---

## 12. Cited MCP calls (audit trail)

All calls made 2026-05-12:
1. `dataforseo_labs_google_keyword_overview` — 8 candidates including `about softwarestrategists`, `softwarestrategists about`, `inland empire marketing agency about` — empty for all three.
2. `dataforseo_labs_search_intent` — 7 candidates; `about softwarestrategists` returned informational (0.963).
3. `on_page_content_parsing` — `needmoxie.com/about-moxie` — used in §4.
4. `on_page_content_parsing` — `parrotslab.com/about` — **FAILED** (`Cannot read properties of undefined`). Substitute used.
5. `on_page_content_parsing` — `benworthen.com/about` — used in §4 as substitute.

**Total: 5 MCP calls for this brief.** (Plus shared keyword/intent calls also used in the plan briefs below.)

---

## 13. Publish-blockers

- [ ] Unique `<title>` ≤60 chars matches §6
- [ ] `<meta name="description">` 140–160 chars matches §6
- [ ] Canonical: `${NEXT_PUBLIC_SITE_URL}/about`
- [ ] `<meta name="robots" content="index,follow">`
- [ ] Open Graph + Twitter per §9
- [ ] Single `<h1>` matching §6
- [ ] **NO `LocalBusiness`, `Service`, `Person`, or `FAQPage` JSON-LD on this page.** Organization inherits globally; no new schemas required.
- [ ] All internal links per §8 resolve to Phase 1 routes
- [ ] No fabricated biographical facts in body copy (Open Q #1)
- [ ] 5-city service area visible in body
- [ ] GA4 single mount (verified via Workflow B)
- [ ] Mobile Lighthouse SEO ≥ 95, Performance ≥ 90 (Workflow B)

---