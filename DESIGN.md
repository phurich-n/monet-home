# DESIGN.md: Monet Home design system (as built)

Owner of this file: `visual-designer`. Intent lives in `docs/design-direction.md`; this file records what exists now. If Frontend's CSS and this file disagree, report it to the lead.

## Needs owner review

The owner waived the mood-board and cartoon gates, so everything below was decided by the Visual Designer. Check these:

| # | Judgment call | Why | Fallback if you disagree |
|---|---|---|---|
| 1 | `play-pompom` is a **photo card**, not a cutout | The source photo cuts Monet off at the top (back), the bottom (front leg) and the right ear tip. The ear alone would need the head at 0.71 of stage width to push off the stage | Reshoot with her fully in frame, or accept a cutout with a visible ear tip |
| 2 | **Cartoon Monet** was drawn from the photos and shipped without owner sign-off | The gate was waived. Face is simplified: dark face, viewer-left side darker, small caramel cheek | Replace with the simple paw/heart favicon (add `public/favicon-paw.svg`) or ask for a redraw |
| 3 | Left/right in marks: "left side darker", "front left paw black, right orange" are read **from the viewer's side** (as in the idle photo) | README does not say whose left | Flip the SVG horizontally |
| 4 | Props are **hand-drawn SVG**, not AI images | Tiny files, exact palette, no brand risk | Ask for AI-painted variants of the treat tube |
| 5 | Gallery privacy edits: TV photo and sofa-lick photo have the room **replaced by a soft fill** (Canva cutout mask + fill from background pixels only). Nothing held back | Reflection in the TV and the branded box/plug are not recoverable | Look at `monet-table-sitting.webp` and `monet-sofa-licking-nose.webp` once; if the blur style is unwanted, crop instead |
| 6 | Source photos are 1440 px wide, so gallery long edge is 1440 for 4 files (no upscaling) and `annoyed` is upscaled 1.5x on a 2x screen (soft) | Sources are Instagram exports | Original phone files would sharpen both |
| 7 | OG image was composed **locally** (Mali Bold + real cutout), not in Canva | Canva cannot render the exact fonts and cutout placement through the connector | Rebuild in Canva from the mood board |
| 8 | Mood board (Canva) has a few labels typed in Thai where the brief asked for English/katakana, and thin whiskers are lost in every cutout | Generator output and `remove-background` limits | Edit labels in Canva; whiskers: accept |
| 9 | Added tokens not in `docs/design-direction.md`: `--color-paper-deep`, `--color-ink-muted`, `--color-caramel-deep`, `--color-scrim` | Needed for disabled states, text on caramel-adjacent areas, lightbox | Remove and use ink at opacity |
| 10 | Squash-on-stroke (design-direction "optional") is **not adopted** | Not in spec; keeps v1 to one motion (the pop) | Add later with a spec change |
| 11 | `play-wand` is rotated **135 deg clockwise** (head up and tilted), `sleeping` 90 deg counter-clockwise, `annoyed` is not rotated | Reads best on the stage; see Monet assets | Change `rot` values and re-export |
| 12 | Belly hit zone tuned asymmetric (more to the right of the head anchor) | She sits at an angle, her belly is right of her face | Use the spec's symmetric starting values |

Canva (links are private, do not print them in logs): folder, mood board and export container are listed under Assets.

## 1. Overview

Cute Japanese pop: real Monet cutouts (Canva `remove-background`) sitting on one flat pastel stage, with thin ink-line doodles, 2 px ink outlines and hard offset shadows (sticker look), pill buttons, a cream paper page and a yellow highlighter stripe behind key words. Monet is always her real photos; the cartoon Monet is only a favicon and a bubble avatar. Intent: [`docs/design-direction.md`](docs/design-direction.md). Behaviour: [`docs/spec.md`](docs/spec.md).

Token architecture follows `ui-ux-pro-max:design-system`: **primitive** (raw values) → **semantic** (purpose aliases) → **component** (per-component). Frontend is Tailwind v4: primitives and semantics are declared in one `@theme` block with the same names as below. Semantic tokens that point at primitives need `@theme inline` so the `var()` references resolve.

## 2. Tokens

### 2.1 Colour: primitive

