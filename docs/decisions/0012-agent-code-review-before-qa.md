# ADR-0012: Agent code review before QA

## Status
Accepted. Amends the "no code review step" consequence of ADR-0010; the rest of ADR-0010 stands.

## Date
2026-12-06

## Context
ADR-0010 dropped pull requests, which left QA (behavior in a browser) and tests as the only gates. QA cannot see engine impurity, raw colors instead of tokens, missing cleanup of timers, leaked metadata, or off-glossary naming. These are cheap to catch in a diff and expensive later.

## Decision
Add a `code-reviewer` agent between `frontend-engineer` and `qa-tester`. It reviews the story branch diff against `main` with a project checklist and posts `APPROVE` or `CHANGES REQUESTED` on the Jira story. A blocker sends the story back to In Progress. QA starts only after `APPROVE`. Still no PRs: the review lives on the Jira story.

## Alternatives Considered
### Use GitHub pull requests for review
- Rejected: the owner chose direct merges; the review record on the Jira story is enough.

### Generic reviewer agent (`agent-skills:code-reviewer`)
- Rejected: it does not know this project's rules (ADR-0003, 0007, 0008, 0009, glossary, spec copy).

### Rely on QA only
- Rejected: QA tests behavior, not code quality or rule compliance.

## Consequences
- One more hand-off per story; small stories (S/M in `PLAN.md`) keep it cheap.
- The reviewer is read-only, so ownership of fixes stays with `frontend-engineer`.
