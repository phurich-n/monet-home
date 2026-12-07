# Handoff

The lead's working note for the next session or after compaction. It holds in-flight state only; decisions live in their own files (spec, ADRs, PLAN, GLOSSARY). Overwrite it; do not append history.

Last updated: 2026-12-07

## Where we are
- Owner said: run the whole pipeline to the end without stopping at owner gates. **Production deploy still needs an explicit owner OK.**
- Done and on `main` (not yet pushed after B12): B1..B13 (CAT-9..22); B1..B11 + B13 QA-passed in Jira, B12 (CAT-22) LCP/CHANGELOG/OG fixes merged to `main` (`86685c5`) and verified locally via `tsc`, 123 tests, `build` and 3 mobile Lighthouse runs (~1.97 s LCP) — Jira CAT-22 still needs QA re-verify comment / transition to Done. Purr file missing: owner must supply `public/assets/sound/purr.mp3`. `footer.line` and `lightbox.*` copy are lead placeholders in spec §5 (owner may change).
- Board statuses: To Do / In Progress / Done only (no In Review). Transitions: 11 / 21 / 31.
- Rules: Thai Jira + code comments; commits `Refs: CAT-<n>`, branch `feature/cat-<n>-<slug>`; `modern-web-guidance` mandatory for HTML/CSS/client JS.
- Sandbox: engineer subagents cannot run git in the main checkout, so the lead does the ff-merge + push after QA passes, then removes the worktree and branch.

## In flight
- Checkpoint C (owner review of B12) and Epic Release (`release-engineer` preview deploy, then production deploy on owner OK).
- Jira `CAT-22` still In Progress (needs final QA re-verify/Done transition from a session with Atlassian MCP).

## Next actions (in order)
1. Re-verify B12 (CAT-22) in browser/Jira and mark CAT-22 Done; push `main` to `origin`.
2. `release-engineer`: preview deploy with `SITE_URL` set so `og:image` and `og:url` are absolute.
3. Production deploy after explicit owner OK.

## Carry-over notes
- `<html lang>` follows locale in B13. Non-idle mood images not preloaded (B4 asked to consider).
- Not yet browser-verified: mood swaps, alt change, aria-live announcements (B4 QA should cover).

## Waiting on the owner
- Production deploy approval (and Vercel CLI install/login).
- Review items in `DESIGN.md` "Needs owner review" (cartoon Monet, OG image, privacy-edited photos, English copy).
- O1: `/pstack:create-verification-skill` (not blocking).
- Later: Vercel GitHub auto-deploy yes/no (ADR-0011).