| Token | Hex | Role | Contrast pair (checked) |
|---|---|---|---|
| `--color-paper` | `#FFF8EC` | page background, bubble, buttons | ink on paper 14.92 |
| `--color-paper-deep` | `#EFE3CC` | disabled fill, pressed fill | ink on it 12.40 |
| `--color-ink` | `#2B2118` | text, outlines, shadows, focus ring | see rows |
| `--color-ink-muted` | `#6B5A4B` | disabled text, secondary text | on paper 6.24, on paper-deep 5.18 |
| `--color-caramel` | `#E08A3C` | primary accent fill | ink on caramel 5.90 |
| `--color-caramel-deep` | `#8A4A12` | caramel-coloured **text** on paper only | on paper 6.48 (on sakura 4.07: do not use there) |
| `--color-sakura` | `#F7B6C8` | stage, hearts, meter fill | ink on sakura 9.36 |
| `--color-sky` | `#BFE3F2` | alt stage, secondary blocks | ink on sky 11.61 |
| `--color-lemon` | `#FFE066` | highlighter stripe, pompom, full-meter | ink on lemon 12.08 |
| `--color-matcha` | `#B9D98A` | small accents only | ink on matcha 10.02 |
| `--color-eye` | `#C9C84A` | rare highlight | ink on eye 8.88 |
| `--color-scrim` | `#2B2118` at 80% (`rgb(43 33 24 / 0.8)`) | lightbox backdrop | paper on scrim ~ 14.9 over dark |

Rules: body text is always `--color-ink` on paper or a pastel; never white on pastel. Caramel on paper is 2.53 (fails 4.5 and 3): caramel is a **fill with an ink outline**, never text or a lone icon; use `--color-caramel-deep` for caramel text. Sakura on paper is 1.59: never a lone glyph either; hearts carry an ink outline.

### 2.2 Colour: semantic

| Token | Alias of | Use |
|---|---|---|
| `--color-bg` | paper | page background |
| `--color-surface` | paper | bubble, card, button face |
| `--color-surface-pressed` | paper-deep | pressed/disabled face |
| `--color-text` | ink | all text |
| `--color-text-muted` | ink-muted | disabled text |
| `--color-border` | ink | all outlines |
| `--color-accent` | caramel | primary button fill |
| `--color-highlight` | lemon | highlighter stripe |
| `--color-stage` | sakura | default stage background |
| `--color-stage-alt` | sky | alternate stage / sections |
| `--color-heart` | sakura | meter fill, floating hearts |
| `--color-focus` | ink | focus ring (2 px, offset 2 px; ink vs paper 14.92, vs sakura 9.36, vs sky 11.61, vs caramel 5.90: all >= 3) |
| `--color-overlay` | scrim | lightbox |

### 2.3 Type

| Token | Value | Notes |
|---|---|---|
| `--font-display` | `"Mali", "Itim", ui-rounded, sans-serif` | rounded, has Thai + Latin. Weights 600, 700. Line height 1.3 (Thai tone marks) |
| `--font-body` | `"IBM Plex Sans Thai", ui-sans-serif, sans-serif` | weights 400, 500, 600. Line height 1.7 for paragraphs, 1.5 for UI |
| `--font-deco` | `"Zen Maru Gothic", sans-serif` | weight 700, katakana accents only (モネ, にゃん), `aria-hidden` |

All three from Google Fonts (OFL), `font-display: swap`. The stylesheet is loaded without blocking render (`rel=preload` then switched to `stylesheet` on load, with a `<noscript>` fallback) after `preconnect` to both Google hosts. The woff2 files themselves are not preloaded because their Google URLs are hashed and change; self-host only if mobile LCP goes above 2.5 s (measured ~2.0 s across 3 Lighthouse mobile runs in B12).

| Token (size) | Value | Role |
|---|---|---|
| `--text-hero` | `clamp(3.5rem, 14vw, 6.5rem)` | hero name (display, 700) |
| `--text-h1` | `clamp(2rem, 6vw, 2.75rem)` | section titles (display, 700) |
| `--text-h2` | `1.5rem` | card titles (display, 600) |
| `--text-bubble` | `1.125rem` | Monet's speech bubble (body, 500) |
| `--text-body` | `1rem` | paragraphs (body, 400) |
| `--text-button` | `1rem` | pill labels (body, 600) |
| `--text-small` | `0.875rem` | meter number, captions, footer (body, 400) |
| `--text-deco` | `1.25rem` | katakana accent (deco, 700) |

Naming rule: `--text-*` (size) and `--color-*` share the `text-` class prefix, so size and colour token names must stay disjoint (e.g. a colour named `body` or `small` would collide with `text-body`/`text-small`). Frontend resets Tailwind's default scales, so only tokens in this file generate classes.

Pair each with a `--text-*--line-height` (hero 1.1, h1 1.2, h2 1.3, bubble 1.5, body 1.7, button 1.25, small 1.5, deco 1.2). Minimum text size 14 px.

### 2.4 Spacing

Tailwind base `--spacing: 0.25rem` (4 px). Named extras:

