# ADR-0003: Strip photo metadata; raw photos never leave the machine

## Status
Accepted

## Date
2026-12-06

## Context
Phone photos usually carry EXIF GPS, which would reveal the owner's home. Some photos also show private details: a person reflected in a TV (`igexport-Df1iIEtFBCP.jpg`), a branded treat box, outlets and household items (`igexport-C6A2o3KS-vM.jpg`). The current files are Instagram exports with no GPS, but future originals from the phone will have it. The repo will live on GitHub and the site is public.

## Decision
- Raw photos and clips stay in `references/my-cat/`, which is git-ignored (only its `README.md` is committed) and never deployed.
- Every image is stripped of EXIF/GPS (`exiftool -all=` or re-encode) before it goes to Canva or `public/`.
- Images with private details are cropped or blurred before export; until then they are held back from the gallery.
- `release-engineer` re-checks `public/` and the build output for metadata before every deploy.

## Alternatives Considered
### Commit originals to a private repo
- Rejected: private repos get shared or made public later; metadata in history is hard to remove.

### Trust Instagram exports
- Rejected: holds today, fails the first time an original is added.

## Consequences
- A fresh clone has no source photos; the owner must copy them in locally to re-export assets.
- One extra check per deploy.
