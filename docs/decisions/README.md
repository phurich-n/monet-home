# Architecture Decision Records

Why the project is built the way it is. Read the relevant ADR before re-deciding anything it covers.
Lifecycle: Proposed → Accepted → Superseded / Deprecated. Never delete an ADR; supersede it with a new one.
New ADR: next number, `NNNN-kebab-title.md`, same headings as the others.

| # | Decision | Status |
|---|---|---|
| [0001](0001-agent-team-and-hand-offs.md) | Agent team with file/Jira hand-offs | Accepted |
| [0002](0002-real-photos-of-monet.md) | Monet is always real photos; AI for props only | Accepted |
| [0003](0003-photo-privacy.md) | Strip metadata; raw photos never leave the machine | Accepted |
| [0004](0004-visual-direction-japanese-pop.md) | Visual direction: cute Japanese pop | Accepted |
| [0005](0005-play-scene-pastel-cutout-stage.md) | Play scene: cutouts on one pastel stage | Accepted |
| [0006](0006-tech-stack.md) | Bun + Vite + React + TS strict + Tailwind v4 | Accepted |
| [0007](0007-static-site-localstorage.md) | Static site, no backend, `localStorage` only | Accepted |
| [0008](0008-mood-engine-pure-module.md) | Mood/affection logic as a pure TS module + one hook | Accepted |
| [0009](0009-design-tokens-single-source.md) | `DESIGN.md` tokens = Tailwind `@theme` names | Accepted |
| [0010](0010-git-trunk-based-no-prs.md) | Trunk-based git, no PRs, ff-only merge after QA | Accepted |
| [0011](0011-vercel-cli-deploys.md) | Vercel via CLI; production only on owner OK | Accepted |
| [0012](0012-agent-code-review-before-qa.md) | `code-reviewer` agent reviews each story before QA (amends 0010) | Accepted |
| [0013](0013-bilingual-thai-english.md) | Thai/English toggle (Thai default), typed string dictionaries, no i18n library | Accepted |
