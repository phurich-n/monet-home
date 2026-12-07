# Handoff

The lead's working note for the next session or after compaction. It holds in-flight state only; decisions live in their own files (spec, ADRs, PLAN, GLOSSARY). Overwrite it; do not append history.

Last updated: 2026-12-07

## Where we are
- Owner said: run the whole pipeline to the end without stopping at owner gates. **Production deploy still needs an explicit owner OK.**
- v1.0.0 released and LIVE in production (tag v1.0.0 at e408d34; alias monet-home.vercel.app is public, per-deployment URLs are SSO-protected). All stories B1..B13 (CAT-9..22) Done. Lead placeholder copy in spec §5 (footer.line, lightbox.*, play.title, meta.*) awaits owner review.
- Board statuses: To Do / In Progress / Done only (no In Review). Transitions: 11 / 21 / 31.
- Rules: Thai Jira + code comments; commits `Refs: CAT-<n>`, branch `feature/cat-<n>-<slug>`; `modern-web-guidance` mandatory for HTML/CSS/client JS.
- Sandbox: engineer subagents cannot run git in the main checkout, so the lead does the ff-merge + push after QA passes, then removes the worktree and branch.

## In flight

## Next actions (in order)
1. Owner: review DESIGN.md "Needs owner review" (esp. #5 privacy-edited photos, #2 cartoon Monet) and the English copy.
2. Close Jira epics CAT-1..8 (still To Do) if wanted.
3. Rollback if needed: `vercel rollback dpl_2oWQEya2AB2xSQb9UXfnoqruZ3P7` (previous prod deployment).

## Carry-over notes

## Waiting on the owner
- Production deploy approval (and Vercel CLI install/login).
- Review items in `DESIGN.md` "Needs owner review" (cartoon Monet, OG image, privacy-edited photos, English copy).
- O1: `/pstack:create-verification-skill` (not blocking).
- Later: Vercel GitHub auto-deploy yes/no (ADR-0011).
