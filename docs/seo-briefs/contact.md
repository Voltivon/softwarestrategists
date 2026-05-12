# SEO Brief: Contact Page (`/contact`)

> **Page identity**
> - Slug: `/contact` (locked per CLAUDE.md §0)
> - Tier: 1
> - Page type: Contact page — canonical destination for visitors completing the funnel from homepage / pillar pages / GBP
> - Site: SoftwareStrategists — Marketing & AI Automation Agency
> - Service area: Inland Empire, CA (Redlands, San Bernardino, Loma Linda, Yucaipa, Highland)
> - Brief author: SEO Agent (Workflow A — lightweight dispatch)
> - Brief date: 2026-05-12

---

## 0. REVISION NOTE — Plan rename (2026-05-12)

The visible display name of `/premium-plan` was renamed from "Premium
Plan" → **"Flagship Plan"** (slug unchanged per CLAUDE.md §0 slug
freeze). This brief's §8 internal-link prohibition ("No links to
`/standard-plan` or `/premium-plan`") remains accurate as written —
the slug stays `/premium-plan`; only the visible display name changed.

---

## 1. Target keyword

### Primary keyword
**`marketing agency redlands ca`**

| Metric | Value | Source |
|---|---|---|
| Search volume | Not returned (empty from `keyword_overview` — sub-Ads-threshold regional term) | `dataforseo_labs_google_keyword_overview` |
| Search intent | commercial (0.907 probability) | `dataforseo_labs_search_intent` |
| Keyword Difficulty | not returned (geo-anchored terms typically lack KD) | `dataforseo_labs_bulk_keyword_difficulty` |
| Live SERP | 3-slot Local Pack + 10 organic results returned for Redlands, CA mobile SERP | `serp_organic_live_advanced` |
| CPC | not returned | `dataforseo_labs_google_keyword_overview` |

**Why this primary** (decision rationale):
- The contact page does not realistically rank for high-volume head terms. Its SEO job is to anchor brand + city + contact intent and serve as the LocalBusiness JSON-LD canonical for the entire domain.
- `marketing agency redlands ca` returns a live, fully populated Local Pack + 10 organic competitors → Google treats it as a real local commercial query even when Ads volume data is missing.
- Of the four geo-anchored candidates tested, this one has the highest commercial-intent probability (0.907) and the most explicit city framing — Redlands is our GBP city and the contact page is the most appropriate page on the site to anchor the city.
- Branded variants (`softwarestrategists contact`, `contact softwarestrategists`) all returned empty — zero recorded brand-search volume yet (consistent with the homepage brief, which found the same for brand seeds). When brand volume materializes, this page already captures it via title + h1.

### Secondary keywords (3, ordered by strategic weight)

| Keyword | Volume/mo | KD | Intent | Source |
|---|---|---|---|---|
| `marketing agency redlands` | not returned | not returned | commercial (0.697) | `dataforseo_labs_search_intent` |
| `contact marketing agency inland empire` | not returned | not returned | navigational (0.859) | `dataforseo_labs_search_intent` |
| `marketing agency contact redlands` | not returned | not returned | navigational (0.782) | `dataforseo_labs_search_intent` |

**Why this mix:**
- `marketing agency redlands` — sibling of primary, slightly less explicit but commercial. Natural in body copy.
- `contact marketing agency inland empire` — navigational; we want the page to capture buyers who already know "Inland Empire marketing agency" and are looking for the contact route.
- `marketing agency contact redlands` — navigational, brand-adjacent — earns trickle traffic when our brand is searched alongside a city qualifier.

**Branded terms (explicitly evaluated, all returned no volume):**
- `softwarestrategists contact`, `contact softwarestrategists` — empty from `keyword_overview`. Page will rank for these naturally via title/h1 once GSC indexes it.

---

## 2. Search intent classification

**Primary keyword intent: COMMERCIAL** (probability 0.907) — a Redlands-CA searcher is actively vetting a marketing agency to hire.
**Page-purpose intent overlay: TRANSACTIONAL / NAVIGATIONAL** — visitors arrive at `/contact` either having decided to reach us (transactional) or because they were searching for our brand directly (navigational). The page's job is **convert, not educate.**