| Token | Value | Use |
|---|---|---|
| `--spacing-tap` | `2.75rem` (44 px) | minimum target height/width of every control |
| `--spacing-gutter` | `1rem` (mobile), `1.5rem` (>= 768 px) | page side padding |
| `--spacing-stack` | `0.75rem` | gap between bubble / stage / action bar |
| `--spacing-chip-x` | `1.25rem` | pill horizontal padding |
| `--spacing-section` | `5rem` (mobile), `7rem` (>= 768 px) | vertical gap between page sections |
| `--spacing-card` | `1.25rem` | padding inside bubble, cards |

Scale in use: 4, 8, 12, 16, 20, 24, 32, 48, 64, 80, 112 px.

### 2.5 Radius, border, shadow

| Token | Value | Use |
|---|---|---|
| `--radius-pill` | `9999px` | buttons, chips, language toggle, meter |
| `--radius-bubble` | `1.5rem` | speech bubble |
| `--radius-card` | `1.5rem` | about card, hero block |
| `--radius-stage` | `2rem` | stage |
| `--radius-photo` | `1.25rem` | gallery card, lightbox image, pompom photo card |
| `--shadow-sticker` | `3px 3px 0 0 var(--color-ink)` | buttons, bubble, gallery card (rest) |
| `--shadow-sticker-lg` | `5px 5px 0 0 var(--color-ink)` | hover, stage, hero cutout block |
| `--shadow-sticker-pressed` | `1px 1px 0 0 var(--color-ink)` | active |

Border (plain custom properties, outside the Tailwind namespaces; in classes use `border-2 border-ink`): `--border-width-ink: 2px` for every outline; `--border-width-ink-thin: 1.5px` for doodle-weight dividers.

### 2.6 Motion

| Token | Value | Use |
|---|---|---|
| `--ease-pop` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | overshoot: mood pop, button hover |
| `--ease-soft` | `cubic-bezier(0.22, 1, 0.36, 1)` | fades, lightbox |
| `--duration-fast` | `150ms` | hover/press |
| `--duration-pop` | `200ms` | mood swap pop |
| `--duration-slow` | `250ms` | lightbox, bubble line |
| `--animate-pop` | `pop 200ms var(--ease-pop) both` | mood swap; `@keyframes pop { from { transform: scale(0.94) } to { transform: scale(1) } }`, **transform-origin `50% 32%`** (the head anchor) |
| `--animate-bubble-in` | `bubble-in 250ms var(--ease-soft) both` | new bubble line; `from { opacity:0; transform: translateY(4px) } to { opacity:1; transform:none }` |
| `--animate-heart-float` | `heart-float 900ms var(--ease-soft) forwards` | floating heart; `from { opacity:1; transform: translateY(0) scale(.8) } to { opacity:0; transform: translateY(-48px) scale(1.1) }` |
| `--animate-sparkle-burst` | `sparkle-burst 1100ms var(--ease-soft) forwards` | peak moment only: six `sparkle.svg` 48 px fly out from the head (`translate(var(--dx), var(--dy))` in stage `cqw`, scale .4 to 1.1, fade out); not rendered under reduced motion (the lemon meter and the peak line remain) |
| `--animate-pompom-arc` | `pompom-arc 900ms linear forwards` | pompom thrown off the stage (B7): keyframes `0% translate(0,0)`, `45% translate(35cqw,-60cqw) rotate(180deg)`, `100% translate(100cqw,-40cqw) rotate(360deg)` (cqw of the stage, which is an inline-size container, so the pompom always leaves the stage; ease-out then ease-in); not rendered under reduced motion |

`--duration-*` are plain custom properties (no Tailwind namespace). **Reduced motion** (`prefers-reduced-motion: reduce`): `--animate-*` become `none`, the mood swap is an instant replace, hearts and the pompom arc are not rendered, hover/press changes are colour/shadow only with no transform, transitions are `0ms`. Nothing loops or floats continuously.

## 3. Components

Common: every control is at least `--spacing-tap` tall and wide; 2 px ink outline; focus-visible ring = `outline: 2px solid var(--color-focus); outline-offset: 2px`; touch targets never rely on colour alone.

### 3.1 Pill button (treat, pompom, wand, zone chips, sound toggle, hero CTA)

Variants: **primary** (face `--color-accent`; hero CTA, treat), **secondary** (face `--color-surface`; zone chips, pompom, wand), **icon** (sound toggle, 44 x 44 circle, secondary face).
Shared: radius `--radius-pill`, border `--border-width-ink` `--color-border`, text `--color-text` at `--text-button`/600, padding `--spacing-chip-x`, min-height `--spacing-tap`, resting `--shadow-sticker`.

