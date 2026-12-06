# ADR-0007: Static site, no backend, `localStorage` only

## Status
Accepted

## Date
2026-12-06

## Context
v1 needs to remember, per visitor: affection, treat timestamps (3 per 10 min), mute, whether the one-time peak was seen, and the last visit (spec §7). Nothing is shared between visitors. Leaderboards, accounts and share cards are out of scope (spec §8).

## Decision
A fully static site. State lives in one `localStorage` key `monet:v1` (JSON: `affection`, `treatTimestamps`, `muted`, `peakSeen`, `lastVisit`, and `lang` added by ADR-0013; the exact shape is in `docs/spec.md` §7). Every read and write is wrapped in try/catch; any failure falls back to first-visit defaults and the page still works.

## Alternatives Considered
### Backend + database (e.g. via the Vercel Marketplace)
- Rejected: no shared state to store; adds cost, ops and privacy surface.

### No persistence
- Rejected: return visits ("welcome back", treat cooldown, the peak moment) are part of the design.

## Consequences
- Progress is per browser; clearing site data resets Monet. Acceptable for v1.
- The key is versioned: an incompatible shape change needs a new key (`monet:v2`) or a migration, and counts as a breaking change for SemVer (ADR-0010).
- Adding shared features later (leaderboard) needs a new ADR.
