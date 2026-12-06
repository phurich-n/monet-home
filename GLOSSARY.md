# Monet Home

The words this project uses for Monet, how visitors play with her, and how the team works. Use these terms in code, docs, tickets and chat; avoid the alternatives listed.

## Monet and her moods

**Monet** (โมเน่):
The owner's real tortoiseshell cat, an ex-stray; the subject of the site. She is "she"; she calls herself ชั้น in Thai and "I" in English.
_Avoid_: the cat, the pet, the character

**Mood**:
The state Monet is in at a moment (`idle`, `happy`, `annoyed`, `eating`, `curious`, `play-pompom`, `play-wand`, `yawn`, `sleeping`); exactly one at a time.
_Avoid_: state, emotion, pose, animation

**Mood image**:
The single image of Monet shown for one mood.
_Avoid_: sprite, frame, mood photo

**Reference photo**:
An original photo or clip of Monet supplied by the owner, kept only on the owner's machine.
_Avoid_: source image, raw, original

**Cutout**:
A mood image of Monet with the background removed.
_Avoid_: sticker, PNG, transparent image

**Photo card**:
A mood image shown as the full photo in a rounded frame; the fallback when a cutout looks bad.
_Avoid_: frame, polaroid

**Head anchor**:
The fixed point on the stage where the midpoint between Monet's eyes sits in every mood image (except `sleeping`, where her head is tucked in).
_Avoid_: origin, pivot, center

**Cartoon Monet**:
A simplified drawing of Monet traced from reference photos, keeping her identifying marks; never shown as if it were a photo.
_Avoid_: avatar, mascot, AI Monet

## Playing with Monet

**Visitor**:
A person using the site.
_Avoid_: user, player, guest

**Owner**:
Monet's human; makes the product decisions and approves gated steps.
_Avoid_: client, admin, user

**Stage**:
The area where Monet appears and reacts in the play scene.
_Avoid_: canvas, frame, viewer

**Play scene**:
The section of the page containing the stage, affection meter, speech bubble and action bar.
_Avoid_: game, playground

**Hit zone**:
An invisible region of the stage over a part of Monet's body that can be petted: `head`, `chin`, or `belly`.
_Avoid_: hotspot, hitbox, area

**Zone chip**:
A visible button that pets one hit zone without dragging.
_Avoid_: pet button, shortcut

**Stroke**:
One unit of petting on a hit zone, from a drag or a zone chip.
_Avoid_: pat, rub, tap, swipe

**Belly trap**:
The rule that Monet enjoys belly strokes only up to her belly tolerance, then becomes annoyed.
_Avoid_: belly game, belly limit

**Belly tolerance**:
How many belly strokes Monet accepts before the belly trap triggers; picked anew each visit and hidden from the visitor.
_Avoid_: belly limit, threshold

**Affection**:
How much Monet likes the visitor right now, from 0 to 100, shown on the affection meter.
_Avoid_: love, score, points, happiness

**Peak moment**:
The one-time event when affection first reaches 100: Monet falls asleep trusting the visitor.
_Avoid_: max, win, ending

**Treat**:
The lickable treat a visitor feeds Monet; limited to a few per period.
_Avoid_: snack, food, ขนม (in code)

**Toy**:
An object a visitor uses to play with Monet: the **pompom** (tossed) or the **wand** (wiggled).
_Avoid_: item, prop (in gameplay talk)

**Wiggle**:
One unit of wand play, from a drag with enough direction changes or one button press.
_Avoid_: shake, wave

**Line**:
One short sentence Monet says in the speech bubble.
_Avoid_: message, dialogue, toast

**Visit**:
One page load of the site, from opening or reloading until leaving; a reload starts a new visit.
_Avoid_: session

**Locale**:
The language the site is shown in: Thai (`th`, default) or English (`en`), chosen by the visitor.
_Avoid_: language mode, translation

**Language toggle**:
The button that switches the locale.
_Avoid_: language switcher, flag button

**Returning visitor**:
A visitor whose new visit starts more than an hour after their last one; Monet greets them.
_Avoid_: repeat user

## Design and assets

**Prop**:
An image of a non-Monet object (treat tube, pompom, wand, doodles); the only images AI may generate.
_Avoid_: asset (too broad), icon

**Gallery**:
The page section showing Monet's photos for browsing, outside the play scene.
_Avoid_: album, carousel

## Team and process

**Lead**:
The main session; hands work to agents and brings decisions to the owner, never builds itself.
_Avoid_: manager, orchestrator

**Owner gate**:
A step where work stops until the owner approves.
_Avoid_: checkpoint (that is a verification step in `PLAN.md`), approval step

**Story**:
One Jira issue in project CAT describing one buildable slice with acceptance criteria.
_Avoid_: ticket (fine in chat), task, issue
