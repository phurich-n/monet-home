# Handoff

The lead's working note for the next session or after compaction. It holds in-flight state only; decisions live in their own files (spec, ADRs, PLAN, GLOSSARY). Overwrite it; do not append history.

Last updated: 2026-12-06

## Where we are
- Phase 0 is done except spec §9 Q9 and Q10. The spec has the bilingual copy, ชั้น, the cutout stage (ADR-0005), and "Visit" wording.
- Language rules (CLAUDE.md): Jira tickets, `docs/backlog.md` and code comments are in Thai. Identifiers, commits and docs are in English.
- Context hooks are in `.claude/settings.json`: auto-compact at 50%, and handoff re-injected on startup, clear and compact. They are active only after a restart or opening `/hooks`.
- Git: the first commit is on `main`, pushed to a private GitHub repo `monet-home`.

## In flight
- Nothing running.

## Next actions (in order)
1. Ask the owner spec §9 Q9 (approve the English copy) and Q10 (no browser-language auto-detect).
2. Phase 1: send `visual-designer` V1 (Canva mood board → owner gate), then V2 (`DESIGN.md` tokens via `ui-ux-pro-max:design-system`).
3. Optional in parallel: B2 engine spike by `frontend-engineer` (it needs only the spec). Formal stories come after `product-owner` P1/P2.

## Waiting on the owner
- Spec §9 Q9 and Q10.
- Later: whether to connect Vercel's GitHub auto-deploy (ADR-0011).
