# Phase 1, Step 4 — Header + Footer (+ bundled Step 1-3 cleanups)

**Owner:** Frontend Agent (dispatched by AI CEO)
**Branch:** `phase-1-foundation` @ `d64f5d3`
**Predecessor:** Step 3 (SEO infra), audited PASS by Code Reviewer
**Successor:** Step 5 (UI component library)
**Date authored:** 2026-05-11

---

## Objective

Build the global `Header` and `Footer` for the site, plus apply three small cleanups surfaced in Code Reviewer's Steps 1-3 audit. After this step, every page in the build will inherit a consistent shell from `app/layout.tsx`, the Footer will pull NAP from `lib/business.ts` (single source of truth), and the default `<title>` will be CLAUDE.md §4 compliant.

---

## Design direction (locked by Human CEO)

**Match the legacy site closely.** The live site at `https://www.softwarestrategists.com/` is the design reference per CLAUDE.md §0. Replicate its visual vocabulary — same brand tokens (already locked), same nav structure, same Footer NAP layout, same neon-green CTA pattern, same dot-grid / geometric-corner-bracket aesthetic.

**Frontend's first task: legacy site recon.** Before writing any code, fetch the legacy HTML and study what's there:

```bash
curl -s https://www.softwarestrategists.com/ > /tmp/legacy-index.html
curl -s https://www.softwarestrategists.com/Services.html > /tmp/legacy-services.html
curl -s https://www.softwarestrategists.com/Contact.html > /tmp/legacy-contact.html
```

From those three files, extract:
- The Header structure: logo treatment, nav link list, CTA button placement, mobile menu pattern
- The Footer structure: NAP block format, columns/rows, link groupings, social links if any, copyright line
- The dot-grid texture / corner-bracket motifs (CSS or SVG patterns) used as backgrounds
- Typography weights and color usages

**Document the legacy patterns in a one-paragraph block at the top of `components/layout/Header.tsx` and `components/layout/Footer.tsx`** so the next maintainer can see what was inherited vs. what was newly invented.

---

## Out of scope (phase leak risk)

- Tier 3+ service-page nav entries (Phase 2). Pillar pages get top-nav slots per the legacy site's Services dropdown / list, but **no** Tier 3 service links yet.
- Logo SVG asset creation. Wordmark via Poppins for now; if legacy has a custom SVG logo, replicate the text treatment in HTML/CSS (not a new SVG asset — that's a Step 5+ decision).
- Cookie consent banner (the build plan mentions a "cookie consent stub" — see decision below).
- Per-page content (Steps 7-8).
- Privacy/Terms page content (Steps 7).

---

## AI CEO calls

1. **Cookie consent stub:** The build plan mentions one. **Defer.** The site loads exactly one third-party (GA4). Under GDPR / CCPA, GA4 with anonymized IPs + no retargeting is on the lighter end of consent requirements, but a banner is still best practice. Defer to Step 7 or later when we have a final position on consent management (could be as simple as a one-line "we use cookies" notice with a dismiss button; could be a full Klaro/Cookiebot integration). Frontend builds the Footer without a consent component for now. Add a `// TODO(consent)` comment in the Footer where the dismissible notice would live.

2. **Mobile menu pattern:** Match the legacy site's pattern exactly (Frontend confirms during recon). If legacy has no responsive nav (it might — it's a small static site), implement a standard hamburger → full-screen overlay with the same nav items + CTA, styled with the locked tokens.

3. **Footer NAP display format:** Include name, city/state, phone (clickable `tel:`), email (clickable `mailto:`), 5-city service-area list, GBP profile link. **Hours: omitted** per CLAUDE.md §0 + Human CEO's earlier confirmation.

4. **`<Header>` and `<Footer>` mount point:** Both rendered in `app/layout.tsx` so every page inherits. The Header sits inside `<body>` before `{children}`; the Footer after. The `<GoogleAnalytics>` mount stays where it is.

---

## Deliverables (in order — dependency-driven)

### 1. Legacy site recon notes
Frontend curls the three legacy pages and either (a) writes a short `docs/notes/legacy-design-recon.md` summarizing the visual vocabulary, or (b) embeds the summary inline in the Header/Footer source files. Pick (a) if the notes exceed ~200 words; (b) otherwise.

### 2. `components/layout/Header.tsx`
- Server Component (no client interactivity needed except mobile menu — split into `Header.tsx` server shell + a client `MobileMenu.tsx` if needed)
- Wordmark logo at the left, linking to `/`
- Top-level nav links pulled from `lib/page-registry.ts` (selecting which pages to surface — typically `/about`, the three Tier 2 pillars, `/contact`)
- Neon-green CTA button at the right, linking to `/free-audit`
- Mobile breakpoint with hamburger toggle (use `<details>`/`<summary>` for a no-JS fallback, OR a small Client Component for animated open/close)
- Sticky on scroll if the legacy site is sticky; static otherwise
- Accessibility: `<header>` landmark, `<nav aria-label="Primary">`, focus-visible outlines (already in `globals.css`), keyboard navigable
- Tailwind v4 utility classes — first real exercise of the design tokens

