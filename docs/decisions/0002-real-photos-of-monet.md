# ADR-0002: Monet is always real photos; AI for props only

## Status
Accepted

## Date
2026-12-06

## Context
The site exists to show off one specific cat. Monet is a tortoiseshell with markings that identify her: a darker left side of the face, orange spots above the eyes, yellow-green eyes, a black front-left paw and an orange front-right paw. Canva's `generate-image` is text-to-image only; it cannot take her photo as a reference. 11 usable photos exist (`references/my-cat/README.md`).

## Decision
- Every depiction of Monet on the site is her real photo (full frame or Canva cutout).
- Moods with no matching photo reuse an existing photo per the README mapping (e.g. the yawn face crop for `annoyed`).
- AI generation is allowed only for props and decoration: treat tube, pompom, wand, backgrounds, patterns.
- A cartoon Monet is allowed as stylized support (favicon, speech-bubble avatar), drawn as SVG traced from her photos, keeping the identifying marks, and only after owner approval.

## Alternatives Considered
### AI-generate the missing moods realistically
- Rejected: output is a different tortoiseshell; people who know Monet notice, and it undermines a site about the real cat.

### Fully illustrated cartoon cat
- Rejected: loses the realism the owner asked for.

## Consequences
- The mood set is limited by the photos; some moods share or borrow photos (spec §4).
- Scenes differ between photos (shelf, sofa, bed, floor); see ADR-0005 for how the stage handles that.
- A later tripod reshoot can replace borrowed photos without code changes (asset ids stay the same).
