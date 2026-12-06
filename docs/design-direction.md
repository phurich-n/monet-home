# Design direction: cute Japanese pop

Reference: the owner likes the feel of Instagram @m.ndgn_y (Japanese web/AI designer). Viewed 2026-12-06 without login, only the grid was visible.
**Inspiration only.** Take the mood, never copy that creator's illustrations, characters, layouts, or text.

## What we took from the reference
| Seen in the reference | Applied to Monet |
|---|---|
| A realistic object cut out and placed big on a flat pastel background (toast on pink) | **Monet cutout (Canva Pro `remove-background`) on a flat pastel stage.** Real photo, pop setting |
| Hand-drawn ink-line doodles with flat fills (onigiri-shop illustration) | Thin dark line doodles around Monet: hearts, sparkles, motion lines, pompom, treat tube, paw prints. Drawn as SVG by us |
| Cream/off-white paper backgrounds, generous whitespace | Cream base `#FFF8EC`, sections separated by colored blocks, not borders |
| Rounded pill chips and buttons, bold labels | Pill buttons for ลูบหัว / เกาคาง / ลูบพุง / ให้ขนม / เล่น, thick 2px ink outline + hard offset shadow (sticker look) |
| Big playful headings, highlighter stripes behind key words | Rounded Thai display font + yellow marker stripe behind key words, small katakana accents (モネ, にゃん) as decoration only |

## Palette (from Monet + pop accents)
| Token | Hex | Use |
|---|---|---|
| `--paper` | `#FFF8EC` | page background |
| `--ink` | `#2B2118` | outlines, text (Monet's dark coat) |
| `--caramel` | `#E08A3C` | primary accent (Monet's orange patches) |
| `--sakura` | `#F7B6C8` | stage background, hearts |
| `--sky` | `#BFE3F2` | alt stage background (her blue bed) |
| `--lemon` | `#FFE066` | highlighter stripe, pompom |
| `--matcha` | `#B9D98A` | small accents only |
| `--eye` | `#C9C84A` | rare highlight (her yellow-green eyes) |
Check contrast: body text is always `--ink` on `--paper` or on pastels; never white on pastel.

## Type
- Display: **Mali** (rounded and cute, has Thai + Latin). Fallback: Itim.
- Body: **IBM Plex Sans Thai** (readable, pairs well).
- Decorative katakana: **Zen Maru Gothic**, in short words only, `aria-hidden`.
All from Google Fonts.

## Motion (respect `prefers-reduced-motion`)
- Bouncy and short: 150–250 ms, slight overshoot.
- Mood swap = "pop": the new mood image scales 94% → 100% in 200 ms around the head anchor (spec §2).
- Hearts/sparkles pop out of the hit point, then fade.
- Optional, visual-designer's call for v1: a soft squash of the cutout on each stroke. Not in the spec yet; if adopted, add it to `DESIGN.md` and ask the lead to update the spec.
- No continuous floating, breathing or parallax (spec §8). Reduced motion means instant swaps and no particles.

## Play scene (accepted, ADR-0005)
Monet cutouts on one pastel stage, each aligned to the head anchor (midpoint between her eyes); a rounded photo card on the same stage is the per-mood fallback. Exact rules: `docs/spec.md` §2–§4.
