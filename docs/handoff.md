# Handoff

The lead's working note for the next session or after compaction. It holds in-flight state only; decisions live in their own files (spec, ADRs, PLAN, GLOSSARY). Overwrite it; do not append history.

Last updated: 2026-12-06

## Where we are
- All owner questions are decided (spec §9 Q1–Q10). The owner then said: run the whole pipeline to the end without stopping at the owner gates (mood board, backlog before Jira, cartoon Monet). **Still needs an explicit owner OK: production deploy.** Review items are collected in `DESIGN.md` ("Needs owner review") and in the final report.
- First commit `27acd83` is on `main`, pushed to the private GitHub repo `monet-home`.
- Language rules: Jira tickets, `docs/backlog.md` and code comments in Thai; identifiers, commits and docs in English.
- Context hooks in `.claude/settings.json` (auto-compact at 50%, handoff re-injected) need a restart or `/hooks` to take effect.

## In flight (both started this session, background)
- `visual-designer`: Phase 1 V1–V6 in Canva; writes `DESIGN.md`, `public/moods|photos|assets`; commits to `main` locally, does not push.
- `frontend-engineer`: B2 mood engine + tooling on branch `feature/b2-mood-engine` in a worktree; does not push or merge.

## Next actions (in order)
1. When both report: review results; merge `feature/b2-mood-engine` into `main` after `code-reviewer` (read-only review of the branch diff), then push.
2. `product-owner`: draft `docs/backlog.md` (Thai) from `docs/spec.md` + `DESIGN.md`; create epics/stories in Jira CAT (check `getAccessibleAtlassianResources`; ask the owner only if several sites).
3. Build B1 (tokens into `@theme`), then B3 → B13 story by story: `frontend-engineer` → `code-reviewer` → `qa-tester` → ff-merge. Create the pstack verification skill (O1) is an owner action: `/pstack:create-verification-skill` after B3.
4. `release-engineer`: preview deploy only. Vercel CLI is not installed (owner action); production waits for the owner.

## Waiting on the owner
- Production deploy approval (and the Vercel CLI install/login).
- Review of the English copy, the mood board and the cartoon Monet (items listed in `DESIGN.md`).
- O1: `/pstack:create-verification-skill` after B3.
- Later: Vercel GitHub auto-deploy yes/no (ADR-0011).
