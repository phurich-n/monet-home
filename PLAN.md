# Implementation Plan: Monet Home v1

Source spec: `docs/spec.md` · Decisions: `docs/decisions/` · Team and rules: `CLAUDE.md` · Date: 2026-12-06

## Overview
A one-page, cute Japanese-pop website about Monet, the owner's real tortoiseshell cat. Visitors pet her (head and chin are safe, the belly is a trap), feed her a lickable treat, and toss her toys. She reacts with real photos, an affection meter, and Thai speech bubbles. The page also has a hero, a gallery, and an About section. It is a static site on Vercel, launching as `v1.0.0`.

## Architecture decisions
| ADR | Decision |
|---|---|
| 0001 | Six-agent pipeline; hand-offs via files and Jira project CAT; owner gates |
| 0002 | Monet is always real photos; AI for props only; cartoon SVG traced from photos |
| 0003 | Strip EXIF/GPS; raw photos git-ignored and never deployed |
| 0004 | Cute Japanese pop: pastel stage, ink doodles, sticker pills |
| 0005 | Cutouts on one pastel stage (fallback: photo card per mood) |
| 0006 | Bun + Vite + React + TS strict + Tailwind v4, Vitest |
| 0007 | Static, `localStorage` key `monet:v1`, no backend |
| 0008 | Mood/affection engine as a pure TS module + `useMonet` hook |
| 0009 | `DESIGN.md` token names = Tailwind `@theme` names |
| 0010 | Trunk-based, no PRs, ff-only merge after QA, SemVer tags |
| 0011 | Vercel via CLI; production only on owner OK |
| 0012 | `code-reviewer` reviews each story before QA |
| 0013 | Thai/English toggle, Thai default, typed dictionaries |

## Dependency graph
```
owner decisions (spec Qs, ADR-0005)
        │
        ├── mood board ──► DESIGN.md tokens ──► scaffold + @theme (B1)
        │                       │
        │                  mood assets (cutouts/crops, anchor) ──► stage UI (B3)
        │
        └── engine (B2, needs only the spec) ──► stage UI (B3) ──► pet (B4) ──► belly trap (B5)
                                                    ├──► feed (B6)
                                                    ├──► toys (B7)
                                                    └──► idle/sleep/peak (B8) ──► persistence (B9)
hero/about (B10), gallery (B11): need only B1 + assets
a11y/perf pass (B12): after everything
```

## Task list
Build tasks (B*) become Jira stories in **CAT**; `product-owner` adds the keys here once created. Each build task is one branch, one QA pass, one ff-merge (ADR-0010).

### Phase 0: Decisions (lead + owner)
- [ ] D1: Owner answers spec §9 (8 open questions); `game-ux-designer` updates `docs/spec.md`.
- [ ] D2: Owner accepts or rejects ADR-0005; the lead updates the ADR status, and the spec if accepted.
- [ ] D3: Create the private GitHub repo `monet-home`, make the first commit, push (needs owner OK).
- [ ] D4: Confirm the CAT board columns (To Do / In Progress / In Review / Done) and which Atlassian site to use.

### Phase 1: Design (`visual-designer`)
- [ ] V1: Mood board, palette and type in Canva → **owner gate**.
  - AC: the Canva link is shared with the lead (not printed); it follows `docs/design-direction.md`.
- [ ] V2: `DESIGN.md` v1: tokens (ui-ux-pro-max design-system structure, Tailwind names), and component specs for pill button, speech bubble, meter, stage, gallery card, doodles.
  - AC: every token in the spec's UI is named; the contrast pairs are checked.
- [ ] V3: Mood assets: 9 moods from 8 photos.
  - Steps: EXIF stripped, crops and blurs per the README, cutouts (or a photo-card fallback), head anchor recorded, exported to `public/moods/`.
  - AC: the file names match the mood ids; there is no metadata (checked with exiftool or ffprobe); each mood's anchor is in `DESIGN.md`.