Source: `dataforseo_labs_search_intent`.

**Implication for layout:**
- Conversion-led, short page. No long persuasive copy — the homepage and pillar pages do persuasion. The contact page does conversion.
- Form must be above the fold on mobile (or one scroll away).
- Phone number tappable and visible immediately.
- Service-area transparency so out-of-area visitors self-qualify before submitting.

---

## 3. Live SERP snapshot — primary keyword

**Query:** `marketing agency redlands ca`
**Location:** Redlands, California, United States
**Device:** mobile
**Pulled:** 2026-05-12
**Source:** `serp_organic_live_advanced`

### Local Pack (top 3 — present)
| Rank | Business | Address / City | Rating / Reviews | Notes |
|---|---|---|---|---|
| 1 | Marketing 720 | 1255 W Colton Ave #626, Redlands | 5.0 · 3 reviews | Strongest brand positioning (month-to-month GBP/SEO/AI chat — competes directly with our positioning) |
| 2 | Metaphor Marketing & Brand Agency | 19 E Citrus Ave #201, Redlands | 5.0 · 1 review | Same competitor as homepage Local Pack |
| 3 | Victory Points Social | 1752 E Lugonia Ave, Redlands | 5.0 · 11 reviews | "Closed" — limited hours; displaceable |

**Note:** The Redlands-specific Local Pack differs from the `marketing agency inland empire` Local Pack (homepage brief). Both must be considered in geo-grid analysis, but a separate scan is not warranted for the contact page itself — see §5.

### Top 10 organic results (rank_absolute 4–13 due to Local Pack offset)
| Rank | URL | Title | Notes |
|---|---|---|---|
| 1 | icscreativeagency.com/redlands-digital-marketing | Redlands Digital Marketing Agency | Service-area landing page |
| 2 | m.yelp.com/search?find_loc=Redlands,CA | THE BEST 10 MARKETING IN REDLANDS, CA | Directory |
| 3 | hyattward.com | HyattWard Advertising — Redlands, CA 92374 | Local incumbent w/ street address |
| 4 | atomicsocial.com | Largest Marketing Agency in Redlands CA | SEO landing page (article-style) |
| 5 | marketing720.com | Marketing 720: Standardizing Wins into Playbooks | Local Pack #1 also organic — strong domain |
| 6 | aboutredlands.com/categories/104-website-design-branding-web-seo | Redlands CA Website Design, Branding, Web & SEO | Local directory |
| 7 | facebook.com/lexstyle.internet.marketing | Lexstyle (Redlands FB profile) | Social profile |
| 8 | webstract.com/service-locations/redlands-ca | Digital Marketing Agency in Redlands CA | Multi-location agency |
| 9 | m.yelp.com/search?find_desc=Digital+Marketing+Agency&find_loc=Redlands,CA | TOP 10 BEST Digital Marketing Agency in Redlands | Directory |
| 10 | mapquest.com/us/california/spot-marketing-457628803 | Spot Marketing — Redlands, CA | Directory profile |

### SERP features observed
- **Local Pack:** YES (3 slots, all Redlands-based).
- **People Also Ask:** Not surfaced in this depth-10 mobile query.
- **Featured snippet:** NO.
- **Knowledge panel:** NO.
- **Image pack / video carousel:** NO.

---

## 4. Competitor contact-page analysis

Two competitor contact pages parsed (`on_page_content_parsing`). Contact pages are intentionally short on most competitors — this is a navigational/conversion page, not a content page.

### Moxie Creative Solutions — `needmoxie.com/contact`
- **H1:** "Your Marketing Should Bring Customers. If It's Not, Our Inland Empire Marketing Team Will Show You Why."
- **H2/H3 structure:** Subhead → form → "we will respond to all inquiries within 24 hours" → brief positioning paragraph
- **Visible NAP:** Not explicitly visible in the parsed content — relies on form-only contact
- **Form:** Contact form, no embedded map visible in parse
- **FAQ:** None on this page
- **Word count:** ~110 words — extremely short, conversion-focused
- **Differentiator:** Service-area cities named in body copy (Pomona, Upland, Rancho Cucamonga, Claremont)

