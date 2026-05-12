# Phase 1, Step 5 — UI Component Library

**Owner:** Frontend Agent (dispatched by AI CEO)
**Branch:** `phase-1-foundation` @ `4cee484`
**Predecessor:** Step 4 (Header + Footer + Organization JSON-LD site-wide)
**Successor:** Step 6 (Backend — form handlers; consumes the `LeadForm` payload contract this step defines)
**Date authored:** 2026-05-11

---

## Objective

Build the reusable UI component library that every Phase 1 page (and every future page) composes into shipped surfaces. After this step, Steps 7 + 8 (per-page implementation) become primarily composition exercises — no new visual primitives, just arranging existing ones from the brief.

---

## Styling approach (locked by Human CEO this session)

**Hybrid: each component picks the natural approach.**

- **Simple atoms** (Button, Tag, StatBlock, NAPBlock display, ServiceCard): **Tailwind v4 utility classes**. Compact, fast to iterate, plays well with the `@theme` tokens directly.
- **Complex / animated / composed** (FAQ accordion with Client Component, PricingComparisonTable, PillarPageLayout, GBPMap iframe wrapper, LeadForm): **CSS Modules** consuming `@theme` tokens via `var(--color-accent)` etc.

The token system stays the single source of truth either way. No hard-coded `#39FF14` or `#000000` in component files — always via `var(--color-*)` or Tailwind arbitrary value classes that reference the token (`bg-[var(--color-bg)]`).

---

## AI CEO calls

1. **`TestimonialBlock` is SKIPPED.** CLAUDE.md §4 honesty rule disfavors fake/filler testimonials. A "Coming Soon" placeholder is dead weight. The component ships when real testimonials exist (likely Phase 5+).
2. **`GBPMap` and `EmbeddedMap` collapsed into one component** (`GBPMap`). Only the SoftwareStrategists Google Maps embed is in scope for Phase 1. A generic `EmbeddedMap` is YAGNI until a second map use case emerges.
3. **Icons:** still no icon library dependency (CLAUDE.md §0 minimal-deps posture). Each component that needs an icon uses an inline SVG or a Unicode glyph. If the count grows past ~5 icons, revisit and consider `lucide-react` as a single explicit add.
4. **`LeadForm` coordination with Backend (Step 6):** Frontend defines the **proposed JSON payload shape** for both variants (`/api/free-audit` and `/api/contact`) in a shared file at `lib/forms/schemas.ts`. Step 6 will import that file and implement the Zod validator against it. The visual form ships in this step; submissions will 404 until Step 6 lands.

---

## Out of scope (phase leak risk)

- Real homepage / pillar / plan / contact / etc. page content — Steps 7-8.
- Form Route Handlers — Step 6 (Backend).
- Tier 3+ service component variants (e.g., a `ServiceCard` with a real `href`). In Phase 1, `ServiceCard` is **plain text only** (no `<Link>`) — pillar pages reference future Tier 3 services as plain text per CLAUDE.md §0.
- New design tokens — the existing `@theme` block in `app/globals.css` is the locked palette. Extensions only if a verification gate surfaces a real gap.
- Icon library — see AI CEO call #3.
- `TestimonialBlock` — see AI CEO call #1.

---

## Deliverables (13 components, grouped by complexity)

### A. Atoms — Tailwind utilities

#### A1. `components/ui/Button.tsx`
Server Component. Three variants × three sizes.

```typescript
type ButtonProps = {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;      // turns into <Link> if provided
  type?: "button" | "submit" | "reset";
  // ... + standard <button>/<Link> props (children, className extension, aria-*)
};
```

- `primary` = neon-green chip with arrow glyph (legacy CTA pattern from Step 4 Header)
- `secondary` = outlined neon-green border + transparent fill
- `ghost` = no border, text-only with hover underline
- Renders `<Link>` if `href` is set; `<button>` otherwise
- Focus-visible neon ring (inherits from `globals.css:85-88`)
- Forward `ref` for form integration in `LeadForm`

#### A2. `components/ui/Tag.tsx`
Server Component. Small pill label.

```typescript
type TagProps = {
  variant?: "default" | "accent";  // default = bordered muted; accent = neon
  size?: "sm" | "md";
  children: React.ReactNode;
};
```

#### A3. `components/ui/Card.tsx`
Server Component. Base container with hover state (subtle border-accent transition).

```typescript
type CardProps = {
  as?: "div" | "article" | "section";
  padding?: "sm" | "md" | "lg";
  href?: string;  // makes the whole card a link if provided
  children: React.ReactNode;
};
```

