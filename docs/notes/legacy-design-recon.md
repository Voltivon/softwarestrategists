# Legacy site design recon — softwarestrategists.com

**Captured:** 2026-05-11 (Phase 1 Step 4, pre-build)
**Source pages:** `/`, `/Services.html`, `/Contact.html`
**Companion CSS:** `styles.css` (single shared stylesheet, ~7.5 KB)

## Why this file exists

Per Phase 1 Step 4 plan, the new build must visually match the legacy site so the cutover from the static site to the Next.js build is non-jarring. CLAUDE.md §0 has already locked the brand tokens (neon green `#39FF14`, black `#000`, Poppins) that mostly align with the legacy palette. This file captures the legacy patterns I cribbed for the new `Header`/`Footer` and the deliberate deviations.

## Legacy palette and type

- `--bg: #0B0B0B` (we ship `#000` per CLAUDE.md §0 — close enough; intentional)
- `--accent: oklch(0.92 0.22 130)` ("electric lime") — visually ~`#A4E916`. We ship `#39FF14` per CLAUDE.md §0. **Different green, same role.** Intentional.
- `--ink: #F2F1ED` warm white; `--ink-dim: #A6A39B` muted. We ship `#FFFFFF` + `--color-muted: #A3A3A3`. Close.
- Type stack: Space Grotesk (display) / Inter Tight (body) / JetBrains Mono (eyebrow, nav, footer headings). **We do NOT ship three fonts.** Poppins is the single locked typeface per CLAUDE.md §0. The "monospace" pattern is replaced by Poppins 600 + uppercase + letter-spacing (~0.08em–0.12em).

## Header pattern (legacy → ours)

- Sticky, `z-index: 50`, height 64px.
- 3-column CSS grid `auto 1fr auto`: brand mark + wordmark | nav links | accent CTA chip.
- Brand mark: 22px square rotated 45° (diamond) with neon accent border + inner fill. Replicated in the new Header as an inline SVG.
- Nav links: uppercase mono microcopy (`letter-spacing: 0.06em`, ~12px). Active link gets an accent underline below the bar. We adopt the same treatment with Poppins 600 + tracking.
- CTA: solid neon-accent rectangle with arrow glyph. We adopt verbatim.
- **Mobile (≤900px in legacy): nav links flat-out `display: none`.** No hamburger, no mobile menu. CTA + brand still visible. The plan asks me to ship a hamburger overlay where legacy has none — see §AI-CEO-call-2 in the plan, "implement a standard hamburger → full-screen overlay." Doing that as a Client Component.

## Footer pattern (legacy → ours)

- 4 columns desktop: brand+tagline (1.4fr) | Pages (1fr) | Services (1fr) | Get in touch (1fr). Mobile collapses to 2-col at ≤900px, 1-col at ≤480px.
- Column headings: uppercase mono, `letter-spacing: 0.12em`, 11px, muted color.
- Each link is its own block, ~14px, padding 6px 0 — generous tap targets.
- Footer bottom row separated by a `1px solid #262626` rule, flex space-between, mono uppercase microcopy.
- **Legacy footer NAP is incomplete by design** (no city/state, no service-area list, no GBP link). The new Footer per CLAUDE.md §0 + the plan §Deliverable-4 is explicitly fuller: city/state line, 5-city service-area list, GBP profile link. So our Footer is a **superset** of the legacy Footer — same visual rhythm, more NAP fidelity.

## Deliberate deviations from legacy

1. **Fonts:** Poppins-only, no Space Grotesk / Inter Tight / JetBrains Mono. CLAUDE.md §0 lock.
2. **Accent color:** `#39FF14` (locked), not the legacy `oklch(0.92 0.22 130)`. Brighter, more saturated. CLAUDE.md §0 lock.
3. **Mobile hamburger:** new build ships one; legacy doesn't. Plan §AI-CEO-call-2 authorizes.
4. **Footer is fuller:** city/state, 5-city service area, GBP link added. Plan §Deliverable-4.
5. **Page registry-driven nav:** legacy hand-codes links. We pull from `lib/page-registry.ts` filtered to `tier <= 2 && shipped`, minus the excluded set in the plan (Home, Privacy, Terms, Free Audit). This is the **first** real consumer of the registry beyond `sitemap.ts`.
6. **No "Method" anchor link** (legacy has `#seo` jumping to a homepage section). The new build's homepage doesn't exist yet (Phase 1 Step 7), so the anchor would be dead. Re-add when/if the Step-7 homepage gets a Method section.
7. **No diamond-mark animation / no SERP toggle.** Those live on the legacy homepage body, not the chrome. Out of scope for Step 4 (chrome only).

## What I did not pull in (out of scope, possibly revisit in Step 5)

- The `.ticker` marquee component on the legacy homepage.
- The `.tag-accent` "Free — no commitment" pill (lives in page bodies, not chrome).
- The brutalist `.section-num` numbered eyebrows (`01.`, `02.` etc.). Step 5+ component library decision.
