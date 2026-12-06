# ADR-0010: Trunk-based git on GitHub, no PRs, ff-only merge after QA

## Status
Accepted

## Date
2026-12-06

## Context
One owner, several agents, GitHub remote (private). The owner chose direct merges into `main` without pull requests. Practices follow the `agent-skills:git-workflow-and-versioning` skill.

## Decision
- `main` is always deployable; only QA-passed code reaches it.
- One short-lived branch per Jira story: `feature/cat-<n>-<slug>` or `fix/cat-<n>-<slug>`, merged within 1–3 days.
- Atomic commits per verified slice: `<type>: <description>`, body with the why, footer `Refs: CAT-<n>`. Pre-commit: staged diff review, secret scan, tests, type check.
- After QA moves the ticket to Done, `frontend-engineer` rebases on `main`, re-tests, `git merge --ff-only`, pushes, deletes the branch. No force-push to `main`.
- Docs from shell-less agents are committed to `main` by the lead as `docs:` commits.
- Parallel agents use separate git worktrees.
- `CHANGELOG.md` (Keep a Changelog) gets an `[Unreleased]` line with every user-visible change; `release-engineer` cuts SemVer versions and annotated tags `vX.Y.Z` (v1 launch = `v1.0.0`).

## Alternatives Considered
### Pull requests with review
- Pros: a review record; CI gate.
- Cons: ceremony for a solo owner; QA already gates each story.
- Rejected by the owner. Can be revisited if collaborators join.

### Git-flow (develop/release branches)
- Rejected: long-lived branches add merge cost with no benefit here.

## Consequences
- No code review step: QA plus tests are the only gate, so engine tests (ADR-0008) matter. *(Amended by ADR-0012: a `code-reviewer` agent now reviews each story before QA.)*
- Linear history (ff-only) makes `git bisect` and reverts easy.
