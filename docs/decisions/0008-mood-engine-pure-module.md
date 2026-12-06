# ADR-0008: Mood and affection logic as a pure TypeScript module + one hook

## Status
Accepted

## Date
2026-12-06

## Context
The game rules (spec §3–4) are the riskiest code: priorities between 9 moods, one-timer-at-a-time, belly tolerance (random 3–5, reset after 6 s), treat cooldown over real time, idle 45 s → yawn → sleep paused while the tab is hidden, affection gains/decay, the one-time peak at 100. Bugs here are timing bugs, hard to see by clicking around.

## Decision
- All rules live in one module with no DOM and no React (e.g. `src/engine/`): a reducer-style `(state, event, now) → state` plus pure helpers. Time and randomness are passed in, never read inside.
- React uses it through one hook (e.g. `useMonet`) that owns the timers, visibility, persistence (ADR-0007) and calls into the engine.
- Vitest covers the engine: every transition, priorities, belly tolerance edges (3 and 5), cooldown boundaries, idle/visibility timers with fake timers, decay floor, peak only once.

## Alternatives Considered
### Logic inside React components/effects
- Rejected: timers scattered across effects; hard to test; StrictMode double-invokes effects.

### State-machine library (e.g. XState)
- Rejected: a dependency for ~9 states that a reducer handles; adds a concept agents must learn.

## Consequences
- The engine can be built and tested before any UI exists (good first slice).
- UI components stay thin: render the current mood, send events.
- Tuning numbers (tolerance, timers, gains) live in one constants object, easy to change after playtests.
