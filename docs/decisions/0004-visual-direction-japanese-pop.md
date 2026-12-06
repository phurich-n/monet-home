# ADR-0004: Visual direction: cute Japanese pop

## Status
Accepted

## Date
2026-12-06

## Context
The owner wants the site to feel cute, Japanese, and pop, citing an Instagram account of a Japanese web designer as the mood. Monet's own colors (dark chocolate, caramel, yellow-green eyes) and her blue bed give a natural palette base. Full detail: `docs/design-direction.md`.

## Decision
- Real Monet cutouts on flat pastel stages; cream paper background; thin ink-line doodles (hearts, sparkles, paws); pill buttons with ink outline and offset "sticker" shadow; yellow highlighter behind key words; small katakana accents (decorative, `aria-hidden`).
- Palette from Monet plus pop accents (`--paper`, `--ink`, `--caramel`, `--sakura`, `--sky`, `--lemon`, `--matcha`, `--eye`); body text always ink on paper or pastel.
- Type: Mali (display), IBM Plex Sans Thai (body), Zen Maru Gothic (katakana accents).
- The reference account is inspiration only; none of its art, characters, layouts or text is copied.

## Alternatives Considered
### Minimal photo-gallery look
- Rejected: does not match the owner's request; the playful interactions need a playful frame.

### Kawaii cartoon world
- Rejected: conflicts with ADR-0002 (real photos).

## Consequences
- Background removal (Canva Pro) becomes a core asset step, so fur-edge quality is a risk (see ADR-0005).
- Three web fonts: subset and preload carefully to protect LCP.