- Slight border, dark surface (`var(--color-surface)`)
- On hover: border becomes neon (when `href` is set); subtle Y-translate animation
- When `href` is set, the entire card is `<Link>`-wrapped; otherwise a `<div>`/`<article>`/`<section>`

#### A4. `components/ui/StatBlock.tsx`
Server Component. Display a single big number + label (e.g., "5 cities", "$1,500/mo").

```typescript
type StatBlockProps = {
  value: string;     // e.g. "$1,500" or "5"
  unit?: string;     // e.g. "/mo" or "cities"
  label: string;     // descriptor below the value
  align?: "left" | "center";
};
```

### B. Composition — Tailwind utilities

#### B1. `components/ui/CTASection.tsx`
Server Component. Headline + optional subhead + primary Button. Used at the bottom of pillar pages and home.

```typescript
type CTASectionProps = {
  headline: string;
  subhead?: string;
  ctaLabel: string;
  ctaHref: string;
  // Variant — "boxed" (bordered card) vs. "flush" (no border, just spacing).
  variant?: "boxed" | "flush";
};
```

#### B2. `components/ui/ServiceCard.tsx`
Server Component. Used on pillar pages (Tier 2) to list Tier 3 services. **Phase 1: plain text only — NO `<Link>`.**

```typescript
type ServiceCardProps = {
  title: string;
  description: string;
  // In Phase 2+, `href` prop turns this into a <Link>. Phase 1 ships
  // WITHOUT href — pillar pages reference Tier 3 services as plain text
  // only (CLAUDE.md §0, no phase leak).
};
```

Render as a `Card` (`as="article"`, no `href`) with the title + description. **Do not accept an `href` prop in Phase 1** to make the no-phase-leak rule type-safe.

#### B3. `components/ui/NAPBlock.tsx`
Server Component. Standalone reusable NAP display (used on `/contact`, may appear on `/` and a few pillar pages). Reads from `lib/business.ts`.

```typescript
type NAPBlockProps = {
  // No props needed — all fields source from BUSINESS. Future extensions:
  // `showServiceArea?: boolean`, `showGBPLink?: boolean`.
};
```

Shows: name, city/state, phone (`tel:` linked, display form), email (`mailto:` linked), 5-city service-area list, GBP link with `rel="noopener noreferrer"`. **Same single-source-of-truth rule as the Footer — zero hard-coded NAP strings.**

### C. Page-layout composition — CSS Modules

#### C1. `components/layout/PillarPageLayout.tsx`
Server Component. Wrapper for the three pillar pages (`/ai-automation`, `/local-seo`, `/full-service-marketing`).

```typescript
type PillarPageLayoutProps = {
  // Hero slot: title + dek + optional Tag
  title: string;
  dek: string;       // one-sentence subhead
  tag?: string;      // e.g., "AI Automation"
  children: React.ReactNode;  // body sections
  // Optional CTA + FAQ slots get composed BY the page itself, not the layout.
};
```

- Renders a hero with `<h1>` + dek + tag
- Sets up consistent vertical rhythm for the page body
- Slots `<Breadcrumbs>` at top (component exists from Step 3, no-op in Phase 1 but ships ready for Phase 2)
- Slot for `{children}` (page-specific sections)
- No CTASection or FAQ built into the layout — pages compose those explicitly so each pillar can vary

### D. Composition with state — CSS Modules + Client Component split

#### D1. `components/ui/FAQ.tsx` (Server Component shell) + `FAQItem.tsx` (Client Component for accordion toggle)

```typescript
// FAQ.tsx
type FAQProps = {
  items: { question: string; answer: string }[];
  // Heading rendered above the list. Optional (page can render its own).
  heading?: string;
};
```

- Server Component shell renders `<section>`, optional `<h2>{heading}</h2>`, and a list of `FAQItem` Client Components
- **FAQ.tsx also mounts `<FaqPageJsonLd items={items} />`** (existing component from Step 3) — wires JSON-LD automatically
- Each `FAQItem` uses `<details>` / `<summary>` for **no-JS-required** accordion (works without hydration)
- Optional: `FAQItem` adds an animated chevron rotation via Client Component when JS loads
- `aria-expanded` is on the `<summary>` element (semantic — `<details>` handles state natively)

#### D2. `components/ui/PricingCard.tsx`
Server Component. Used on `/standard-plan` and `/premium-plan`.

```typescript
type PricingCardProps = {
  name: string;        // "Standard" or "Premium"
  price: string;       // "$1,500" — display form
  priceUnit: string;   // "/mo"
  description: string;
  // Inclusion bullets — passed from page; FLAGGED FOR HUMAN CEO REVIEW
  // before publishing (CLAUDE.md §0 + Step 7-8 plan)
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
  featured?: boolean;  // shows "Most Popular" tag if true
};
```

