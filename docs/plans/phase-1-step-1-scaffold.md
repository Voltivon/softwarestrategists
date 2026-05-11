# Phase 1, Step 1 — Scaffold + Foundation

**Owner:** Frontend Agent (dispatched by Senior Engineer via AI CEO relay)
**Branch:** `phase-1-foundation` (already created off `main` @ `6139fd4`)
**Predecessor:** none
**Successor:** Phase 1, Step 2 — security headers in `next.config.js`
**Date authored:** 2026-05-11
**Plan author:** Senior Engineer agent (relayed by AI CEO)

---

## Objective

Scaffold a Next.js App Router + TypeScript + Tailwind v4 project **in place** in this existing repo. The directory is non-empty (`CLAUDE.md`, `AGENT_WORKFLOW.md`, `README.md`, `.claude/`, `.gitignore`, `.mcp.json`, `.env`), so `create-next-app` cannot be used straight from a clean slate. Scaffold manually unless `create-next-app` accepts the existing non-empty directory cleanly on a test run.

The highest-risk requirement is **single global injection of GA4** (`G-5V1G92HRCM`). Duplicate tags are a §4 release blocker per `CLAUDE.md`.

---

## AI CEO calls (resolving the SE's open questions)

1. **Next.js version pin:** Default to current stable on npm at execution time. Frontend verifies and reports the pinned version. No forced downgrade.
2. **Tailwind v4:** Confirmed by Human CEO this session. CSS-first config per current v4 docs.
3. **`NEXT_PUBLIC_SITE_URL` fallback:** `https://www.softwarestrategists.com` (matches `CLAUDE.md` §0 locked canonical — www, no trailing slash in env var; the `URL()` constructor normalizes).

---

## Out of scope (do not touch — phase leak risk)

- Homepage content beyond a placeholder
- Pillar / service / location / blog content
- Security headers in `next.config.js` (Step 2)
- JSON-LD, `sitemap.ts`, `robots.ts`, `business.ts`, `page-registry.ts` (Step 3)
- Header / Footer components (Step 4)
- UI component library (Step 5)
- Form handlers / Resend wiring (Step 6)
- Vercel deploy (Step 10)
- `git add` / `git commit` / `git push` (AI CEO commits)

---

## Deliverables (in order)

1. **`package.json`**
   - Next.js latest stable (Frontend verifies and pins; report the exact version)
   - React + ReactDOM at the version matching the Next.js major
   - TypeScript, `@types/node`, `@types/react`, `@types/react-dom`, ESLint, `eslint-config-next`
   - **Tailwind v4** — verify current package name/version. Tailwind v4 uses `@tailwindcss/postcss`. Frontend reports the exact versions.
   - `@next/third-parties` (for `<GoogleAnalytics>`)
   - Scripts: `dev`, `build`, `start`, `lint`, `type-check`

2. **`tsconfig.json`** — App Router defaults, `strict: true`, `paths: { "@/*": ["./*"] }`.

3. **`next.config.js`** (or `.mjs`) — minimal stub. **No headers config yet** — that's Step 2.

4. **Tailwind v4 setup (CSS-first per v4 docs):**
   - `app/globals.css` with `@import "tailwindcss";` and a `@theme` block
   - `postcss.config.mjs` registering `@tailwindcss/postcss`
   - `tailwind.config.ts` is optional in v4 — only add if Frontend's verification of current v4 docs requires it for content discovery in this project layout

5. **`app/globals.css`** — `@theme` block with:
   - `--color-accent: #39FF14`
   - `--color-bg: #000000`
   - `--color-fg: #ffffff`
   - `--font-sans: var(--font-poppins), system-ui, sans-serif`
   - Type ramp: `clamp()` minimums **≤40px** for headings (CLAUDE.md §10 carryover — Websmith bug)
   - `body { background: var(--color-bg); color: var(--color-fg); overflow-x: clip; }` — **`clip`, not `hidden`** (CLAUDE.md §10 — preserves sticky positioning)
   - `overflow-wrap: break-word` on headings

