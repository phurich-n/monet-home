# Changelog

All notable changes to the Monet Home website. Newest on top, grouped by impact.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), versions: [SemVer](https://semver.org/).

## [Unreleased]

### Added
- Quiet time: after 45 s without input Monet yawns for 2 s and then falls asleep (the clock stops while the tab is hidden); the first touch wakes her (she looks curious, then goes back to idle and says she is awake); every minute without input her affection drops by 1 (never below 0); each time she settles back to idle she may say an idle line.
- Memory: Monet remembers your affection, how many treats you used (the 3-per-10-minutes limit survives a reload), whether she has already had her peak moment, the sound setting and the language; a visitor who returns after more than an hour is greeted with a curious look and a welcome-back line. The page still works with browser storage blocked.
- The browser tab title and the search description now follow the page language (Thai by default, English after the toggle).
- The play scene now has a name for screen readers ("Play with Monet") and shows a focus ring when the hero button moves keyboard focus to it.
- Gallery thumbnails now load small 480/800 px copies of each photo (about 350 KB instead of 2 MB for all 11); the lightbox still opens the full-size photo.
- The page now fully paints before the web fonts arrive (fonts no longer block the first render), and on slow connections the hero photo loads a lighter 800 px copy while offscreen photos and mood preloads wait until you interact or the page settles.
- Gallery: an album of Monet's 11 photos (2 columns on phones, 3 from 768 px); tap, click, Enter or Space opens a lightbox with a "3 / 11" counter, close and previous/next buttons, Esc, arrow keys and swipe; focus stays inside and returns to the photo you opened; a photo that fails to load shows "Photo didn't load" instead.
- Hero, About and footer: the page now opens with Monet's name (with a yellow highlighter stripe and モネ), a one-line intro, her photo on a pink panel and a "Play with Monet" button that scrolls down to the play scene (instantly with reduced motion); the language toggle moved into the hero and stays the first Tab stop; a "Meet Monet" card and a one-line footer with a paw close the page.
- Language toggle: a pill at the top right switches the whole page between Thai and English in place (copy, alt text, buttons, meter label, speech lines); the choice is remembered, and `<html lang>` now follows it.
- Sound toggle: a round button (muted by default, remembered across visits) turns Monet's purr on for successful pets; the purr file `public/assets/sound/purr.mp3` is not in the repo yet, so nothing plays until it is added.
- Peak moment: the first time affection reaches 100 sparkles burst from Monet, the meter turns lemon with a sparkle, and she falls asleep with her trust line (no burst with reduced motion). She now also says a random "idle" line each time she settles back to idle from another mood.
- Toys: "Toss pompom" arcs a pompom off the stage and Monet brings it back (affection +2); "Wiggle wand" (tap, Enter, Space, or drag it across the stage and change direction 3 times) makes her swat at it (affection +2); each toy has a 1.5 s cooldown and the arc is not shown with reduced motion.
- Treats: tap/click the treat button (or Enter/Space), or drag it onto the stage, to feed Monet (affection +3); the button shows how many are left, and when the 3-per-10-minutes limit is used up it reads "No treats. Back in N min" and she says she is full.
- Belly trap: drag across her belly or use the "Rub belly" chip a few times and Monet plays along, then gets annoyed for 4 s (affection -5); petting while she is annoyed only gets "still mad at you".
- Petting: drag across Monet's head or chin (40 px = 1 stroke) or use the three zone chips (tap, Enter, Space) to make her happy; hearts float from the stroke point (not with reduced motion); a paw cursor shows over the zones; other mood images preload when the browser is idle.
- Play scene: Monet sits on the stage with an affection meter and a speech bubble (Thai by default).
