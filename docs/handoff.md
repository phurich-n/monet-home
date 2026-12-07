# Handoff

The lead's working note for the next session or after compaction. It holds in-flight state only; decisions live in their own files (spec, ADRs, PLAN, GLOSSARY). Overwrite it; do not append history.

Last updated: 2026-12-07

## Where we are
- Owner said: run the whole pipeline to the end without stopping at owner gates. **Production deploy still needs an explicit owner OK.**
- Done and on `main`: B1..B13 (CAT-9..22), all QA-passed (CAT-22 re-QA passed on 775055e: LCP 2.0-2.3 s, a11y 100, purr.mp3 verified). `footer.line`, `lightbox.*`, `play.title`, `meta.*` copy are lead placeholders in spec §5 (owner may change).
- Board statuses: To Do / In Progress / Done only (no In Review). Transitions: 11 / 21 / 31.
- Rules: Thai Jira + code comments; commits `Refs: CAT-<n>`, branch `feature/cat-<n>-<slug>`; `modern-web-guidance` mandatory for HTML/CSS/client JS.
- Sandbox: engineer subagents cannot run git in the main checkout, so the lead does the ff-merge + push after QA passes, then removes the worktree and branch.

## In flight
- Blocked: release preview waits for the owner to log in to Vercel.

## Next actions (in order)
1. Owner: run `vercel login` (CLI 68.6 installed, not logged in, project not linked).
2. `release-engineer`: preview deploy with `SITE_URL` set so `og:image` and `og:url` are absolute.
3. Production deploy after explicit owner OK.

## Carry-over notes

## Waiting on the owner
- Production deploy approval (and Vercel CLI install/login).
- Review items in `DESIGN.md` "Needs owner review" (cartoon Monet, OG image, privacy-edited photos, English copy).
- O1: `/pstack:create-verification-skill` (not blocking).
- Later: Vercel GitHub auto-deploy yes/no (ADR-0011).