6. **`app/layout.tsx`** — Root layout:
   - Poppins via `next/font/google` with `weight: ["400","500","600","700"]`, `subsets: ["latin"]`, assigned to CSS variable `--font-poppins`. Class applied to `<html>`.
   - `<html lang="en">`.
   - `<GoogleAnalytics gaId="G-5V1G92HRCM" />` inside `<body>` from `@next/third-parties/google`. **Exactly one injection point in the entire app.**
   - `export const metadata`:
     - `metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.softwarestrategists.com')`
     - `title: { default: 'SoftwareStrategists | Marketing & AI Automation Agency in Redlands, CA', template: '%s | SoftwareStrategists' }`
     - `description`: short site-wide default (one sentence; per-page metadata overrides)

7. **`app/page.tsx`** — Placeholder only:
   - Single `<main>` with brand wordmark "SoftwareStrategists" and "Phase 1 scaffold ✓"
   - No marketing copy, no hero, no CTAs (that lands in Step 7 from an SEO brief)

8. **`.env.example`** — Tracked in repo. Documents:
   ```
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   # Future (Step 6 — form handlers):
   # RESEND_API_KEY=
   # RESEND_FROM_EMAIL=
   # RESEND_TO_EMAIL=
   ```

9. **`README.md`** — Refresh with quickstart (`npm install`, `npm run dev`, env setup) and links to `CLAUDE.md` and `AGENT_WORKFLOW.md`. Keep terse.

10. **`postcss.config.mjs`** — Tailwind v4 PostCSS plugin registration.

11. **`.eslintrc.json`** (or flat `eslint.config.mjs`) — Next.js defaults.

---

## Verification gate (Frontend runs before reporting complete)

Frontend must execute all of these and paste the actual output into the hand-off:

- [ ] `npm install` exits clean (note any peer-dep warnings)
- [ ] `npm run build` succeeds
- [ ] `npm run lint` clean
- [ ] `npx tsc --noEmit` clean
- [ ] `npm run dev` boots; placeholder loads at `http://localhost:3000`
- [ ] **Single GA4 tag confirmation:** `curl -s http://localhost:3000 | grep -c 'G-5V1G92HRCM'` returns the expected count for `<GoogleAnalytics>` rendering. Frontend pastes the exact output so reviewer can confirm no duplication across child layouts.
- [ ] Browser-test (if available): body is black, text is white, Poppins font loads, `gtag/js?id=G-5V1G92HRCM` appears in Network tab.

---

## Hard constraints

- No `git add` / `git commit` / `git push`. Leave working tree dirty for the AI CEO's diff review.
- No deploy. Vercel comes in Step 10.
- No marketing content. Placeholder homepage only.
- `.env` and `.mcp.json` stay gitignored — never commit them. Frontend can write to `.env` locally for `NEXT_PUBLIC_SITE_URL=http://localhost:3000` during dev verification.
- One GA4 injection point only — `app/layout.tsx`. If Frontend finds itself adding `<Script>` for GA4 anywhere else, that's a bug.

---

## Skills required (Frontend)

- `superpowers:verification-before-completion` — mandatory before reporting complete
- `superpowers:test-driven-development` — only if logic-bearing code is added (a pure scaffold likely has none; skip if N/A)
- `frontend-design:frontend-design` — optional for this step (no real design work yet; can skip)

---

## Pentest notes

Attack surface added in this step:
- Public-served Next.js app (no auth, no inputs, no API routes yet) — minimal surface
- GA4 third-party script load — known external dependency, served from `googletagmanager.com`
- No form handlers, no DB, no file uploads yet

Residual risk: none above baseline. Security headers and CSP land in Step 2.

---

## Hand-back

Frontend reports to AI CEO (relaying for Senior Engineer) with:
1. `git status` output (files added/modified)
2. Verification report (all checkboxes above with actual output pasted)
3. The exact rendered HTML excerpt around the GA4 tag(s) so duplication can be confirmed visually
4. Any deviations from this plan with reasons
5. Suggestion: proceed to Step 2 (security headers) or pause for AI CEO commit boundary
