# ADR-0006: Bun + Vite + React + TypeScript strict + Tailwind v4

## Status
Accepted (owner decision). Supersedes the earlier lead proposal of Vite + vanilla TypeScript, which was never built.

## Date
2026-12-06

## Context
One static page with interactive UI state (moods, meter, speech bubble, cooldowns), a gallery with a lightbox, and a design-token system. Built by agents that work best with well-known conventions. Bun 1.4.4 is installed on the dev machine.

## Decision
- **Bun**: package manager and script runner (`bun install`, `bun run dev|build|test`, `bunx`); `bun.lock` committed.
- **Vite**: dev server and build, output `dist/`.
- **React**: function components + hooks; no state library, no router (one page).
- **TypeScript** with `strict: true`; `bunx tsc --noEmit` before every commit.
- **Tailwind CSS v4**: tokens in one `@theme` block (ADR-0009); no hard-coded colors or sizes in components.
- **Vitest** for tests.

## Alternatives Considered
### Vite + vanilla TypeScript (no framework)
- Pros: smallest bundle, no framework.
- Cons: hand-written DOM updates for mood/meter/bubble state; less familiar to agents.
- Rejected by the owner.

### Next.js
- Rejected: server rendering, routing and functions are unused on a one-page static site.

### npm instead of Bun
- Rejected by the owner; Bun is faster and already installed.

## Consequences
- React adds some JS weight; keep the bundle small (no extra UI libraries without a reason) and watch LCP/INP in QA.
- Vercel needs a Bun-aware build (`bun install`, `bun run build`).
