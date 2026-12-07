# Monet Home — v1 spec

Owner: Game/UX Designer · Source of truth: `references/my-cat/README.md` · Date: 2026-12-06

## 1. Concept

A one-page site where visitors meet Monet (โมเน่), a real tortoiseshell ex-stray who is ซน (mischievous), ขี้อ้อน (clingy), and loves sleeping belly-up. You pet her, feed her a lickable treat, and toss her toys. She reacts with **real photos**, not a cartoon puppet. The one rule worth learning comes from her real behavior: head and chin are safe, but if you rub the belly too long she grabs your hand. **Visitor:** friends, family, and IG followers on a phone, staying 1–3 minutes. **What they feel:** "she's exactly like that." They should smile at the belly trap and leave with Monet asleep and trusting them (the peak-end moment).

## 2. Page structure (scroll order)

1. **Hero**: `igexport-DeEZ9MjFM6Q.jpg` (full photo or Canva cutout), name, one-line intro, CTA button that scrolls to the play scene. The **language toggle** sits in the hero's top-right corner (one per page, not sticky, scrolls away with the hero). It is a page setting, not a play control, so it is not in the action bar.
2. **Play scene**: the stage (fixed 4:5, one shared pastel background) with the affection meter above it, Monet's speech bubble beside or under it, and an action bar under it (zone chips · treat · pompom · wand · sound toggle).
3. **Gallery**: all 11 `.jpg`s in a grid. Tap to open a lightbox with arrow-key and swipe navigation.
4. **About Monet**: stray origin, 3 traits, favorite treat, favorite petting spot (from the README).
5. **Footer**: one line, no links needed.

**Stage (ADR-0005):** one pastel background that never changes. Each mood image is a **cutout** of Monet placed so her head sits on the **head anchor** (top-centre third of the stage), so a mood change reads as Monet changing pose, not the room changing. A mood whose cutout fails falls back to a **photo card** on the same stage (§4).

**Mood swap:** a pop, not a crossfade. The old mood image is replaced at once, and the new one scales 94% → 100% in 200 ms with a slight overshoot, scaled around the head anchor so her head stays put. Why not the 250 ms crossfade: two transparent cutouts crossfading show both poses half-visible at once (ghosting), and the pop fits the sticker style (ADR-0004). Under `prefers-reduced-motion` it is an instant swap (§6).

## 3. Interactions

The stage always has `touch-action: none`, because browsers decide on scrolling at touchstart. Stage height is capped at ≤ 70vh so the page can still be scrolled outside it. All targets are ≥ 44×44 px.

### 3.1 Pet (pet)
- **Hit zones**: three invisible zones defined relative to the **head anchor** (the midpoint between her eyes), in units of **H** = her head width (ear base to ear base) in the `idle` and `happy` mood images, which share one scale. They are not drawn per photo. Starting values (x = horizontal offset from the anchor, y = downward offset; the visual-designer tunes them and records the anchor, H and the final zones in `DESIGN.md`):
  - `head` (crown, forehead, ears): x ±0.6H, y −0.75H to +0.05H.
  - `chin` (under the mouth): x ±0.35H, y +0.25H to +0.75H.
  - `belly` (chest and belly): x ±0.6H, y +0.9H to +2.0H.
  - Gaps between zones count for nothing. On small stages a zone can be smaller than 44 px; the zone chips are the always-visible ≥ 44 px path.
  - Zones are only used in `idle` and `happy`. In `sleeping`, a stroke anywhere on the stage wakes her, because her pose doesn't match the zones.
  - A drag that carries the treat or the wand is never a stroke (it follows §3.2 / §3.3 instead).
  - A paw cursor shows on hover over a zone.
- **Zone chips**: three chips (ลูบหัว / เกาคาง / ลูบพุง) are **always visible** in the action bar on every device. They are the non-gesture path.
- **Input**:
  - Mouse/touch: press and drag on the stage. One **stroke** = 40 px of pointer travel inside one zone.
  - Chip: tap/click = 1 stroke.
  - Keyboard: Enter or Space on a chip = 1 stroke. Key auto-repeat is ignored.