- [ ] V4: Props: treat tube, pompom, wand, doodle set (SVG / transparent PNG).
- [ ] V5: Gallery exports: 11 WebP files at 1600 px long edge in `public/photos/`. The two privacy photos are included only once edited.
- [ ] V6: Cartoon Monet SVG (favicon and bubble avatar) → **owner gate** (side by side with a reference photo).

### Checkpoint: Design
- [ ] `DESIGN.md` complete; assets in `public/`; owner approved the mood board and cartoon.

### Phase 2: Backlog (`product-owner`)
- [ ] P1: `docs/backlog.md`: epics and stories for B1–B12, with Given/When/Then AC, spec §, and `DESIGN.md` components → **owner gate**.
- [x] P2: Created in Jira CAT (CAT-1..8 epics, CAT-9..22 stories); keys recorded in the table below.

### Phase 3: Build (`frontend-engineer` → `qa-tester`)
Ordered so the riskiest work (engine, belly trap) comes first. Sizes: S = 1–2 files, M = 3–5 files.

| Task | Story | AC (summary) | Depends on | Size | Jira |
|---|---|---|---|---|---|
| **B1** | Scaffold: Bun/Vite/React/TS strict/Tailwind v4/Vitest; `@theme` from `DESIGN.md`; empty page deployed as a preview | `bun run build`, `bun run test` and `tsc` pass; the preview URL renders; no hard-coded colors | V2 | S | CAT-9 |
| **B2** | Mood engine (pure module) + tests | All §4 transitions and priorities; belly tolerance 3–5 and its 6 s reset; treat 3 per 10 min; idle 45 s → yawn → sleep, paused while hidden; decay floor 0; peak only once. All tested with fake timers | spec | M | CAT-10 |
| **H1** | `useMonet` hook + `th`/`en` line dictionaries (added after the backlog split) | See `docs/backlog.md` H1 | B1, B2 | S | CAT-11 |
| **B3** | Stage + meter + speech bubble, rendering `idle` via `useMonet` | Stage ≤ 70vh, `touch-action: none`; meter `role="meter"`; bubble `aria-live`; alt text changes with the mood | B1, B2, V3 | M | CAT-12 |
| **O1** | **Owner action** after B3 is merged: run `/pstack:create-verification-skill` to create a project skill that drives the site like a visitor (pet, feed, toys). `frontend-engineer` and `qa-tester` use it from then on | the skill exists in `.claude/skills/` and passes one pet → happy run | B3 | — | — |
| **B4** | Pet head/chin (drag zones + chips + keyboard) → `happy` | 40 px = 1 stroke; 3 strokes in 2 s → `happy`; Enter/Space = 1 stroke, auto-repeat ignored | B3 | M | CAT-13 |
| **B5** | Belly trap → `annoyed` | Over the tolerance → `annoyed` 4 s, −5 affection, petting locked with the "still sulking" copy | B4 | S | CAT-14 |
| — | **Checkpoint A: owner playtests the belly trap** (preview URL); tune the numbers in the engine constants | | | | — |
| **B6** | Feed treat (drag or button) + cooldown | → `eating` 3 s → `happy` 3 s; +3; disabled label with minutes left; ends `annoyed`; wakes her from sleep | B3 | M | CAT-15 |
| **B7** | Toys: pompom + wand | Pompom: arc → `curious` → `play-pompom`. Wand: 3 direction changes = 1 wiggle. 1.5 s cooldown; button and keyboard paths | B3 | M | CAT-16 |
| **B8** | Idle → yawn → sleep, decay, peak moment | 45 s → `yawn` 2 s → `sleeping`; first input wakes her via `curious`; first time at 100 → sleep + trust line, once | B3 | S | CAT-17 |
| **B9** | Persistence + welcome back + sound toggle | `monet:v1` read/write in try/catch, works with storage blocked; `lastVisit` > 1 h → `curious` + welcome line; muted by default and persisted | B6, B8 | M | CAT-18 |
| — | **Checkpoint B: the full play loop works end to end on a phone** | | | | — |
| **B13** | Language toggle (th/en) | All strings come from typed `th`/`en` dictionaries (from B3 onward); the toggle switches copy, alt text and `<html lang>`; the choice persists; the default is Thai | B3, B9 | S | CAT-19 |
| **B10** | Hero + About + footer | Copy from spec §5; CTA scrolls to the stage; hero image has `fetchpriority="high"` | B1, V3 | S | CAT-20 |
| **B11** | Gallery + lightbox | Grid of `public/photos/`; lightbox with Esc, ←/→, swipe; focus trapped and returned to the thumbnail | B1, V5 | M | CAT-21 |
| **B12** | Polish: reduced motion, a11y and performance pass | Reduced motion gives instant swaps and no particles; axe shows no serious issues; mobile Lighthouse LCP < 2.5 s and CLS < 0.1 | all | S | CAT-22 |
| — | **Checkpoint C: QA full regression + Lighthouse; `CHANGELOG.md` `[Unreleased]` complete** | | | | — |