| State | Face | Shadow | Transform | Other |
|---|---|---|---|---|
| default | accent or surface | `--shadow-sticker` | none | |
| hover | same | `--shadow-sticker-lg` | `translate(-1px,-1px)`, `--duration-fast` `--ease-pop` | cursor pointer |
| focus-visible | same | same as default | none | ring (see common) |
| active | `--color-surface-pressed` | `--shadow-sticker-pressed` | `translate(2px,2px)` | |
| disabled | `--color-surface-pressed` | none | none | text `--color-text-muted`, border `--color-text-muted`, `cursor: not-allowed`, label still readable ("ขนมหมด อีก {m} นาที") |

Sound toggle: inline 24 px SVG speaker in `currentColor` (speaker + waves when sound is on, speaker + cross when muted, so state is not colour alone); the accessible name is the next action (`btn.sound.on` while muted, `btn.sound.off` while on), no `aria-pressed`. Sound file `public/assets/sound/purr.mp3` is owner-supplied (2.2 s MP3, ~24 KB, metadata stripped).

Treat button shows a small `treat-tube.svg` (24 px) before the label. Reduced motion: no transform in hover/active. The treat button is also the drag source: while dragging, a 64 px `treat-tube.svg` (tilted 12 deg) follows the pointer, and while it is over the stage the stage gets a dashed `--color-accent` border plus a 4 px `--color-accent` outline (not colour alone: the dashed edge). Disabled uses `aria-disabled` (stays focusable so the bubble can say she is full); cursor is `grab` when enabled.

### 3.2 Speech bubble

Face `--color-surface`, border ink 2 px, radius `--radius-bubble`, shadow `--shadow-sticker`, padding `--spacing-card`, text `--text-bubble` ink. A 16 px tail points at Monet (triangle in the same border). Cartoon avatar `monet-head.svg` at 40 px sits left of the text. One Line at a time; a new line plays `--animate-bubble-in`. Visible bubble is not `aria-hidden`; a visually hidden `aria-live="polite"` twin carries announcements (spec §6).
States: static (no hover/active). Empty: hint line (`stage.hint`).

### 3.3 Affection meter

Pill track: face `--color-surface`, border ink 2 px, radius `--radius-pill`, height 28 px, shadow `--shadow-sticker`. Fill: `--color-heart` (sakura), same radius, width = value %, edge outlined ink 2 px. A 24 px `heart.svg` sits at the left end; the label "ความรัก {v}/100" is `--text-small` ink, above or beside (never inside the fill). `role="meter"` with `aria-valuenow/min/max`.
States: default; **full (100, peak seen)**: fill `--color-lemon` and one `sparkle.svg` at the right end that pops in (`--animate-pop`); value changes animate width over `--duration-slow` `--ease-soft` (instant under reduced motion). No hover or focus (not interactive).

### 3.4 Stage

