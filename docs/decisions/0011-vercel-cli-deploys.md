# ADR-0011: Host on Vercel, deploy via CLI; production only on owner OK

## Status
Accepted. Auto-deploy from GitHub is deferred, not rejected.

## Date
2026-12-06

## Context
The site is static (ADR-0007) and needs a public URL. The owner wants to approve production releases. If Vercel's GitHub integration is connected, every push to `main` deploys to production, which would bypass that approval. The Vercel CLI is not installed yet.

## Decision
- Host on Vercel (Vite preset, `bun install`, `bun run build`, output `dist`).
- `release-engineer` deploys with the Vercel CLI: preview first; production only after the owner says yes, from a tagged release commit (ADR-0010).
- Do not connect the GitHub auto-deploy integration until the owner decides (revisit before or after the v1 launch).

## Alternatives Considered
### GitHub integration with auto-deploy on `main`
- Pros: zero-step deploys, preview URL per branch.
- Cons: removes the production approval gate.
- Deferred: can be enabled with production branch protection later.

### GitHub Pages / Netlify
- Rejected: Vercel tooling (MCP, skills) is already available to the agents.

## Consequences
- Releases are a deliberate step; nothing reaches production by accident.
- Needs `npm i -g vercel` (or `bun add -g vercel`) and a login by the owner before the first deploy.