### 3. `components/layout/MobileMenu.tsx` (if needed — Client Component)
- `"use client"`
- Hamburger toggle, sliding panel or overlay
- Closes on link click, on escape, on outside click
- `aria-expanded` on the toggle, `aria-hidden` on the panel when closed
- Trap focus inside the panel when open (light implementation — full focus-trap libs are overkill here)

### 4. `components/layout/Footer.tsx`
- Server Component
- Three logical sections: NAP block (left), nav links (middle), legal/social (right). Mobile collapses to single column.
- **NAP block:**
  - Business name (`{BUSINESS.name}`)
  - City / State: `{BUSINESS.address.addressLocality}, {BUSINESS.address.addressRegion}`
  - Phone: `<a href={`tel:${BUSINESS.telephone}`}>{BUSINESS.telephoneDisplay}</a>`
  - Email: `<a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>`
  - Service area heading + list of 5 cities (loop over `BUSINESS.serviceArea`)
  - GBP link: `<a href={BUSINESS.gbpUrl} target="_blank" rel="noopener noreferrer">View Google profile</a>` (or whatever phrasing matches legacy)
- **Nav column:** Page registry-driven (Home, About, Services/pillars, Contact, Free Audit)
- **Legal column:** Privacy Policy + Terms links
- **Copyright line:** `© {new Date().getFullYear()} SoftwareStrategists. All rights reserved.`
- **Cookie consent stub:** Just a `{/* TODO(consent): cookie notice goes here */}` comment — no UI yet
- All NAP fields source from `lib/business.ts` — **zero hard-coded phone / email / city / state strings** in this file
- The `<LocalBusiness>` JSON-LD does NOT go in the Footer (that's reserved for `/contact`'s page-level JSON-LD per the page registry); but the `<Organization>` JSON-LD is acceptable to mount globally via the Footer if Frontend chooses — discuss with reviewer's note in Step 9

**Recommendation: mount `<OrganizationJsonLd />` site-wide via `app/layout.tsx`, not via the Footer.** Reasoning: every page on the site represents the same Organization. CLAUDE.md §4 says `Organization` on every page. Putting it in `layout.tsx` makes that automatic. The Footer is for visible UI, not invisible structured data.

### 5. `app/layout.tsx` update
- Import and render `<Header>` and `<Footer>` around `{children}`.
- Mount `<OrganizationJsonLd />` once, inside `<body>`, alongside `<GoogleAnalytics>`.
- **Cleanup 1:** shorten the default `<title>` to `"SoftwareStrategists | Inland Empire Marketing Agency"` (51 chars, within §4 60-char cap). Update the meta description to ~150 chars while you're in there if the current 138 feels short.

### 6. `app/page.tsx` — minor update
- Now that Header + Footer wrap it, the placeholder centering rules need to coexist with the shell. Either:
  - Keep the placeholder as-is (Header + Footer wrap a flex-grow `<main>` that contains the centered placeholder), or
  - Trim the placeholder to a simpler "Phase 1 scaffold ✓" indicator now that the page is no longer standalone
- Still no marketing copy. Real homepage content lands in Step 7.

### 7. Cleanups (bundled with Step 4 per Human CEO direction)
- **Cleanup 1:** `app/layout.tsx:24` — default title shortened. (See above.)
- **Cleanup 2:** `lib/seo/json-ld-builders.test.ts:9` — change `import { BUSINESS } from "../business"` to `import { BUSINESS } from "@/lib/business"` for consistency with the rest of the codebase.
- **Cleanup 3:** `lib/seo/json-ld-builders.ts` — add `as const` to `buildService`'s return literal to match `buildOrganization` and `buildLocalBusiness`. Confirm the tests still pass after the change.

---

## Verification gate (Frontend runs before reporting complete)

1. `npm run build` clean — paste output. Confirm all 4 routes (`/`, `/_not-found`, `/robots.txt`, `/sitemap.xml`) still prerendered.
2. `npm run lint` clean.
3. `npx tsc --noEmit` clean.
4. `npm test` — all 11 existing tests still pass after the test-file import-style edit.
5. `npm run dev` boots. Visit `localhost:<port>/` — confirm:
   - Header renders with wordmark left, nav center/right, CTA right
   - Mobile menu toggles correctly at narrow viewport (test at <640px)
   - Footer renders with NAP block, 5-city list, nav links, legal links, copyright
   - **All NAP values display correctly:** phone shows as `909-601-1475` and links to `tel:+1-909-601-1475`; email displays and links to `mailto:contact@softwarestrategists.com`; 5 cities listed in order