Every build task is verified with:
- `bun run build`, `bun run test` and `bunx tsc --noEmit` all pass.
- `frontend-engineer` self-checks with mouse, touch (390×844), keyboard and reduced motion.
- `code-reviewer` posts `APPROVE` (ADR-0012).
- `qa-tester` runs every AC scenario and the ticket reaches Done.

### Phase 4: Release (`release-engineer`)
- [ ] R1: Install the Vercel CLI and complete the owner login (owner action).
- [ ] R2: Pre-flight: build, tests and `tsc` pass; no metadata in `dist/`; `references/` is absent from the build.
- [ ] R3: Cut `v1.0.0` (changelog entry and annotated tag), then deploy a preview.
- [ ] R4: **Owner gate**, then production deploy of the tagged commit; report the production URL.

## Parallelization
- **Can run at the same time:**
  - B2 (engine) only needs the spec, so it can start while Phase 1 design runs.
  - Once B3 is merged: B6, B7 and B8 touch separate actions, so they can run in separate worktrees.
  - B10 and B11 are independent of the play scene.
- **Must run in order:**
  - B1 → B3 → B4 → B5.
  - B9 comes after B6 and B8, because it persists what they create.
- **Shared contract:** the engine's event and state types (B2) are the contract. Changing them after B3 means coordinating every open branch.

## Risks and mitigations
| Risk | Impact | Mitigation |
|---|---|---|
| Fur edges look bad on cutouts | High | Per-mood fallback to a photo card (ADR-0005); check at 100% before export |
| Head anchors misaligned between moods, so hit zones drift | High | Record the anchor per cutout in `DESIGN.md`; define zones relative to the anchor; QA checks every mood |
| Timer and priority bugs in the engine | High | Pure module with fake-timer tests (ADR-0008); built first |
| Belly trap feels unfair or boring | Med | Checkpoint A playtest; the numbers live in one constants object |
| Three web fonts slow LCP on mobile | Med | Subset Thai/katakana, preload the display font, `font-display: swap`; measured in B12 |
| Private details or GPS leak into the build | High | ADR-0003; `release-engineer` re-checks before every deploy |
| `touch-action: none` on the stage traps scrolling on phones | Med | Stage ≤ 70vh; QA scrolls past the stage on a 390×844 viewport |
| Owner gates stall the pipeline | Low | B2 can proceed during design; batch the gate questions |

## Open questions (owner)
1. Spec §9: eight questions (UI language, pronoun, happy/annoyed photos, belly tolerance, decay, treat limit, gallery edits). The defaults are in the spec.
2. ADR-0005: accept the pastel cutout stage?
3. GitHub: create the private repo `monet-home` and push the first commit?
4. Vercel: connect GitHub auto-deploy after launch, or keep CLI-only (ADR-0011)?