### Parrots Lab — `parrotslab.com/contact-us/`
- **H1:** "Ready to Transform Your Business Today?"
- **H2 structure:** Hero → Phone Number block → "Book Free Consultation" CTA → FAQ → final CTA
- **Visible NAP:** Phone-led, no street address visible (likely SAB like us)
- **FAQ:** YES — 5 Q&A pairs (SEO-anchored: "Why is SEO important...", "Can SEO work without a strong website", "How long does it take to see results...", "Do you redesign existing websites...", "How do you measure success...")
- **Word count:** ~280 words including FAQ
- **Differentiator:** Treats contact page as a conversion-optimized landing — embedded FAQ that doubles the SEO surface area

### Synthesis — what we adopt, what we skip
1. **Visible response-time copy** — Moxie's "24 hours" works. We adapt with a defensible operational claim (see §6 / Open Questions for AI CEO).
2. **FAQ section IS worth including** — Parrots Lab demonstrates the pattern. Contact pages with FAQs gain a topical surface that pure form-pages don't. **Our FAQ targets contact-specific concerns** (response time, service area, what info to send), NOT the homepage's strategic-SMB FAQ.
3. **Map embed** — Neither competitor parsed shows a map, but we have one as a Frontend component (`<GBPMap />`) and CLAUDE.md §0 specifies the contact page renders it. Visible map is differentiator vs. these competitors.
4. **Word count target:** 350–450 words (above Moxie at 110, near Parrots Lab at 280, sized for the FAQ + NAP + map captions).
5. **No competitor uses `LocalBusiness` JSON-LD on the contact page** (assumption based on the parse — `on_page_content_parsing` doesn't return script tags; not verifiable). We mark ours per CLAUDE.md §4 — schema is the differentiator.

---

## 5. Local Pack & geo-grid (Local Falcon)

**Local Pack present in SERP?** YES (confirmed §3 — 3 slots, all Redlands-based).

### Geo-grid scan — REUSE homepage baseline
**Per dispatch authority: no new scan for the contact page.**

- The homepage brief queued `runLocalFalconScan` report `6e49924caa796f1` (5×5 at 2-mile spacing, centered 34.0556 / -117.1825, keyword `marketing agency inland empire`).
- The contact page does not compete at the SERP level; it's the conversion endpoint of homepage / pillar funnel traffic. A new geo-grid scan for `marketing agency redlands ca` would consume credits without changing the recommended page structure.
- **What changes:** the homepage Workflow B retrieves `6e49924caa796f1`. If the Human CEO later decides to run a Redlands-specific scan for `marketing agency redlands ca`, that's a one-off `runLocalFalconScan` call against the same place_id (`ChIJy-UtOeia4KcRwUHZWCgRJRQ`) — not a brief blocker.

### Local Pack competitors for `marketing agency redlands ca`
| Rank | Business | Reviews | Rating | Notes |
|---|---|---|---|---|
| 1 | Marketing 720 | 3 | 5.0 | Direct positioning competitor; low review count → displaceable with our review velocity |
| 2 | Metaphor Brand Agency | 1 | 5.0 | Same competitor present in homepage scan |
| 3 | Victory Points Social | 11 | 5.0 | "Closed" status — visibility-handicapped |

**Strategic note:** All three Redlands Local Pack incumbents have under 15 reviews. With sustained review acquisition (target 15+ verified Google reviews over 90 days) and an optimized GBP, we have a credible path into this Local Pack alongside the `marketing agency inland empire` Pack the homepage targets.

---

## 6. Recommended page structure

### Slug / route
`app/contact/page.tsx` (locked per CLAUDE.md §0)

### `<title>` (≤60 chars, brand-suffixed)
`Contact SoftwareStrategists · Marketing Agency Redlands CA`
*(58 chars — verified)*

Rationale: Leads with "Contact" (capture brand + contact intent), names the brand, anchors `marketing agency redlands ca` (primary). Within the 60-char cap.

### `<meta name="description">` (140–160 chars)
`Contact SoftwareStrategists — marketing and AI automation agency in Redlands, CA. Serving the Inland Empire. Send a message or call 909-601-1475 today.`
*(151 chars — verified)*

### `<h1>` (single, ≤70 chars)
`Contact SoftwareStrategists`
*(27 chars)*

The h1 is intentionally brand-anchored and short — a contact-page h1 should signal "you've arrived" rather than re-pitch the value prop (which the homepage already did).

### `<h2>` outline — 4 sections (FAQ is the 5th h2 inside section 4)

1. **Hero / NAP block + primary CTA** — h2: `Get in touch with the Inland Empire's marketing & AI automation agency.`
   - Visible NAP: name, city/state, phone (tappable), email (mailto link).
   - List 5 cities in service area visibly.
   - Hours: omitted (per AI CEO call earlier this session — confirmed in dispatch).
   - Phone and email both tappable.

2. **Contact form** — h2: `Send us a message.`
   - `<LeadForm variant="contact" />` (Step 5 component) wires to `/api/contact` (Step 6 Route Handler).
   - Privacy micro-copy beneath submit button: "By submitting, you agree to our `<a href="/privacy-policy">Privacy Policy</a>`."
   - Response-time copy: see Open Questions #1 — pending Human CEO defensibility check.

3. **Service area + map** — h2: `Where we work — the Inland Empire.`
   - `<GBPMap />` embed centered on the GBP listing.
   - Below the map: full sentence naming all 5 cities (Redlands, San Bernardino, Loma Linda, Yucaipa, Highland) plus "and surrounding Inland Empire communities."
   - One body link to `/about` ("Learn how we work").

4. **FAQ** — h2: `Contact questions, answered.`
   - 3 Q&A pairs (see §6.5). Sized smaller than homepage FAQ — homepage already owns the strategic-SMB FAQ surface.
   - Wrap in `FAQPage` JSON-LD.

5. **Final CTA** — embedded inside hero / footer area rather than as a separate h2 — contact pages do not benefit from a "final CTA" the way persuasion pages do, because the form is already the CTA.

### Word count target
**350–450 words** total visible body copy (form labels not counted). Above Moxie (110) and Parrots Lab (~280); below the homepage (850–1,000). Contact pages are short by design.

### FAQ section — 3 Q&A pairs (contact-specific intent)

**Why 3 not 5:** Homepage already carries a 5-question FAQ targeting strategic SMB concerns. Duplicating that intent here dilutes both pages. Contact-page FAQ targets pre-submission concerns specifically.

1. **Q:** *Which cities in the Inland Empire do you serve?*
   **A draft:** We serve Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland directly, plus surrounding Inland Empire communities. Most client work is done remotely with on-site visits scheduled when needed. If you're outside the Inland Empire and want to work with us, send a message — we work with select California-wide clients too.

2. **Q:** *What information should I include when I reach out?*
   **A draft:** The more context you share, the more useful our reply. Helpful details: your business name, your website (if you have one), the main thing you're trying to fix or grow, your current marketing budget (rough range is fine), and the best way to reach you. If you'd rather talk first, call 909-601-1475.

3. **Q:** *Can I just call instead of using the form?*
   **A draft:** Yes. Call 909-601-1475 or email contact@softwarestrategists.com. The form is the fastest way to give us context up front, but calls and emails reach the same team.

**Note on response-time claim:** A 4th question ("How quickly will I hear back?") was considered. Skipped pending Human CEO confirmation of a defensible response-time SLA. See Open Questions #1.

---

## 7. Structured data (JSON-LD)

**Required on this page (in addition to globally-mounted `Organization` from `app/layout.tsx`):**

### `LocalBusiness` — MANDATORY per CLAUDE.md §4
**Why:** The contact page is the structured-data anchor for the entire site's local-business identity. `LocalBusiness` is required here per CLAUDE.md §4.

**Strong recommendation: use a single shared `@id` across homepage + contact = `https://www.softwarestrategists.com/#localbusiness`.** See §10 below for the rationale. Frontend's `lib/business.ts` / `<JsonLd>` component already centralizes this — the same `LocalBusiness` payload should be importable to both routes.

**Required fields (mirror homepage brief §7):**
- `@type`: `LocalBusiness` (or `ProfessionalService` — Frontend picks based on cleanest serialization with `lib/business.ts`)
- `@id`: `https://www.softwarestrategists.com/#localbusiness` ← same as homepage
- `name`: `SoftwareStrategists`
- `image`: OG image URL (same asset as homepage OG, or a contact-page-specific OG image if Frontend builds one — see §9)
- `url`: `https://www.softwarestrategists.com/contact` *(this page's URL, not the homepage's — `url` and `@id` are different fields and serve different purposes; Google de-duplicates by `@id`, the `url` field shows where the entity is rendered)*
- `telephone`: `+1-909-601-1475`
- `email`: `contact@softwarestrategists.com`
- `priceRange`: **omit** (do NOT fabricate — service pricing is plan-tier-dependent and not a fixed range)
- `address` → `addressLocality: "Redlands"`, `addressRegion: "CA"`, `postalCode` omitted (SAB), `addressCountry: "US"`
- `areaServed`: array of 5 cities — Redlands, San Bernardino, Loma Linda, Yucaipa, Highland
- `geo` → `latitude: 34.0556, longitude: -117.1825`
- `openingHoursSpecification`: OMIT (per AI CEO call confirmed in dispatch)
- `sameAs`: GBP profile URL from CLAUDE.md §0
- `aggregateRating`: **OMIT** until real Google reviews exist (0 currently)
- `contactPoint` → optional `ContactPoint` sub-object with `contactType: "customer service"`, `telephone`, `email`, `availableLanguage: "en"` — recommended since this is the contact page

### `FAQPage`
- `@type`: `FAQPage`
- `mainEntity`: 3 `Question` items, each with `acceptedAnswer` → `Answer.text` matching visible FAQ copy verbatim

### `BreadcrumbList`
**NOT required** — `/contact` is a single-level page. CLAUDE.md §4 requires `BreadcrumbList` "on any page deeper than one level." Contact is not deeper than one level.

### Explicitly NOT on this page
- `Service` / `OfferCatalog` — those live on pillar pages.
- `Organization` — already injected globally.

---

## 8. Internal links — required on this page

All targets are Phase 1 shipped routes. **No Tier-3+ links** per CLAUDE.md §0 phase-leak rule.

### Hero / NAP block
- Tel link: `+1-909-601-1475` → `tel:+19096011475` (visible + tappable)
- Mail link: `contact@softwarestrategists.com` → `mailto:contact@softwarestrategists.com`

### Body / supporting copy
- One link to `/free-audit` ("If you'd rather start with a free audit of your current marketing, you can `<a>request one here</a>`.") — parallel CTA for visitors who prefer the audit-led entry point.
- One link to `/about` (in §6 section 3: "Learn how we work" → `/about`)
- Privacy micro-copy link: `/privacy-policy` (beneath form submit button)

### Body-of-text mentions of pillar pages (anchored on natural phrasing)
- `/ai-automation` — "AI automation"
- `/local-seo` — "local SEO"
- `/full-service-marketing` — "full-service marketing"

These 3 links appear ONCE EACH, woven into a single sentence describing what we do (in the hero section): "SoftwareStrategists builds `<a>AI automation</a>` workflows, runs `<a>local SEO</a>` campaigns, and delivers `<a>full-service marketing</a>` for businesses across the Inland Empire."

### 5-city mention
Render the 5 cities as plain text in §6 section 3 (do NOT link — those city pages don't exist until Phase 3).

### Explicitly NOT on this page
- No links to `/standard-plan` or `/premium-plan` — contact-page traffic is post-decision; pricing tease belongs upstream on the homepage. (Optional softer reference is acceptable if Frontend judges it strengthens conversion; default = omit.)

---

## 9. Open Graph / Twitter

**og:title** (≤60 chars): `Contact SoftwareStrategists · Marketing Agency Redlands CA`
*(58 chars — same as `<title>`; consistent)*

**og:description** (≤200 chars): `Send a message or call 909-601-1475. SoftwareStrategists is the Inland Empire's marketing and AI automation agency — serving Redlands, San Bernardino, Loma Linda, Yucaipa, and Highland.`
*(189 chars)*

**og:image**: 1200×630. **Two options for Frontend:**
- **Option A (recommended for Phase 1 speed):** Reuse homepage OG image. Acceptable for a contact page.
- **Option B (Phase 1+ polish):** Build a contact-specific OG card — black background, neon green `#39FF14` corner brackets, headline "Contact SoftwareStrategists", subhead "Inland Empire · 909-601-1475". Defer unless OG-image build is already in the Phase 1 backlog.

**og:url**: `https://www.softwarestrategists.com/contact` (read from `NEXT_PUBLIC_SITE_URL`)
**og:type**: `website`

**twitter:card**: `summary_large_image`
**twitter:title**: same as og:title
**twitter:description**: trimmed to ≤200 chars (same as og:description — already 189 chars)
**twitter:image**: same asset as og:image

---

## 10. `LocalBusiness` `@id` strategy — recommendation

**Recommendation: use a single shared `@id` (`https://www.softwarestrategists.com/#localbusiness`) on BOTH the homepage and the contact page.**

**Rationale:**
- Schema.org `@id` is the *entity identifier* — it tells Google "these two JSON-LD blocks describe the same business." If we use distinct `@id`s (e.g., `#localbusiness-home` and `#localbusiness-contact`), Google sees two separate business entities at the same NAP, which is the worst-case noise pattern for local SEO.
- A single shared `@id` is the canonical pattern recommended by Schema.org and Google's structured-data guidance. The `url` field can differ per page (each page sets `url` to its own URL), but `@id` should remain stable.
- Frontend's `lib/business.ts` already centralizes the business record — both pages should import the same record and render the same `@id`.

**Implementation note for Frontend:** if `lib/business.ts` returns a `LocalBusiness` object via a single helper (`getLocalBusinessJsonLd()`), make sure that helper hard-codes the shared `@id` and accepts a `pageUrl` parameter that sets the `url` field per page.

**Risk if ignored:** duplicate-entity confusion in Google's Knowledge Graph; weakened consolidation of NAP signal. Low-severity but easy to get right.

---

## 11. Notes for Frontend agent

- **Form fields per `/api/contact` Route Handler (Step 6):** name, email, phone, message. Match exactly — no field drift.
- **Honeypot field required** on the form per CLAUDE.md §5 — Frontend confirms it's present in `<LeadForm variant="contact" />`.
- **Form submit button:** label TBD, but the brief recommends "Send message" (matches the `Send us a message.` h2). Keep specific — never "Submit."
- **Phone number `+1-909-601-1475` tappable** (`tel:` link). Email `contact@softwarestrategists.com` tappable (`mailto:` link).
- **5-city service area visible** in body content (§6 section 3) plus listed in JSON-LD `areaServed`.
- **GA4 tag (`G-5V1G92HRCM`) is already in `app/layout.tsx`** — do NOT re-inject.
- **Heading hierarchy:** h1 → h2s only on this page (no h3 needed for 350–450-word page).
- **Every `<img>` needs descriptive `alt`.**
- **Map embed:** `<GBPMap />` should center on lat/lng 34.0556 / -117.1825 (matches `LocalBusiness.geo`). If Google Maps embed uses an `<iframe>`, add `title="SoftwareStrategists location — Redlands, CA"` for a11y.
- **Mobile-first:** the form must be reachable on a 375px viewport within one scroll. Map below.
- **Privacy / Terms links** already wired from registry-driven Footer (Phase 1 Step 4) — confirm present.
- **No fabricated metrics or response-time claims** in body copy until Human CEO confirms a defensible SLA (see Open Questions).

---

## 12. Cited MCP calls (audit trail)

All metrics traceable to calls made on 2026-05-12 in this dispatch:

### DataForSEO calls
1. `dataforseo_labs_google_keyword_overview` — 6 candidates (`softwarestrategists contact`, `contact softwarestrategists`, `marketing agency contact redlands`, `marketing agency redlands ca`, `marketing agency redlands`, `contact marketing agency inland empire`). **All returned empty** (zero indexed Ads volume for these regional/branded terms).
2. `dataforseo_labs_search_intent` — 4 candidates (`marketing agency contact redlands` 0.782 nav, `marketing agency redlands ca` 0.907 commercial, `contact marketing agency inland empire` 0.859 nav, `marketing agency redlands` 0.697 commercial).
3. `dataforseo_labs_bulk_keyword_difficulty` — 3 candidates; **no KD returned** for any geo-anchored variant (expected for low-volume regional terms).
4. `serp_organic_live_advanced` — `marketing agency redlands ca`, location `Redlands,California,United States`, device mobile, depth 10. Source of all §3 Local Pack + organic results.
5. `on_page_content_parsing` — `needmoxie.com/contact` — used in §4.
6. `on_page_content_parsing` — `parrotslab.com/contact-us/` — used in §4.

### Local Falcon calls
**None made for this brief.** Per dispatch authority, the homepage's existing scan (`6e49924caa796f1` — `marketing agency inland empire`, 5×5 at 2mi, centered Redlands) covers contact-intent geo coverage adequately. Re-scanning for `marketing agency redlands ca` is a credit-conservation skip.

**Total MCP calls this dispatch: 6** (DataForSEO Labs + SERP + On-page only). Well under the 6–10 budget.

---

## 13. Publish-blockers / things that must be true before merge

Per CLAUDE.md §4:
- [ ] Unique `<title>` ≤60 chars matches §6 spec
- [ ] `<meta name="description">` 140–160 chars matches §6 spec
- [ ] `<link rel="canonical" href="${NEXT_PUBLIC_SITE_URL}/contact">` present
- [ ] `<meta name="robots" content="index,follow">`
- [ ] Open Graph + Twitter tags per §9
- [ ] `LocalBusiness` JSON-LD per §7 (shared `@id` with homepage; **omit** `aggregateRating` and `priceRange`)
- [ ] `FAQPage` JSON-LD with §6 FAQ Q&A pairs verbatim
- [ ] `BreadcrumbList` NOT required
- [ ] Single `<h1>` matching §6 spec
- [ ] All internal links per §8 resolve to existing Phase 1 routes (no Tier-3+ leaks)
- [ ] Tel and mailto links tappable
- [ ] 5-city service area visible in body
- [ ] `<GBPMap />` renders with correct geo + a11y title
- [ ] `<LeadForm variant="contact" />` wires to `/api/contact` with name/email/phone/message + honeypot
- [ ] GA4 tag `G-5V1G92HRCM` loads exactly once (verified via Workflow B grep)
- [ ] Mobile Lighthouse SEO ≥ 95, Performance ≥ 90 (via `on_page_lighthouse` in Workflow B)

---

## 14. AI CEO calls on the open questions

(Resolved by AI CEO this session — Frontend uses these defaults; Human CEO can override at PR review.)

1. **Response-time SLA copy:** OMIT. Don't claim "within 1 business day" or "within 24 hours" until the Human CEO confirms an operationally defensible response time. The form's success state already says "we'll be in touch within 24 hours" — that copy stays inside the LeadForm component as the post-submit message, but the page body does not advertise an SLA.
2. **Hours block:** OMIT in BOTH visible NAP and `LocalBusiness.openingHoursSpecification` JSON-LD (matches homepage decision earlier this session).
3. **OG image:** Reuse homepage OG image (Option A). If the homepage OG asset doesn't yet exist, both pages ship without `og:image` until Phase 1 polish.
4. **Pricing-tier links:** OMIT from this page. Contact traffic is post-decision; pricing tease belongs upstream on the homepage.

---

*End of brief.*
