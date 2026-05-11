# SEO Site Template — agent-driven Next.js bootstrap

A reusable starting point for building SEO-focused marketing sites in **Next.js (App Router) + TypeScript**, driven by a defined chain of Claude Code subagents and grounded in a single set of project rules.

The point: stop re-deciding the same things every time you start a new SEO site. The agent pipeline, plugin/skill mandate, security rules, and SEO release checklist all live here. Clone the template, rename, and run the kickoff prompt — the agents handle the rest.

---

## What's in here

| File | Purpose |
| --- | --- |
| [`AGENT_WORKFLOW.md`](AGENT_WORKFLOW.md) | The build process. Defines the six agents, what each one does, how they hand work off, and the repeatable "add a new SEO page" subroutine. **Read this first.** |
| [`CLAUDE.md`](CLAUDE.md) | The project rules. Plugin/skill mandate, SEO release-blocker checklist, security carryover from the user's global directives, two-tier push gate. Loaded by Claude Code on every session in this project. |
| [`.claude/agents/`](.claude/agents/) | Six subagent definition files (`ceo.md`, `senior-engineer.md`, `seo.md`, `frontend.md`, `backend.md`, `code-reviewer.md`) that Claude Code's `Agent` tool invokes by name. |
| `.gitignore` | Standard Node + Next.js ignores. Calls out `.env*` so Resend/API keys never get committed. |

---

## How to use this template for a new SEO site

```
1. Copy this whole directory to a new folder named for the project
   (e.g., copy to c:\Users\Tivon\client-acme\)

2. Open the new folder in Claude Code.

3. Rename anything project-specific in CLAUDE.md (the brand name,
   the production URL, the contact email).

4. Run the kickoff prompt in chat:
   "Initialize a new SEO site for <client>. Read AGENT_WORKFLOW.md
   and CLAUDE.md, then dispatch the AI CEO agent with this brief:
   <one-paragraph description of the business, location, and target
   keywords>."

5. The AI CEO agent takes it from there — brainstorms the site map,
   dispatches the SEO agent for keyword research, hands off to
   Senior Engineer, etc.

6. Approve the push gate when the AI CEO escalates to you (Human CEO).
```

---

## What this template does NOT include

- **The Next.js app itself.** This is the bootstrap *for* building it. The agent pipeline scaffolds Next.js on demand, sized to the project.
- **A GitHub remote.** Local git only by default — push wherever you want when you're ready.
- **A CMS service.** Default content storage is **MDX in repo** (`content/blog/`, `content/case-studies/`, `content/locations/`). The AGENT_WORKFLOW doc has a "swap in a hosted CMS" section if you need one later.
- **Any client-specific content.** Copy / brand / colors / OG images all get filled in per project by the Frontend agent against the SEO agent's brief.

---

## Inheritance

Project-level [`CLAUDE.md`](CLAUDE.md) **layers on top of** the user's global directives at `~/.claude/CLAUDE.md` (security-first, human-verification, regulated-systems guardrails). Where the project file is silent, the global rules apply unchanged. Where they conflict, the user's explicit instruction wins.

---

## Versioning the template

Treat this template repo as **the spec** — don't fork-and-edit it inside a client project. If you find a workflow improvement while building a client site, port the change back to the template and bump the version note in this README.

Current template version: **v0.1** (2026-05-10)
