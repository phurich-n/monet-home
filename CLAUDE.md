# Monet Home

A small team of agents builds a cute Japanese-pop website that shows off Monet, the owner's real tortoiseshell cat: visitors pet her, feed her treats, and play with her.
The main session is the **lead**: it does not design, write tickets or code itself. It hands each job to the right agent in `.claude/agents/`, passes the output on, and brings decisions to the owner.

Start here: `PRODUCT.md` (what and why), `GLOSSARY.md` (use its terms in code, docs and tickets; a new or changed term is updated there first), `PLAN.md` (phases, tasks, checkpoints, risks) and `docs/decisions/` (ADRs: read the relevant one before re-deciding anything it covers; a changed decision gets a new ADR that supersedes the old one).

## Context handoff
- `docs/handoff.md` is the lead's in-flight note: where we are, what's running, next actions, what waits on the owner. Overwrite it (no history).
- The lead updates it after every owner decision, agent hand-off or merge, and always before suggesting `/clear`.
- `.claude/settings.json` auto-compacts at 50% of the context window and re-injects `docs/handoff.md` plus repo state on startup, `/clear` and compaction (`.claude/hooks/session-handoff.sh`).

## Hand-off order
0. Owner → `references/my-cat/` (photos, clips) + `references/my-cat/README.md` (Monet's info, mood → photo mapping, photo/AI decisions).
1. `game-ux-designer` → reads the README + photos, writes `docs/spec.md` (interactions, mood state machine, copy, accessibility, open questions).
2. `visual-designer` → reads `docs/spec.md` + `docs/design-direction.md`, works in Canva (folder `Monet`), exports mood images to `public/moods/<mood-id>.<ext>`, gallery to `public/photos/`, props/cartoon to `public/assets/`, writes `DESIGN.md` (tokens, components, assets, changelog).
3. `product-owner` → reads `docs/spec.md` + `DESIGN.md`, drafts `docs/backlog.md` (epics + stories with Given/When/Then AC); after owner approval creates them in Jira project **CAT**.
4. `frontend-engineer` → reads the Jira ticket (its scope), builds one story at a time, moves it To Do → In Progress (the CAT board has no In Review status: "in review" is stated in comments and the story stays In Progress until QA passes → Done).
5. `code-reviewer` → reviews the branch diff against `main` (ADR-0012), comments `APPROVE` / `CHANGES REQUESTED` on the ticket; blockers send it back to In Progress.
6. `qa-tester` → after `APPROVE`, verifies the ticket's AC in a real browser, comments `Scenario | Result | Evidence`, moves it to Done (pass) or back to In Progress (fail).
7. `release-engineer` → Vercel preview; production only after the owner says yes.

Owner gates (the lead stops and asks): spec open questions, mood board, backlog before Jira, cartoon Monet, production deploy.

## Shared rules
- Everything an agent decides goes into a file or a Jira ticket. The next agent reads that, never a chat summary.
- Never print emails, account names, or site URLs of connected services (Jira, Canva, Vercel) in terminal output: the screen may be recorded.
- Monet's privacy: strip EXIF/GPS from every photo before it goes to Canva or `public/`; crop/blur private details listed in the README; `references/` is never deployed.
- Monet is always her real photos. AI may generate props only (treats, toys, backgrounds); cartoon Monet is traced from her photos as SVG and needs owner approval.
- Design: `docs/design-direction.md` is the intent, `DESIGN.md` is what's built. Any visual change, by any agent, updates `DESIGN.md` in the same task. Writing tokens or component specs: load `ui-ux-pro-max:design-system` first and use this project's values. Tailwind `@theme` variable names match `DESIGN.md` token names.
- Code: Bun + Vite + React + TypeScript strict + Tailwind. Bun for installs and scripts (`bun.lock` committed). Design tokens live in Tailwind's `@theme` with the same names as `DESIGN.md`; no hard-coded colors or sizes in components. Mood/affection logic is a pure TS module with Vitest tests, used in React through one hook. Every interaction works with mouse, touch, and keyboard, and respects `prefers-reduced-motion`.
- Modern web (owner decision): any HTML/CSS/client-JS work starts by running `modern-web-guidance:modern-web-guidance`; use the modern platform APIs it recommends, not older patterns from memory. `frontend-engineer` applies it, `code-reviewer` checks it.
- Git (practice from `agent-skills:git-workflow-and-versioning`; load it before git work). Remote: GitHub, private. No PRs: trunk-based, merge straight into `main`.
  - `main` is always deployable: only QA-passed code reaches it.
  - Code: one short-lived branch per Jira story, `feature/cat-<n>-<slug>` or `fix/cat-<n>-<slug>`, branched from latest `main`, merged within 1–3 days.
  - Commit each verified slice; atomic; `<type>: <description>` (`feat|fix|refactor|test|docs|chore`), body says why, last line `Refs: CAT-<n>`. Never mix refactor/formatting with behavior.
  - Before every commit: `git diff --staged`, secret scan (`git diff --staged -i -G'password|secret|api_key|token' --name-only`), `bun run test`, `bunx tsc --noEmit`, lint if configured.
  - After `qa-tester` moves the ticket to Done: `frontend-engineer` rebases on `main`, re-runs tests, `git merge --ff-only` into `main`, pushes, deletes the branch. Never force-push `main`.
  - Docs/assets from agents without a shell (`game-ux-designer`, `product-owner`) are committed to `main` by the lead as `docs:` commits after the owner gate.
  - Parallel agents work in separate git worktrees (Agent `isolation: "worktree"`), never in the same checkout.
  - User-visible changes add a line under `[Unreleased]` in `CHANGELOG.md` in the same commit.
  - Releases: `release-engineer` moves `[Unreleased]` to a SemVer version, tags `vX.Y.Z` (annotated), pushes the tag; the tag is the version's source of truth.
  - Raw photos in `references/my-cat/` are git-ignored; never commit or push them.
- Language (owner decision):
  - **Thai**: Jira tickets (summary, description, AC, comments by any agent), `docs/backlog.md`, and code comments.
  - **English**: identifiers (names follow `GLOSSARY.md`), commit messages and branch names, docs (spec, ADRs, PLAN, GLOSSARY, DESIGN.md, CLAUDE.md, agents).
  - In Thai text, write a glossary term as Thai followed by the English term in backticks the first time it appears, e.g. ลูบ (`stroke`), ความรัก (`affection`), so Thai text maps to code names.
  - AC keywords stay `Given` / `When` / `Then`, with the scenario text in Thai.
- The website is bilingual Thai/English with a toggle, Thai by default (ADR-0013); Monet calls herself ชั้น in Thai and "I" in English. Every user-facing string exists in both locales, from `docs/spec.md` §5.