6. `curl -s http://localhost:<port>/` and grep the rendered HTML:
   - **Exactly one `<header>` tag** and one `<footer>` tag site-wide
   - **Exactly one** `<script type="application/ld+json">` with `"@type":"Organization"` (the new global mount)
   - **Still exactly one** `<GoogleAnalytics gaId="G-5V1G92HRCM"/>` mount artifact (no duplication from the layout edit)
7. **Single-source-of-truth grep still holds:** `grep -rn "+1-909-601-1475" --include="*.ts" --include="*.tsx" .` and `grep -rn "contact@softwarestrategists.com" --include="*.ts" --include="*.tsx" .` — each result remains exactly one line in `lib/business.ts`. (If the Footer accidentally hard-codes a value, this catches it.)
8. Default-title length check: `grep -n '"SoftwareStrategists | Inland Empire' app/layout.tsx` returns one hit; the literal is ≤60 chars.
9. **Accessibility quick pass:**
   - Tab through the Header. Every link and the CTA are keyboard-reachable. Focus ring is visible (neon green per `globals.css:86-87`).
   - Mobile menu toggle has `aria-expanded` and `aria-controls`.
   - Footer headings are semantically labeled (`<h2>` or `<h3>`, not `<div>`).
   - One `<h1>` on the page (the placeholder home).
10. **Color contrast check:** Header CTA (neon green `#39FF14` on black `#000000`) hits 15.49:1 (AAA per reviewer's color audit). Confirm in the rendered Header.

---

## Hard constraints

- **No git commits.** Working tree left dirty for AI CEO commit boundary.
- **No new dependencies** unless absolutely required. Hamburger icon: use an inline SVG or a Unicode glyph; don't pull in `lucide-react` or `heroicons` yet (Step 5 may add an icon library — defer that decision).
- **No phase leak.** Nav surfaces existing pages only. Pillar pages get nav slots; Tier 3 service pages do NOT. Frontend should `PAGES.filter((p) => p.shipped && p.tier <= 2)` for the primary nav (excluding policy / Free Audit which goes in Footer or as a CTA).
- **No marketing copy in `app/page.tsx`.** Placeholder stays. Real content = Step 7.
- **NAP comes from `lib/business.ts` ONLY.** Any hard-coded phone / email / city / state string in `Footer.tsx` is a bug.
- **Cookie consent stub: comment only, no UI.**
- **No `<LocalBusiness>` JSON-LD in the Footer** — that schema mounts on `/contact` (per page registry). Site-wide `<Organization>` is fine.
- **`OrganizationJsonLd` mounted exactly once** in `app/layout.tsx`. Duplicating in pages = §4 blocker.

---

## Skills required (Frontend)

- `frontend-design:frontend-design` — for distinctive, production-grade Header/Footer matching the legacy aesthetic. Avoids the "generic AI Bootstrap" look.
- `ui-ux-pro-max:ui-ux-pro-max` — for layout / responsive / typography decisions.
- `superpowers:test-driven-development` — only if any logic-bearing code (e.g., a nav-link filter helper that takes inputs). Pure rendering: skip.
- `superpowers:verification-before-completion` — mandatory.

---

## Pentest notes (Frontend includes in hand-off)

- **External link to GBP:** Footer has `<a href={BUSINESS.gbpUrl} target="_blank">`. Must include `rel="noopener noreferrer"` — `noopener` prevents the tabnabbing attack where the linked page can hijack the original window via `window.opener`. Required.
- **Mobile menu Client Component:** if implemented, it imports React state hooks (`useState`) — confirm `'use client'` directive is at the top of the file and that nothing leaks from the Client Component bundle that shouldn't (e.g., no accidental `process.env.RESEND_API_KEY` reference — it's not used here anyway, but check).
- **`<Organization>` JSON-LD mounted site-wide:** no XSS risk because the data is build-time-constant from `lib/business.ts`. Reaffirms the contract documented in `components/seo/JsonLd.tsx`.
- **No new HTTP endpoints, no new form handlers.** Attack surface unchanged from Step 3.

---

## Hand-back to AI CEO

When done, reply with:
1. `git status --short`
2. List of new / modified files (grouped by directory)
3. Verification report — each gate above with actual output pasted
4. Screenshots or description of mobile + desktop renders (or a textual description of what you observed in `npm run dev` — viewport widths checked, any layout glitches)
5. Deviations from this plan with reasons
6. Suggestion: proceed to Step 5 (UI component library) or pause for AI CEO commit boundary
