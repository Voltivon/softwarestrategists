# SoftwareStrategists — Marketing & AI Automation Agency Site

Next.js (App Router) + TypeScript + Tailwind v4. Driven by a defined chain of Claude Code subagents — read [`AGENT_WORKFLOW.md`](AGENT_WORKFLOW.md) and [`CLAUDE.md`](CLAUDE.md) before contributing.

---

## Quickstart

```bash
# 1. Install deps
npm install

# 2. Local env — copy the example and edit if needed
cp .env.example .env

# 3. Dev server (http://localhost:3000)
npm run dev
```

### Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Dev server with HMR on `:3000` |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript) |
| `npm run type-check` | `tsc --noEmit` |

---

## Project rules

| File | Purpose |
| --- | --- |
| [`CLAUDE.md`](CLAUDE.md) | Locked brand tokens, SEO release-blocker checklist, security carryover, two-tier push gate. Loaded by Claude Code on every session. |
| [`AGENT_WORKFLOW.md`](AGENT_WORKFLOW.md) | The six subagents and the order they run in. Read this first. |
| [`.claude/agents/`](.claude/agents/) | Subagent definition files (CEO, Senior Engineer, SEO, Frontend, Backend, Code Reviewer). |
| [`docs/plans/`](docs/plans/) | Authoritative per-step plans from Senior Engineer / AI CEO. |

---

## Stack

- **Framework:** Next.js 16 (App Router) + TypeScript (strict)
- **Styling:** Tailwind v4 (CSS-first config in `app/globals.css` `@theme` block)
- **Type:** Poppins via `next/font/google` (self-hosted, zero CLS)
- **Analytics:** GA4 (`G-5V1G92HRCM`) injected once via `@next/third-parties/google` in `app/layout.tsx`
- **Hosting:** Vercel (preview only until Human CEO authorizes cutover — see [`CLAUDE.md`](CLAUDE.md) §0)

---

## Locked design tokens

| Token | Value | Source |
| --- | --- | --- |
| `--color-accent` | `#39FF14` (neon green) | CLAUDE.md §0 |
| `--color-bg` | `#000000` | CLAUDE.md §0 |
| `--color-fg` | `#ffffff` | derived |
| `--font-sans` | Poppins → system-ui fallback | CLAUDE.md §0 |

Do not introduce new colors or fonts without going through the `design-system` skill and a token update in `app/globals.css`.

---

## Pre-push checklist

Every push requires both AI CEO + Human CEO authorization (CLAUDE.md §7). Before requesting a push:

- [ ] `npm run build` succeeds
- [ ] `npm run lint` clean
- [ ] `npm run type-check` clean
- [ ] SEO release-blocker checklist (CLAUDE.md §4) passes for every page touched
- [ ] GA4 tag present in rendered HTML **exactly once** (curl + grep)
- [ ] Code Reviewer agent signed off
