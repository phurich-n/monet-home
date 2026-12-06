# ADR-0005: Play scene: Monet cutouts on one pastel stage

## Status
Accepted (owner, 2026-12-06). Changes `docs/spec.md` §2 and §4: mood images are cutouts (or photo cards) at `public/moods/<mood-id>.webp`.

## Date
2026-12-06

## Context
The spec (§2) shows the play scene as a 4:5 photo frame that crossfades between mood photos. The photos come from different rooms (shelf, sofa, bed, floor), so every mood change also changes the background. The designer flagged that hit zones drawn on the idle photo will sit in the wrong place if crops don't line up Monet's head. The owner now has Canva Pro (background removal), and the visual direction (ADR-0004) is cutouts on pastel.

## Decision
Each mood is a Monet cutout placed on one shared pastel stage. Every cutout is scaled and positioned so her head sits on a shared anchor point recorded in `DESIGN.md`; hit zones are defined relative to that anchor.
Fallback per mood: if a cutout's fur edge looks chewed or haloed at 100% zoom, that mood uses its full photo in a rounded card on the same stage.

## Alternatives Considered
### Photo-frame crossfade (current spec)
- Pros: no cutout work; fully realistic.
- Cons: the background jumps every mood change; head alignment depends on crops of different scenes.
- Kept as the fallback per mood.

### Reshoot all moods in one scene on a tripod
- Pros: best realism, enables video loops.
- Cons: blocked on the cat's cooperation; the owner chose to use existing photos for v1.
- Deferred to after v1.

## Consequences
- One consistent scene; mood swaps read as Monet changing pose, not the room changing.
- Needs one cutout per mood (9 moods, 8 photos) and a recorded head anchor per cutout.
- Fur edges are the main risk; the fallback keeps the build unblocked.
- A second fallback trigger (spec §4): if the edge where the original photo cut Monet off cannot be pushed off the stage, that mood also uses a photo card.
- Mood swaps use a short scale "pop" instead of a crossfade, since crossfading two cutouts shows two half-visible poses (spec §2).