4:5 box (`aspect-ratio: 4 / 5`, `max-height: 70vh`, centred), face `--color-stage` (sakura; `--color-stage-alt` sky is allowed for a section variant), border ink 2 px, radius `--radius-stage`, shadow `--shadow-sticker-lg`, `overflow: hidden`, `touch-action: none`, `position: relative`.
Layers (bottom to top): background; optional floor shadow (an ellipse, ink at 12% opacity, 55% of stage width, centred at the mood's **contact y** from section 4; omit for moods at 100%); mood image (`<img>` at `position:absolute; inset:0; width:100%; height:100%`, the file is already stage-sized 1200x1500 with the head on the anchor; `play-pompom` is placed with the card numbers in section 4); particles (hearts); toy prop layer (pompom, wand); invisible hit-zone overlay.
Head anchor: **50% from the left, 32% from the top** of the stage. H (idle/happy head width) = **27% of stage width**.
States: default; hover on a zone (idle/happy only): paw cursor (`cursor-paw`, `public/assets/props/paw-cursor.svg`, a 32 px copy of `paw.svg` with hotspot 16,16; also over the whole stage in `sleeping`); stroke hearts: `heart.svg` 24 px with `--animate-heart-float`, spawned at the pointer (chips: zone centre), max 8, not rendered under reduced motion; "not now" cursor in other moods; focus: the stage itself is not focusable (the zone chips are the keyboard path); pop (`--animate-pop` on the mood `<img>`); reduced motion: instant swap.
Hit zones (final, relative to the anchor; H = 0.27 of stage width; also given as % of the stage box for 4:5):

| Zone | x (rel. anchor, H units) | y (rel. anchor, H units) | x % of stage width | y % of stage height |
|---|---|---|---|---|
| `head` | -0.6 .. +0.6 | -0.75 .. +0.05 | 33.8 .. 66.2 | 15.8 .. 33.1 |
| `chin` | -0.35 .. +0.35 | +0.25 .. +0.75 | 40.6 .. 59.4 | 37.4 .. 48.2 |
| `belly` (tuned) | -0.6 .. **+1.0** | +0.9 .. +2.0 | 33.8 .. 77.0 | 51.4 .. 75.2 |

In `happy` the body ends higher (her paws are at 71% of stage height), so the lower part of the belly zone is empty there; she still counts as belly under the spec. In `idle` the chin sits at about +0.36 H and the ear tips at about -0.81 H (just above the head zone, fine: the zone covers crown and forehead).

### 3.5 Gallery card

A `<button>` wrapping the photo: radius `--radius-photo`, border ink 2 px, shadow `--shadow-sticker`, face `--color-surface`, 8 px inner padding (a paper mat) so it reads as a sticker/print. Grid: 2 columns on mobile, 3 on >= 768 px, gap `--spacing-stack`; photos keep their own aspect (masonry or equal-height crop is Frontend's call; do not crop faces).

| State | Look |
|---|---|
| default | `--shadow-sticker` |
| hover | `--shadow-sticker-lg`, `rotate(-1deg) translate(-1px,-1px)` over `--duration-fast` `--ease-pop` (none under reduced motion) |
| focus-visible | ring (see common) |
| active | `--shadow-sticker-pressed`, `translate(2px,2px)` |
| disabled | not used |

### 3.6 Language toggle

A small pill (secondary pill button, min 44 px, `--text-small`/600), top-right of the hero, not sticky. Visible label and accessible name per spec §5 (`btn.lang`, `btn.lang.aria`), with `lang` on the button set to the target language. Uses the pill states from 3.1 (no `aria-pressed`, never disabled). Katakana is not used here.

### 3.7 Lightbox

Backdrop `--color-overlay`; image centred, max 90vw x 85vh, radius `--radius-photo`, border `--color-surface` 2 px, shadow `--shadow-sticker-lg`; controls are icon pill buttons (close top-right, prev/next at the sides, 44 x 44, secondary face) and a counter chip ("3 / 11", `--text-small`). Open: image fades and scales `0.96 -> 1` over `--duration-slow` `--ease-soft`; instant under reduced motion. Esc closes, arrows navigate, focus trapped then returned. Control states follow 3.1 (disabled arrows at the ends, with `aria-disabled`).

### 3.8 Doodles

Flat fills, 3.5 px ink stroke, round joins. Decorative: `aria-hidden`, `alt=""`.

| Doodle | File | Use | Sizes |
|---|---|---|---|
| heart | `public/assets/props/heart.svg` | floating stroke hearts, meter icon | 24, 40 |
| sparkle | `public/assets/props/sparkle.svg` | full-meter, stage corners, hero | 24 to 64 |
| paw | `public/assets/props/paw.svg` | footer, empty states, list bullet | 24, 40 |
| paw cursor | `public/assets/props/paw-cursor.svg` | CSS cursor over the head/chin zones (hotspot 16,16) | 32 |
| motion lines | `public/assets/props/motion-lines.svg` | beside the pompom/wand while it moves | 40 to 64 |
| katakana | text (`--font-deco`) | モネ next to the hero name | `--text-deco` |
| highlighter stripe | CSS: `--color-highlight` block, 0.35em tall, behind the key word | titles | n/a |

Not used: continuous floating or breathing doodles (spec §8).

### 3.9 Hero block

Cream paper, name in `--text-hero` display, a highlighter stripe behind "Monet", `モネ` in `--font-deco` colour `--color-caramel-deep`. The hero image is `public/moods/idle.webp` on a sakura panel with `--radius-stage`, ink outline and `--shadow-sticker-lg` (same cutout as the stage, so it needs no extra file). Language toggle top-right; CTA is a primary pill.

Built (B10, updated B12): one centred column `max-w-lg`; order toggle, `h1` (name + `モネ` `aria-hidden`), intro in `--text-bubble`, CTA, then the panel (`idle-800.webp` 800w / `idle.webp` 1200w via `srcSet` + `IDLE_SIZES`, `fetchpriority="high"`, not lazy, `alt=""` because it is decorative and the stage image carries the alt; also preloaded in `index.html` with `imagesrcset`/`imagesizes`) with one `sparkle.svg` 48 px at its top-right. The stripe is the `highlight-stripe` utility (`--color-highlight`, 0.35em tall, at the baseline). About is a card (`--radius-card`, ink border, `--shadow-sticker`, `--spacing-card`) with the title as an `h2` in `--text-h1`; footer is `paw.svg` 24 px (`aria-hidden`) + one `--text-small` line in `--color-text-muted`; sections are separated by `--spacing-section`.

## 4. Monet assets

Every cutout was made with Canva `remove-background`, checked at 100 % zoom on pink (clean fur edges, no halos; thin whiskers are lost, accepted). Each cutout mood file is a **transparent 1200 x 1500 WebP (4:5, the stage at 2x)** with Monet already scaled, rotated and positioned, so Frontend only overlays it (`inset-0`) and her head sits on the anchor **(600, 480) px = (50 %, 32 %)**. Nothing else to compute.

| Mood id | File | Type | Source photo | Rotation | Head W (stage W) | Contact y (% stage H) | Edge handling |
|---|---|---|---|---|---|---|---|
| `idle` | `public/moods/idle.webp` | cutout | `igexport-DeEZ9MjFM6Q` | 0 | **0.270 (= H)** | 99.9 | tail cut by the photo runs off the right edge; paws touch the stage bottom |
| `happy` | `public/moods/happy.webp` | cutout | `igexport-DbvECdQlDtx` | 0 | **0.270** (same scale as idle) | 71.4 | floats; floor shadow recommended; tail is whole |
| `annoyed` | `public/moods/annoyed.webp` | cutout, close-up | `igexport-DEwV8xRT7oL` (cutout cropped to x 0..1000 of 1385) | 0 | ~0.375 (profile head) | 99.9 | outstretched forepaw is cropped by the stage left edge (reads as grabbing); body and hind foot run off the right and bottom |
| `eating` | `public/moods/eating.webp` | cutout | `igexport-C6A2o3KS-vM` | 0 | ~0.41 | 99.9 | brand box, plug and room are gone with the background; the photo's cut-off legs run off the stage bottom |
| `curious` | `public/moods/curious.webp` | cutout | `igexport-CvpeP1zS8Y7` | 0 | ~0.357 | 73.9 | the photo's cut right edge is pushed past the stage right edge; edge is clean despite low light, so no card needed |
| `play-pompom` | `public/moods/play-pompom.webp` | **photo card** 848 x 1060 | `igexport-DV0m4X1FJK8` crop x 592..1440, y 385..1445 | 0 | ~0.61 | n/a | see placement below; no private details in frame (wooden floor only) |
| `play-wand` | `public/moods/play-wand.webp` | cutout | `igexport-C7_W_-phE8F` | **+135 deg** (clockwise) | ~0.23 | 68.7 | real wand string removed by the cutout (draw `wand.svg` on top); whole cat fits inside the stage |
| `yawn` | `public/moods/yawn.webp` | cutout, full body | `igexport-DEwV8xRT7oL` | 0 | ~0.225 | 73.1 | stretched paw inside the stage on the left; hind end clipped by the right edge |
| `sleeping` | `public/moods/sleeping.webp` | cutout | `igexport-C9JWqqCpV_R` | **-90 deg** (counter-clockwise) | n/a (tucked head) | 78.9 | the tucked head is centred on the anchor; whole cat inside the stage |

Scale used for each cutout, in **stage widths per source pixel** of the 1440-wide (or smaller) upload: idle 0.00054, happy 0.00054, annoyed 0.00125, eating 0.00069, curious 0.00065, yawn 0.00075, play-wand 0.00058, sleeping 0.0007, play-pompom 0.001014.

**`play-pompom` card placement** (CSS on the stage, `position:absolute`): `left: 7.0%; top: 1.9%; width: 86.0%; height: auto` (about 86 % of stage height). Radius `--radius-photo`; add the 2 px ink border and `--shadow-sticker` like a gallery card. Her head (eyes midpoint) is on the anchor (50 %, 32 %). Pop origin `50% 32%` still works.

Alt text: spec §6. Idle/happy share one scale, so the hit zones in 3.4 apply to both. The wand and pompom props are drawn on top by Frontend: `public/assets/props/wand.svg`, `pompom.svg`.

## 5. Cartoon Monet

| File | Use |
|---|---|
| `public/assets/cartoon/monet-avatar.svg` | bust with both paws (bubble avatar, empty states); 256 x 256 |
| `public/assets/cartoon/monet-head.svg` | head only (bubble avatar at 40 px, favicon source); viewBox `22 16 212 212` |
| `public/favicon.svg` | same as `monet-head.svg` |
| `public/favicon.ico` | 16/32/48 px, from the head |
| `public/apple-touch-icon.png` | 180 x 180, head on a sakura square |

Source: traced by eye from the idle, curious and eating photos; flat colours, no gradients, no AI generation.

Identifying marks checklist:

| Mark | In the SVG |
|---|---|
| Dark face, left side darker than right | yes: viewer-left half in ink `#2B2118`, right half `#4A382B` |
| Orange spots above the eyes | yes: two caramel ovals |
| Yellow-green eyes | yes: `#C9C84A`, slit pupils |
| Black nose | yes |
| Front left paw black, front right paw orange | yes (bust file; viewer's left black, right orange) |
| Black/caramel tortoiseshell coat, no stripes, no white patches | yes: dark coat, caramel chest and cheek; no stripes, no white (except the eye catch-light) |

Owner approval: **not obtained, gate waived by the lead** (see Needs owner review 2 and 3). Fallback not needed.

## 6. Assets

Canva (private; do not paste into logs): folder "Monet" `https://www.canva.com/folder/FAHc9cwuHHc`; mood board (V1) `https://www.canva.com/d/0cMf1jnSBg4z0BE` (edit `https://www.canva.com/d/LLFUoeU8yTni0g8`); cutout export container (all cutouts, pages 1-9) `https://www.canva.com/d/KqIjkpKxuYgUQfZ`. Every file below was produced from metadata-stripped photos (`ffmpeg -map_metadata -1`), re-encoded without EXIF/GPS/ICC (verified).

| Path | Size | KB | Source | Canva |
|---|---|---|---|---|
| `public/moods/idle.webp` | 1200x1500 | 131 | DeEZ9MjFM6Q | container, page 1 |
| `public/moods/idle-800.webp` | 800x1000 | 76 | DeEZ9MjFM6Q | 800 px LCP variant of `idle.webp` |
| `public/moods/happy.webp` | 1200x1500 | 71 | DbvECdQlDtx | container, page 2 |
| `public/moods/annoyed.webp` | 1200x1500 | 122 | DEwV8xRT7oL | container, page 3 |
| `public/moods/eating.webp` | 1200x1500 | 101 | C6A2o3KS-vM | container, page 4 |
| `public/moods/curious.webp` | 1200x1500 | 88 | CvpeP1zS8Y7 | container, page 5 |
| `public/moods/play-pompom.webp` | 848x1060 | 155 | DV0m4X1FJK8 | none (local crop) |
| `public/moods/play-wand.webp` | 1200x1500 | 65 | C7_W_-phE8F | container, page 7 |
| `public/moods/yawn.webp` | 1200x1500 | 95 | DEwV8xRT7oL | container, page 3 |
| `public/moods/sleeping.webp` | 1200x1500 | 108 | C9JWqqCpV_R | container, page 8 |
| `public/photos/monet-shelf-sitting.webp` | 1200x1600 | 225 | DeEZ9MjFM6Q | none |
| `public/photos/monet-shelf-grooming.webp` | 1258x1600 | 111 | DbvECdQlDtx | none |
| `public/photos/monet-sofa-yawn.webp` | 1440x1080 | 353 | DEwV8xRT7oL | none |
| `public/photos/monet-sofa-licking-nose.webp` | 1281x1600 | 96 | C6A2o3KS-vM (room replaced by soft fill) | container, page 4 mask |
| `public/photos/monet-cushion-curious.webp` | 1280x1600 | 112 | CvpeP1zS8Y7 | none |
| `public/photos/monet-floor-pompom.webp` | 1227x1600 | 246 | DV0m4X1FJK8 | none |
| `public/photos/monet-bed-wand-play.webp` | 1440x1440 | 222 | C7_W_-phE8F | none |
| `public/photos/monet-bed-sleeping.webp` | 1440x1440 | 262 | C9JWqqCpV_R | none |
| `public/photos/monet-table-sitting.webp` | 1258x1600 | 114 | Df1iIEtFBCP (TV reflection removed) | container, page 9 mask |
| `public/photos/monet-floor-bandana.webp` | 1201x1600 | 98 | DR9XadiCdWy-4 | none |
| `public/photos/monet-floor-carrier.webp` | 1600x1600 | 179 | C8KRrKkh5Q5 | none |
| `public/assets/props/treat-tube.svg` | 160x260 | 1 | drawn (no brand marks) | none |
| `public/assets/props/pompom.svg` | 120x120 | 1 | drawn | none |
| `public/assets/props/wand.svg` | 300x270 | 1 | drawn | none |
| `public/assets/props/heart.svg`, `sparkle.svg`, `paw.svg`, `motion-lines.svg` | 64x64 | < 1 each | drawn | none |
| `public/assets/cartoon/monet-avatar.svg`, `monet-head.svg` | 256 | 2 each | traced from photos | none |
| `public/favicon.svg` / `favicon.ico` / `apple-touch-icon.png` | | 2 / 15 / 8 | cartoon head | none |
| `public/og-image.jpg` | 1200x630 | 72 | idle cutout + Mali Bold, composed locally | none |

Gallery alt text: spec §6 maps by the original `igexport-*` name; the new names map as: shelf-sitting = DeEZ9MjFM6Q, shelf-grooming = DbvECdQlDtx, sofa-yawn = DEwV8xRT7oL, sofa-licking-nose = C6A2o3KS-vM, cushion-curious = CvpeP1zS8Y7, floor-pompom = DV0m4X1FJK8, bed-wand-play = C7_W_-phE8F, bed-sleeping = C9JWqqCpV_R, table-sitting = Df1iIEtFBCP, floor-bandana = DR9XadiCdWy-4, floor-carrier = C8KRrKkh5Q5.

Thumbnails: each gallery photo also has `monet-<id>-480.webp` and `monet-<id>-800.webp` (generated by `scripts/make-photo-thumbs.sh`, which needs an ffmpeg build with libwebp, metadata stripped, about 350 KB and 850 KB for all 11). Gallery cards use them through `srcset`/`sizes`; the lightbox and the full-size files stay as listed above.

Size note: `monet-sofa-yawn.webp` (353 KB) is 3 KB over the 350 KB goal; its sofa texture does not compress further without banding.

## 7. Changelog

| Date | Change |
|---|---|
| 2026-12-06 | V1: Canva folder `Monet` created; mood board (palette, type, stage, UI sketches, cutouts) made; export container design added |
| 2026-12-06 | V2: this file created: tokens (primitive/semantic/component) and component specs |
| 2026-12-06 | V3: 9 mood images exported (8 cutouts baked on the stage canvas with head anchor 50 %/32 %, `play-pompom` as photo card); hit zones tuned (belly asymmetric) |
| 2026-12-06 | V4: treat tube, pompom, wand and 4 doodles as SVG (hand-drawn, not AI) |
| 2026-12-06 | V5: 11 gallery WebPs; TV photo and sofa-lick photo edited (room replaced by a background-only soft fill), none held back |
| 2026-12-06 | V6: cartoon Monet SVGs, favicon set and a 1200x630 OG image; gate waived, no owner sign-off yet |
| 2026-12-06 | Decision: squash-on-stroke not adopted for v1 |
| 2026-12-07 | B3 (Frontend): stage size is `width: min(100%, 70dvh * 4 / 5)` + `aspect-ratio: 4 / 5` (a plain `max-height` would not shrink the width); no token or visual change |
| 2026-12-07 | B7 (Frontend): added `--animate-pompom-arc` (pompom throw arc, 48 px `pompom.svg` + `motion-lines.svg` from the stage bottom-left); `wand.svg` drawn on the stage in `play-wand` (bottom-right, 40% stage width, no rotation); pompom and wand buttons use the secondary pill |
| 2026-12-07 | B8 (Frontend): peak moment sparkle burst (`--animate-sparkle-burst`), meter sparkle pops in; no reduced-motion burst |
| 2026-12-07 | B13 (Frontend): language toggle built as 3.6 (secondary pill, `min-h-tap`, `--text-small`/600, `px-chip-x`); placed top-right of the page above the play scene until the hero (B10) exists, then it moves into the hero; no new token |
| 2026-12-07 | B10 (Frontend): hero, About card and footer built as 3.9; added the `highlight-stripe` CSS utility (no new token); the language toggle moved into the hero |
| 2026-12-07 | B11 (Frontend): gallery card 3.5 and lightbox 3.7 built. Cards use ragged-bottom grid (own aspect, no crop). Lightbox is a native `<dialog>` filling the viewport with `--color-overlay`; close sits on the image's top-right corner, prev/next on its side edges (overlapping by 12 px), counter chip at the bottom centre (all on the image so total height stays 85dvh). Focus ring inside the lightbox is `--color-surface` (paper), not ink, because ink is invisible on the scrim. Added `--animate-lightbox-in` (0.96 -> 1 fade, none under reduced motion) and the `lightbox-img` utility (90vw x 85dvh). Button names use `lightbox.close/prev/next` from spec §5 |
| 2026-12-07 | B12 (Frontend): no token changes. Contrast measured for every text/background pair in use (ink on paper 14.9, paper-deep 12.4, caramel 5.9; ink-muted on paper 6.2, paper-deep 5.2; caramel-deep on paper 6.5): all pass AA. Added 480/800 px gallery thumbnails (6), `idle-800.webp` LCP variant + intent-gated mood/gallery loading with no-blank stage swap, non-blocking font stylesheet (2.3), `section#play` accessible name and focus ring |
