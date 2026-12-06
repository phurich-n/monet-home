# ADR-0001: Agent team with file and Jira hand-offs

## Status
Accepted

## Date
2026-12-06

## Context
The site is built by Claude agents, not one long session. Context is lost between sessions and agents, so a decision that lives only in chat is lost too. The owner wants Jira tickets (epics + stories with acceptance criteria) and wants to approve key steps.

## Decision
Six agents in `.claude/agents/`, in pipeline order: `game-ux-designer` → `visual-designer` → `product-owner` → `frontend-engineer` → `qa-tester` → `release-engineer`. The main session is the lead and does not design, ticket, or code. *(Amended by ADR-0012: `code-reviewer` added between `frontend-engineer` and `qa-tester`, making seven agents.)*
- Every decision is written to a file (`docs/spec.md`, `DESIGN.md`, `docs/backlog.md`, ADRs) or a Jira ticket in project **CAT**; the next agent reads that, never a chat summary.
- Owner gates: spec open questions, mood board, backlog before Jira, cartoon Monet, production deploy.
- Jira flow: To Do → In Progress (frontend) → In Review (frontend) → Done (QA only).

## Alternatives Considered
### One general agent does everything
- Pros: no hand-off overhead.
- Cons: one context holds design, tickets, code and tests; quality drifts as it fills.
- Rejected: the owner asked for a team, and role prompts keep each agent's rules short.

### More roles (separate a11y auditor, performance auditor, git owner)
- Rejected: more hand-offs than work at this size. QA covers a11y/perf; git is split between frontend (merge) and release (tag).

## Consequences
- Agents can be re-run from files alone; a lost session costs little.
- Docs must be kept current, or the next agent builds from stale input (see ADR-0009 for `DESIGN.md`).
- Visual design comes before the backlog so stories can name real components and assets.