#### D3. `components/ui/PricingComparisonTable.tsx`
Server Component. Side-by-side feature comparison. Used below the two `PricingCard`s on either plan page.

```typescript
type PricingFeature = {
  label: string;
  standard: boolean | string;   // true = check, false = X, string = "Up to 10"
  premium: boolean | string;
};

type PricingComparisonTableProps = {
  features: PricingFeature[];
};
```

- Two columns (Standard | Premium) + a label column on the left
- Checkmarks for boolean true (Unicode `✓` or inline SVG), Em-dash `—` for false
- Sticky header row when the table is long; mobile collapses to two stacked cards

### E. Embedded content — CSS Modules

#### E1. `components/ui/GBPMap.tsx`
Server Component. Wraps a Google Maps embed iframe centered on the SoftwareStrategists GBP listing.

```typescript
type GBPMapProps = {
  // No props — the embed URL is hard-coded to BUSINESS-keyed coordinates.
  // The wrapper handles aspect-ratio + accessible title.
  height?: number;  // defaults to 320px on mobile, 480px on desktop
};
```

- Uses the standard Google Maps embed URL format: `https://www.google.com/maps/embed?...`
- **`title` attribute on the `<iframe>` is mandatory** for screen readers
- `loading="lazy"` — defers offscreen load
- `referrerPolicy="no-referrer-when-downgrade"` (Google Maps embed default)
- **Embed URL config:** since CLAUDE.md §0 doesn't include lat/lng or place_id, **default to a search-anchored embed for "SoftwareStrategists Redlands CA"** (works without an API key). If this falls flat visually, log a follow-up to convert to a place-anchored embed when the canonical Maps place URL is confirmed.

### F. Forms — CSS Modules + payload contract for Step 6

#### F1. `lib/forms/schemas.ts`
**Shared payload contract between Frontend's LeadForm and Backend's Route Handlers.** Step 6 will import and Zod-validate against this.

```typescript
// Proposed payload shapes. Step 6 (Backend) implements Zod validators.
export type FreeAuditPayload = {
  name: string;        // 1–80 chars
  email: string;       // RFC 5322 valid
  company?: string;    // 0–80 chars (optional)
  website?: string;    // URL (optional but recommended)
  goals: string;       // 1–1000 chars
  // Honeypot — must be empty when submitted by a human; bots fill it.
  // Backend rejects any submission where `_hp` is non-empty.
  _hp?: string;
};

export type ContactPayload = {
  name: string;        // 1–80 chars
  email: string;       // RFC 5322 valid
  phone?: string;      // E.164 ish — Backend handles fuzzy match
  message: string;     // 1–2000 chars
  _hp?: string;        // honeypot
};
```

Constants for max-lengths live alongside the types (used by the Frontend form's `maxLength` attributes and by Backend's Zod schemas) so the cap is locked in one place.

#### F2. `components/ui/LeadForm.tsx` (Server Component shell) + `LeadFormClient.tsx` (Client Component for state + submission)

```typescript
type LeadFormProps = {
  variant: "free-audit" | "contact";  // determines fields + endpoint
};
```

- Server Component decides which Client Component to render based on variant
- Client Component handles `useState` for form fields, validation feedback, `fetch('/api/free-audit', { method: 'POST', body: JSON.stringify(payload) })`
- **Honeypot field `_hp` rendered with `display:none` + `tab-index="-1"` + `aria-hidden="true"`** — humans don't see it; bots fill it
- Inline error messages bound to field `aria-describedby`
- On 503 / 5xx: generic friendly message ("Form temporarily unavailable. Call 909-601-1475 or email contact@softwarestrategists.com.")
- On 4xx (validation errors from Backend): show the per-field error returned by the handler
- Loading state: disable submit button, show spinner
- Success state: replace form with a "Thanks — we'll be in touch within 24 hours" message
- **Submit button uses the `Button` atom** with `type="submit"` and `variant="primary"` and `size="lg"`

**The form will 404 on submission until Step 6 lands.** Frontend documents this in the component file header and adds a temporary `// TODO(step-6): /api/free-audit not yet wired; submissions 404 by design` comment.

---

## Verification gate (Frontend runs before reporting complete)

Each component must:
1. Render without error in `npm run dev`
2. Pass type-check (`npx tsc --noEmit`)
3. Pass lint
4. Not introduce a new external dependency without flagging
5. Not hard-code `#39FF14`, `#000000`, or any NAP string

Site-wide gates:

