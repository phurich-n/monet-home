# Product: Monet Home

## What it is
A small, playful website about **Monet** (โมเน่), the owner's real tortoiseshell cat and an ex-stray. Visitors meet her through her real photos and can pet her, feed her a treat, and toss her toys. Monet reacts with her moods and short lines in Thai or English. It is part showcase and part toy.

## Why it exists
- The owner wants a home on the web for Monet that feels like her: mischievous, clingy, and always sleeping belly-up.
- Friends, family and Instagram followers already love her photos. The site lets them *interact* with her instead of just scrolling past.

## Who it's for
| Visitor | Context | What they want |
|---|---|---|
| Friends & family | Sent a link in chat, on a phone | A quick smile and to see Monet "being Monet" |
| IG followers | Arrive from the owner's bio or a story | More Monet, something to share |
| The owner | Shows it off, comes back often | Pride: "that's exactly her" |

Typical visit: **1–3 minutes on a phone**, often one-handed and sometimes with the sound off.

## The experience
1. **Meet her**: a big real photo of Monet, her name, and one line about her.
2. **Play**: pet her head and chin (safe), try the belly (a trap: she grabs your hand), give her a treat, toss the pompom, wiggle the wand.
3. **Bond**: affection rises. Leave her alone and she yawns and falls asleep. The first time affection is full, she falls asleep *trusting you*. That is the moment people remember.
4. **Browse**: the gallery of her best photos.
5. **Come back**: she remembers you and says she missed you.

## Principles
1. **Real Monet, always.** Every image of Monet is her real photo. AI only makes props (ADR-0002).
2. **True to her behavior.** Each rule comes from something she really does: the belly trap, belly-up play, treat obsession.
3. **Cute Japanese pop, not childish.** Pastel stage, ink doodles and sticker buttons, with a photo-real cat at the center (ADR-0004).
4. **Phone-first, one thumb.** Every interaction works with touch, mouse and keyboard, and the page still scrolls.
5. **Everyone can play.** Each gesture has a button, motion respects reduced-motion settings, and sound is off until the visitor turns it on.
6. **Small and fast.** One page, no accounts, no backend. It loads fast on a phone.
7. **Her home stays private.** No location data or household details are ever published (ADR-0003).

## Voice
The site is **Thai by default with an English toggle**. Monet speaks in the first person (**ชั้น** in Thai, "I" in English): playful, a little bossy and short, often ending with เมี้ยว or นะ in Thai. The English lines are written for English speakers, not translated word for word. UI labels are plain and neutral. Full copy is in `docs/spec.md` §5.

## Success signals (v1)
- Visitors try at least two of the three interactions (pet, feed, play).
- People hit the belly trap and laugh, and do not leave confused about it.
- Some visitors reach the peak moment.
- The owner shares the link and visitors come back.
- Mobile LCP < 2.5 s and no serious accessibility issues.

v1 has no analytics. These signals are judged from the owner's playtests and from feedback.

## Not in v1
Languages beyond Thai and English, video loops, a single-scene "live" Monet (this needs a reshoot), animated cartoon Monet, accounts, leaderboards, share cards, a backend, more toys or treats. See `docs/spec.md` §8.

## Where things are
| Need | File |
|---|---|
| Exact behavior, copy, accessibility | `docs/spec.md` |
| Words we use | `GLOSSARY.md` |
| Visual intent / design system as built | `docs/design-direction.md` / `DESIGN.md` |
| Why things are the way they are | `docs/decisions/` |
| What gets built, in what order | `PLAN.md` |
| Monet's photos and info | `references/my-cat/README.md` |
| Team and rules | `CLAUDE.md` |
