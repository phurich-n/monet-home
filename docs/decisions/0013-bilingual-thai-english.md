# ADR-0013: Bilingual Thai/English with a toggle, typed string dictionaries

## Status
Accepted (owner decision, spec §9 Q1 and Q2)

## Date
2026-12-06

## Context
The spec proposed Thai only for v1. The owner chose a Thai/English toggle. Visitors include IG followers who may not read Thai. Monet's lines carry her personality, so the English lines need to be written for English speakers, not translated word for word. In Thai she calls herself ชั้น.

## Decision
- Two locales: `th` (default on the first visit) and `en`. A visible toggle switches them. The choice is saved in `monet:v1` (ADR-0007).
- Every user-facing string, including alt text and accessible names, lives in one typed dictionary per locale (e.g. `src/i18n/th.ts`, `src/i18n/en.ts`) keyed by the spec §5 keys. The `en` dictionary must have exactly the same keys as `th`; TypeScript enforces this. Components never hold literal copy.
- `<html lang>` follows the locale. Switching does not re-announce the current line.
- No i18n library.

## Alternatives Considered
### Thai only (the spec's default)
- Rejected by the owner.

### i18n library (react-i18next, FormatJS)
- Pros: plurals, interpolation, lazy loading.
- Cons: a dependency and runtime setup for about 50 short strings in 2 locales. Our only interpolation is `{n}` and `{m}`.
- Rejected: a typed dictionary plus a tiny format helper is enough. Revisit if a third locale or complex plurals appear.

### Auto-detect the browser language
- Deferred to the spec owner (`docs/spec.md`). The default is Thai with no auto-detect.

## Consequences
- Every copy change touches two files. The type check catches missing keys, but not missing tone; the owner reviews the English lines.
- Fonts must cover Latin as well as Thai (Mali and IBM Plex Sans Thai do).
- Layout must fit the longer of the two strings in pills and the speech bubble.