- **Active in moods**: `idle`, `happy`. In `sleeping`, the first stroke wakes her (see §4). In other moods strokes are ignored and the cursor shows "not now."
- **Rules**:
  - Head or chin stroke: affection +1. 3 strokes within 2 s → `happy`. Continued strokes hold `happy` and refresh its timer.
  - Belly stroke: affection +1 and belly counter +1. Each visit picks a hidden **belly tolerance** at random, 3–5 strokes. Under the tolerance she plays along (`happy`, "belly-up" copy). Over it → `annoyed` for 4 s, affection −5 (net; the over-tolerance stroke gives no +1), petting locked while annoyed. The belly counter resets after 6 s without a belly stroke.
- **Feedback**: a speech bubble line per stroke-burst (max 1 line / 1.5 s). Small hearts float from the stroke point (none under reduced motion). Purr sound plays if unmuted.

### 3.2 Feed (feed)
- **Prop**: lickable treat tube (AI-made prop, no brand). Button label shows the count left: "ขนม 3".
- **Input**:
  - Mouse/touch: drag the treat onto the stage, or just tap the button.
  - Keyboard: Enter or Space on the button.
- **Rules**: → `eating` for 3 s, then `happy` for 3 s, then `idle`. Affection +3. **3 treats per 10 minutes** (real-time, persisted). When none are left, the button is disabled with a "ready again in N min" label and the bubble says she's full.
- **Mood handling**:
  - Works from any mood except `eating` and `play-*` (ignored while those run).
  - Feeding while `annoyed` ends the annoyance.
  - Feeding while `sleeping` wakes her straight into `eating`.

### 3.3 Play (play)
- **Pompom** button (yellow pompom prop):
  - Tap/click/Enter → the pompom arcs off the stage → `curious` 1 s → `play-pompom` 3 s (she brings it back) → `idle`. Affection +2.
- **Wand** button (feather wand prop):
  - Mouse/touch: drag the wand across the stage; 3 direction changes = a "wiggle."
  - Tap/click or Enter/Space on the button = 1 wiggle.
  - Response → `play-wand` 3 s (belly-up swatting) → `idle`. Affection +2.
- **Shared**: 1.5 s cooldown per toy so spam doesn't flash mood images. Both toys work from `idle`, `happy`, and `curious`. From `sleeping` the first use wakes her.

## 4. Mood state machine

Mood ids are kebab-case and become asset names: `public/moods/<mood-id>.webp` (WebP with alpha for cutouts; a photo card is a plain WebP whose rounded corners come from CSS). Reference photos and their crop/blur notes come from the README.