6. `npm run build` — clean, all routes still prerendered (no new routes added in this step — only library components)
7. `npm run lint` clean
8. `npx tsc --noEmit` clean
9. `npm test` — all existing tests (11 from Step 3) still pass
10. Single-source-of-truth grep: `+1-909-601-1475` and `contact@softwarestrategists.com` each appear ONLY in `lib/business.ts`
11. Single GA4 / single `<header>` / single `<footer>` / single Organization JSON-LD still hold (no regression from Step 4)

**Component smoke test:** mount each component on `app/page.tsx` (temporarily, in a hidden / collapsed state) and verify renders. Remove the scratch mounts before reporting complete — `git diff app/page.tsx` must show only the minor flex adjustment from Step 4, no new component mounts.

**Accessibility smoke test:**
- Tab through each interactive component (Button, FAQ, LeadForm)
- Confirm focus rings visible
- Confirm `aria-*` attrs correct on FAQ accordion and LeadForm fields
- Color contrast spot-check on Button + Tag variants

---

## Hard constraints

- **No git commits.** Working tree dirty for AI CEO commit boundary.
- **No new dependencies.** Icons: inline SVG / Unicode. Animations: CSS only (no Framer Motion).
- **No hard-coded NAP strings** in any new component.
- **No hard-coded brand colors** (`#39FF14`, `#000000`) in any new component — always via `var(--color-*)` token or `bg-[var(--color-*)]` arbitrary-value Tailwind class.
- **No phase leak.** `ServiceCard` ships WITHOUT an `href` prop in Phase 1 to make the rule type-safe.
- **`LeadForm` posts to `/api/free-audit` or `/api/contact`** — those endpoints don't exist yet; submissions will 404 until Step 6. Document in component file header.
- **No new pages.** Pure component library work — no `app/<route>/page.tsx` additions.
- **`app/page.tsx`** stays a placeholder (real homepage = Step 7). Frontend may need to scratch-mount components on it during smoke tests but must revert before finishing.
- **`<TestimonialBlock>`** is NOT built (AI CEO call #1).

---

## Skills required (Frontend)

- `frontend-design:frontend-design` — distinctive component aesthetics. Avoid the generic-AI-Bootstrap look. Lean into the legacy neon-on-black + geometric vocabulary from Step 4's recon.
- `ui-ux-pro-max:ui-ux-pro-max` — layout, spacing, interaction states, animation. Especially for FAQ accordion + LeadForm states.
- `ui-styling` — if any Tailwind utility patterns benefit from the shadcn vocabulary.
- `superpowers:test-driven-development` — required for `LeadForm` validation logic (form field validation feedback paths). Write a few unit tests in `components/ui/LeadForm.test.tsx` if any non-trivial validation logic lives in the component (e.g., client-side email format check). If validation is purely HTML5 `type="email"` and `required`, no tests needed — Backend's Zod is the authoritative layer.
- `superpowers:verification-before-completion` — mandatory.

---

## Pentest notes (Frontend documents in hand-off)

- **`LeadForm` submission:** body JSON, `Content-Type: application/json`, same-origin POST. CSP `form-action 'self'` allows it. No CORS headers needed (same origin).
- **`LeadForm` honeypot:** `_hp` field rendered `display:none`, `tab-index="-1"`, `aria-hidden="true"`. Backend will reject any submission with non-empty `_hp`. Light bot defense; pairs with Step 6's rate-limiter.
- **GBPMap iframe:** Google Maps `https://www.google.com/maps/embed` — known third-party origin, allowlisted in CSP `frame-src` (TBD — see deviation note). CSP currently has `frame-ancestors 'none'` but no `frame-src` directive — Frontend confirms whether the iframe loads under the existing CSP. **If the iframe is blocked, propose a minimal `frame-src https://www.google.com` addition to `next.config.mjs`** — do not silently fix, flag the CSP change for AI CEO review.
- **Inline SVGs:** safe — no user input.
- **No `dangerouslySetInnerHTML`** in any new component except via the existing `<JsonLd>` wrapper (which is safe-by-contract).
- No new external data sources, no new env vars, no new auth surfaces.

---

## Hand-back to AI CEO

When done, reply with:
1. `git status --short`
2. List of new / modified files (grouped by directory)
3. Verification report (each gate with actual output pasted)
4. **CSP frame-src finding** for `GBPMap` — does the iframe load under current CSP? If not, what change is proposed?
5. **`LeadForm` payload contract** snapshot — paste the final `lib/forms/schemas.ts` for Backend to consume in Step 6
6. Deviations from this plan with reasons
7. Suggestion: proceed to Step 6 (Backend form handlers) or pause
