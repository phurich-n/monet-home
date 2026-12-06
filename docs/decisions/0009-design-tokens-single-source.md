# ADR-0009: `DESIGN.md` tokens are the Tailwind `@theme` names

## Status
Accepted

## Date
2026-12-06

## Context
Design (Canva, `visual-designer`) and code (`frontend-engineer`) are done by different agents. Without one naming scheme, colors and sizes drift and nobody knows which value is right.

## Decision
- `DESIGN.md` (project root) is the record of the design system as built; `docs/design-direction.md` is intent only.
- Tokens follow `ui-ux-pro-max:design-system` structure (primitive → semantic → component), named in Tailwind v4 `@theme` namespaces (`--color-*`, `--font-*`, `--text-*`, `--spacing-*`, `--radius-*`, `--shadow-*`, `--ease-*`, `--animate-*`).
- Code defines them in one `@theme` block with the same names. Components use only token classes; no raw hex/px, no arbitrary values unless `DESIGN.md` lacks a token (then raise it).
- Any visual change by any agent updates `DESIGN.md` in the same commit; a mismatch between code and `DESIGN.md` is reported, not silently resolved.

## Alternatives Considered
### Tokens only in code
- Rejected: the designer and product owner can't read them; stories can't reference them.

### Separate token JSON + build step (Style Dictionary)
- Rejected: tooling for a one-page site; Tailwind v4 `@theme` already exposes CSS variables.

## Consequences
- One rename touches `DESIGN.md` and `@theme` together.
- QA can check visuals against named tokens.