**Placement rules** (ADR-0005; the visual-designer records each mood image's scale, rotation and offset in `DESIGN.md`):
- Her head sits on the head anchor in every mood image. The one exception is `sleeping`: her head is tucked, so it sits as close to the anchor as the curl allows (no zones are used there). `idle` and `happy` share the scale that defines H (§3.1); other moods may be scaled to suit the pose.
- A cutout may run off the stage edge, which clips it. An edge where the original photo cut her off must never show inside the stage.
- Top-down shots (`play-pompom`, `play-wand`, `sleeping`) may be rotated: with the background gone there is no horizon to give it away.
- **Fallback to a photo card** when a cutout's fur edge looks chewed or haloed at 100% zoom, or when a cut-off edge can't be pushed off the stage. The card is the full photo, privacy-edited, in a rounded card on the same pastel stage, with her head as close to the anchor as the photo allows. If `idle` or `happy` fall back, the card must still put her head on the anchor at width H so the hit zones line up.

| Mood id | Reference photo | Mood image | Shown when | Exit |
|---|---|---|---|---|
| `idle` | `igexport-DeEZ9MjFM6Q.jpg` | Cutout, sitting upright; sets H | default | any input |
| `happy` | `igexport-DbvECdQlDtx.jpg` (eyes closed, same shelf shot as idle) | Cutout at the same scale as `idle` | head/chin petting, belly under tolerance, after eating | 3 s without strokes → `idle` |
| `annoyed` | `igexport-DEwV8xRT7oL.jpg` | **Close-up cutout** of the face crop from the yawn photo: head and shoulders, scaled about 1.5× the `yawn` image so the open mouth reads as a hiss. The shoulders run off the stage bottom, so it never looks like a floating head or like the yawn again. It may include the outstretched forepaw if that reads as grabbing your hand | belly over tolerance | 4 s → `idle`, or a treat |
| `eating` | `igexport-C6A2o3KS-vM.jpg` | Cutout; removing the background also removes the brand box and plug. As a photo card, they must be cropped or blurred | treat given | 3 s → `happy` |
| `curious` | `igexport-CvpeP1zS8Y7.jpg` | Cutout. Highest edge risk (low light, dark background behind the ears), so it is the first candidate for a photo card | pompom thrown; woken from sleep; returning visitor greeting | 1–2 s → next state |
| `play-pompom` | `igexport-DV0m4X1FJK8.jpg` | Cutout, rotated so her head is up; the body the photo cut off runs off the stage bottom | pompom | 3 s → `idle` |
| `play-wand` | `igexport-C7_W_-phE8F.jpg` | Cutout, rotated so her head is up with belly and claws facing out; the real wand string is removed (the wand prop is drawn on top during play) | wand wiggle | 3 s → `idle` |
| `yawn` | `igexport-DEwV8xRT7oL.jpg` | Full-body cutout; the stretched body may run off the stage side | 45 s with no input | 2 s → `sleeping` |
| `sleeping` | `igexport-C9JWqqCpV_R.jpg` | Cutout, rotated so her tucked head is near the anchor | after `yawn`; or affection reaches 100 | any input → `curious` 1.5 s → `idle` |

Not used as moods in v1: grooming (folded into `happy`), and the clip `igexport-C8WiHgOJlol.mp4` (embedded IG captions, handheld, 720p). `igexport-Df1iIEtFBCP.jpg`, `igexport-DR9XadiCdWy-4.jpg` and `igexport-C8KRrKkh5Q5.jpg` appear in the gallery only.

**Transitions** take priority: `annoyed` > `eating` > `play-*` > `happy` > `curious` > `idle`. The one exception is a treat, which always ends `annoyed` (→ `eating`). Only one timer runs at a time. A new mood cancels the previous timer. The idle timer (45 s → `yawn`) pauses while the tab is hidden.

**Idle line trigger** (decided by the lead after the B2 review): the `idle (rotate)` line is shown each time she returns to `idle` from another mood, never on first load, and not when she returns from `curious` (that would overwrite the `woken` and `welcome.back` lines).

**Affection meter** (0–100, shown as a heart bar labeled "ความรัก"):
- Starts at 20 on the first visit. Saved values are restored on later visits.
- Gains: pet +1 · treat +3 · toy +2. Loss: belly over tolerance −5. Passive decay: −1 per 60 s with no input while the tab is visible. Floor 0.
- **Peak moment, one time only:** the first time she reaches 100 → `sleeping` with the "trust" line (§5), and the meter shows a full heart. After that, 100 is just a cap.

## 5. Copy

**Locales:** Thai (`th`, default on first visit) and English (`en`), switched by the language toggle (§2) and remembered (§7). Each locale has its own final copy; the English column is written for English-speaking visitors, not translated word for word. Both columns use the same keys and the same placeholders (`{n}`, `{m}`, `{v}`).

**Tone:**
- **Thai:** Monet speaks in the first person as **ชั้น**, playful and a bit bossy, short (≤ 12 Thai words), with ending particles like เมี้ยว / นะ.
- **English:** Monet says "I", playful and a bit bossy, short (≤ 10 words). A light "meow" where it fits, at most about one Line in four.
- **Both:** UI chrome (buttons, labels) is plain and neutral; English buttons are sentence case. One Line per bubble. Lines rotate at random within a group (separated by ·) so repeats feel less canned.

| Key | Thai | English |
|---|---|---|
| hero.title | โมเน่ | Monet |
| hero.sub | แมวสามสีอดีตแมวจร ตอนนี้เป็นเจ้าของบ้านแล้ว | A tortie ex-stray who now runs the house |
| hero.cta | มาเล่นกับโมเน่ | Play with Monet |
| stage.hint | ลูบหัว เกาคาง ให้ขนม หรือโยนของเล่นก็ได้นะ | Head and chin, please. Or a treat. Or a toy. |
| idle (rotate) | มองอะไรเมี้ยว · ว่างไหม มาเล่นกัน | What are you looking at? Meow. · Got a minute? Play with me. |
| happy (head/chin) | ตรงนั้นแหละ เกาต่อ · ครืดดด… | Right there. Don't stop. · Purrrr… |
| happy (belly, under tolerance) | พุงนุ่มใช่ไหมล่ะ · แป๊บเดียวนะ | Soft, isn't it? · Only a little, okay? |
| annoyed | พอแล้ว! จับมือไว้ก่อนเลย · บอกแล้วไงว่าแป๊บเดียว | Enough! This hand is mine now. · I said only a little! |
| annoyed.locked (petting while annoyed) | ยังงอนอยู่นะ | Still mad at you. Hmph. |
| eating | อร่อยยย ขออีก | Mmm. More. Now. |
| feed.empty | อิ่มแล้วเมี้ยว เดี๋ยวค่อยมาใหม่ | I'm full, meow. Come back later. |
| curious | อะไรน่ะ! | What's that?! |
| play-pompom | เอามาคืนแล้ว โยนอีก! | Got it back. Throw it again! |
| play-wand | จับได้แล้ว! | Gotcha! |
| yawn | ง่วงจัง… | So sleepy… |
| sleeping | Zzz… (ลูบเบา ๆ ปลุกได้) | Zzz… (a gentle pet wakes me) |
| woken | ใครปลุกชั้น | Who woke me up? Rude. |
| peak (one-time, at 100) | ชั้นไว้ใจเธอแล้ว ขอนอนตรงนี้นะ | I trust you now. I'm napping right here. |
| welcome.back | กลับมาแล้วเหรอ คิดถึงนะ | You came back! I missed you. |
| btn.treat | ขนม {n} | Treat ({n} left) |
| btn.treat.disabled | ขนมหมด อีก {m} นาที | No treats. Back in {m} min |
| btn.pompom | โยนปอมปอม | Toss pompom |
| btn.wand | แกว่งไม้ล่อ | Wiggle wand |
| btn.sound.on / off | เปิดเสียง / ปิดเสียง | Turn sound on / Turn sound off |
| btn.lang (visible label, shown in the *other* language) | English | ไทย |
| btn.lang.aria (accessible name, in the *other* language) | Switch to English | เปลี่ยนเป็นภาษาไทย |
| zone.head / chin / belly | ลูบหัว / เกาคาง / ลูบพุง | Pet head / Scratch chin / Rub belly |
| meter.label | ความรัก {v}/100 | Affection {v}/100 |
| play.title | เล่นกับโมเน่ | Play with Monet |
| meta.title | โมเน่ | แมวสามสีอดีตแมวจร | Monet | A tortie ex-stray |
| meta.description | แมวสามสีอดีตแมวจร ตอนนี้เป็นเจ้าของบ้านแล้ว มาเล่นกับโมเน่ | A tortie ex-stray who now runs the house. Play with Monet |
| gallery.title | อัลบั้มโมเน่ | Monet's photos |
| lightbox.close | ปิด | Close |
| lightbox.prev | รูปก่อนหน้า | Previous photo |
| lightbox.next | รูปถัดไป | Next photo |
| about.title | รู้จักโมเน่ | Meet Monet |
| about.body | เคยเป็นแมวจร ตอนนี้ซน ขี้อ้อน และชอบนอนหงาย ชอบขนมแมวเลียที่สุด ชอบให้ลูบหัวกับเกาคาง แต่พุงห้ามนานนะ | Once a stray, now mischievous, clingy, and always sleeping belly-up. Her favorite: lickable treats. Head pats and chin scratches are welcome. The belly? Briefly. |
| footer.line | ทำด้วยความรักให้โมเน่ | Made with love for Monet |
| img.error | โหลดรูปไม่ขึ้น ลองรีเฟรชอีกที | Photo didn't load. Try refreshing. |

The `btn.lang` row is read by column = current locale: on the Thai page the toggle says "English" (name "Switch to English"); on the English page it says "ไทย" (name "เปลี่ยนเป็นภาษาไทย"). The label and name are in the target language so a visitor who can't read the current page can still find the way out; each name contains its visible label (WCAG 2.5.3).

## 6. Accessibility

- **Keyboard:**
  - Every drag and stroke has a button equivalent (§3).
  - Tab order: language toggle → hero CTA → zone chips → treat → pompom → wand → sound.
  - Focus ring 2 px with ≥ 3:1 contrast.
  - Lightbox: Esc closes, ←/→ navigate, focus is trapped and then returned to the thumbnail.
- **Language toggle:**
  - A real `<button>` (Enter/Space, tap, click) with visible label `btn.lang` and accessible name `btn.lang.aria` (§5). Both are in the target language, so the button carries that language's `lang` attribute (`lang="en"` on the Thai page, `lang="th"` on the English page).
  - The label changes with the locale; no `aria-pressed`.
  - `<html lang>` switches between `th` and `en` with the locale. All copy, alt text and the meter label switch in place: no reload, no scroll jump, focus stays on the toggle.
  - Mood, affection, timers and the treat count are unaffected by a switch.
- **Screen readers:**
  - Speech bubble is an `aria-live="polite"` region (one update per Line).
  - Switching language does **not** re-announce the bubble. The visible bubble re-renders the current Line in the new language, but the live region (a visually hidden element, written only when Monet says a new Line) is emptied on switch instead of rewritten; removals are not announced. The visible bubble is not `aria-hidden`, so browsing reads the current Line in the current language. The next new Line announces normally in the new language.
  - The mood image alt text changes with the mood and the locale.
  - The meter is a `role="meter"` with aria-valuenow.
- **`prefers-reduced-motion`:**
  - The mood swap pop becomes an instant swap.
  - No floating hearts or pompom arc.
- **Sound** is muted by default. The toggle is persisted, and nothing autoplays.
- **Colour:** don't use colour alone. The meter also shows its number, and disabled buttons also have text.
- **Alt text, mood images** (keyed by mood id; one per locale). Cutouts have no background, so these describe Monet only. A photo card fallback uses the same text.

| Mood id | Alt (Thai) | Alt (English) |
|---|---|---|
| `idle` | โมเน่ แมวสามสีกระดองเต่า นั่งตัวตรง มองมาที่เรา | Monet, a tortoiseshell cat, sitting up and looking at you |
| `happy` | โมเน่หลับตา เลียอุ้งเท้าอย่างสบายใจ | Monet with her eyes closed, happily licking her paw |
| `annoyed` | โมเน่อ้าปากกว้าง ยื่นอุ้งเท้ามาจะคว้ามือ ไม่พอใจ | Monet with her mouth wide open, reaching out a paw, displeased |
| `eating` | โมเน่แลบลิ้นเลียจมูก ตาหรี่ หลังกินขนม | Monet licking her nose with narrowed eyes after a treat |
| `curious` | โมเน่ตาโต รูม่านตาขยาย มองขึ้นมาอย่างสงสัย | Monet with big round pupils, looking up curiously |
| `play-pompom` | โมเน่คาบปอมปอมสีเหลืองกลับมา | Monet bringing back a yellow pompom in her mouth |
| `play-wand` | โมเน่นอนหงาย กางเล็บตะปบไม้ล่อ | Monet belly-up, swatting at the wand with her claws out |
| `yawn` | โมเน่หาวสุดปากพร้อมยืดตัว | Monet mid-yawn, stretching |
| `sleeping` | โมเน่นอนขดหลับ | Monet curled up asleep |

- **Alt text, gallery photos** (full photos, so these include the place):

| File | Alt (Thai) | Alt (English) |
|---|---|---|
| `igexport-DeEZ9MjFM6Q.jpg` | โมเน่ แมวสามสีกระดองเต่า นั่งบนชั้นสีขาว มองกล้อง | Monet, a tortoiseshell cat, sitting on a white shelf and looking at the camera |
| `igexport-DbvECdQlDtx.jpg` | โมเน่หลับตา เลียอุ้งเท้าบนชั้นสีขาว | Monet with her eyes closed, licking her paw on a white shelf |
| `igexport-DEwV8xRT7oL.jpg` | โมเน่หาวสุดปากพร้อมยืดตัวบนโซฟาสีเทา | Monet mid-yawn, stretching on a grey sofa |
| `igexport-C6A2o3KS-vM.jpg` | โมเน่แลบลิ้นเลียจมูก ตาหรี่ หลังกินขนม | Monet licking her nose with narrowed eyes after a treat |
| `igexport-CvpeP1zS8Y7.jpg` | โมเน่ตาโต รูม่านตาขยาย มองขึ้นมาอย่างสงสัย | Monet with big round pupils, looking up curiously |
| `igexport-DV0m4X1FJK8.jpg` | โมเน่คาบปอมปอมสีเหลือง เดินบนพื้นไม้ | Monet carrying a yellow pompom across a wooden floor |
| `igexport-C7_W_-phE8F.jpg` | โมเน่นอนหงายบนเตียงสีฟ้า กางเล็บตะปบไม้ล่อ | Monet lying belly-up on a blue bed, swatting a wand toy with her claws out |
| `igexport-C9JWqqCpV_R.jpg` | โมเน่นอนขดหลับบนเตียงผ้าปูสีฟ้า | Monet curled up asleep on blue sheets |
| `igexport-Df1iIEtFBCP.jpg` | โมเน่นั่งตัวตรงบนโต๊ะไม้หน้าทีวี | Monet sitting upright on a wooden table in front of the TV |
| `igexport-DR9XadiCdWy-4.jpg` | โมเน่ใส่ผ้าพันคอสีแดงลายแมว นั่งบนพื้นไม้ | Monet in a red cat-print bandana, sitting on a wooden floor |
| `igexport-C8KRrKkh5Q5.jpg` | โมเน่นอนบนพื้นไม้ข้างกระเป๋าใส่แมว มีปอมปอมสีเขียวอยู่ข้างหน้า | Monet lying on a wooden floor next to her cat carrier, a green pompom in front of her |

## 7. Persistence

`localStorage` only, single key `monet:v1`, JSON. Wrap every read and write in try/catch, and fall back to first-visit defaults.

`{ affection, treatTimestamps: number[], muted, peakSeen, lastVisit, lang: "th" | "en" }`

- `lang`: saved whenever the visitor uses the language toggle. Missing or invalid → `"th"`. It is an additive field, so the key stays `monet:v1` with no migration (ADR-0007 bumps the key only for incompatible shape changes).
- The saved `lang` is applied before first render (including `<html lang>`), so an English visitor never sees Thai flash first.
- `lastVisit`: the time of the visitor's last input or page hide, written with every save. A visit is one page load; a reload starts a new visit.
- Returning visitor: a new visit that starts more than 1 h after `lastVisit`. Show `curious` and `welcome.back`. Read `lastVisit` before the visit's first save, or the greeting never fires.
- Belly tolerance and mood are **not** saved; both start fresh each visit.

## 8. Out of scope for v1

- Video loops and the clip.
- A single-scene "live" Monet (needs the tripod reshoot in README "Next shots").
- Animating cutouts (breathing, tail flicks, parallax) and hand-retouching fur edges. A bad edge falls back to a photo card (§4).
- An animated cartoon Monet. Cartoon SVG is limited to favicon and the bubble avatar.
- Extra moods (grooming as its own state, stretch, and `blink`: its only photo is the paw-lick shot, which would flash as an unearned reward).
- Auto-detecting the browser language. First visit is always Thai; English is one tap away on the toggle. Monet's audience is mostly Thai friends and followers, and auto-detect would show English to Thai visitors whose phones are set to English.
- Locale in the URL (`/en`, `?lang=`), `hreflang` and per-locale SEO metadata.
- Languages other than Thai and English.
- Backend, accounts, leaderboards, share cards.
- Haptics.
- More toys or treats.

## 9. Open questions
<!-- 2026-12-06: owner accepted the defaults for Q9 (English copy approved as written, adjust after an English-speaker playtest) and Q10 (no browser-language auto-detect; Thai first for everyone). All questions are now decided. --> (owner) — recommended default in **bold**

1. **UI language: Decided** (owner, 2026-12-06): a Thai/English toggle. Thai is the default on first visit; the choice is remembered (§2, §5, §6, §7).
2. **Monet's pronoun/voice: Decided** (owner, 2026-12-06): ชั้น in Thai, playful; "I" in English (§5).
3. **`happy` mood image: Decided** (owner, 2026-12-06): use `igexport-DbvECdQlDtx.jpg`; reshoot the chin-scratch later.
4. **`annoyed` mood image: Decided** (owner, 2026-12-06): the yawn face crop, built as a close-up cutout (§4).
5. **Belly tolerance: Decided** (owner, 2026-12-06): 3–5 strokes, random per visit; tune after a playtest.
6. **Affection decay: Decided** (owner, 2026-12-06): keep the gentle −1/min idle decay so return visits matter.
7. **Treat limit: Decided** (owner, 2026-12-06): 3 per 10 min.
8. **Gallery: Decided** (owner, 2026-12-06): include `igexport-Df1iIEtFBCP.jpg` and `igexport-C6A2o3KS-vM.jpg` only after the crop/blur edit; hold them back if it isn't ready.
9. **English copy (§5, §6 alt text):** all new final copy. → **Approve as written; tune after a playtest with an English-speaking friend.**
10. **Browser-language auto-detect:** show English automatically when the phone is set to English? → **No: Thai first for everyone, the toggle is one tap away (§8).**
