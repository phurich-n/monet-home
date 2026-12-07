# Handoff

The lead's working note for the next session or after compaction. It holds in-flight state only; decisions live in their own files (spec, ADRs, PLAN, GLOSSARY). Overwrite it; do not append history.

Last updated: 2026-12-07

## Where we are
- Owner said: run the whole pipeline to the end without stopping at owner gates. **Production deploy still needs an explicit owner OK.**
- Done and on `main` (pushed): B1..B5 (CAT-9..14), all QA-passed. Checkpoint A (owner playtest of the belly trap): owner can run `bun run dev`; numbers tunable in engine constants. Not blocking the pipeline.
- Board statuses: To Do / In Progress / Done only (no In Review). Transitions: 11 / 21 / 31.
- Rules: Thai Jira + code comments; commits `Refs: CAT-<n>`, branch `feature/cat-<n>-<slug>`; `modern-web-guidance` mandatory for HTML/CSS/client JS.
- Sandbox: engineer subagents cannot run git in the main checkout, so the lead does the ff-merge + push after QA passes, then removes the worktree and branch.

## In flight
- B6 CAT-15 (treat) building next (lead launches frontend-engineer).

## Next actions (in order)
1. B6 CAT-15, then B7 CAT-16, B8 CAT-17, B9 CAT-18, B13 CAT-19, B10 CAT-20, B11 CAT-21, B12 CAT-22.
3. `release-engineer`: preview only. Fix before deploy: meta description, robots.txt, absolute `og:image` URL.

## Carry-over notes
- `<html lang>` follows locale in B13. Non-idle mood images not preloaded (B4 asked to consider).
- Not yet browser-verified: mood swaps, alt change, aria-live announcements (B4 QA should cover).

## Waiting on the owner
- Production deploy approval (and Vercel CLI install/login).
- Review items in `DESIGN.md` "Needs owner review" (cartoon Monet, OG image, privacy-edited photos, English copy).
- O1: `/pstack:create-verification-skill` (not blocking).
- Later: Vercel GitHub auto-deploy yes/no (ADR-0011).
