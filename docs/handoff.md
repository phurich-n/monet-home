# Handoff

The lead's working note for the next session or after compaction. It holds in-flight state only; decisions live in their own files (spec, ADRs, PLAN, GLOSSARY). Overwrite it; do not append history.

Last updated: 2026-12-07

## Where we are
- Owner said: run the whole pipeline to the end without stopping at owner gates. **Production deploy still needs an explicit owner OK.**
- Done and on `main`: B1..B13 (CAT-9..22), all Done in Jira and pushed; `public/assets/sound/purr.mp3` added. `footer.line` and `lightbox.*` copy are lead placeholders in spec §5 (owner may change).
- Board statuses: To Do / In Progress / Done only (no In Review). Transitions: 11 / 21 / 31.
- Rules: Thai Jira + code comments; commits `Refs: CAT-<n>`, branch `feature/cat-<n>-<slug>`; `modern-web-guidance` mandatory for HTML/CSS/client JS.
- Sandbox: engineer subagents cannot run git in the main checkout, so the lead does the ff-merge + push after QA passes, then removes the worktree and branch.

## In flight
- Checkpoint C (owner review) and Epic Release (`release-engineer` preview deploy, then production deploy on owner OK).

## Next actions (in order)
1. Push `purr.mp3` commit to `origin`.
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
