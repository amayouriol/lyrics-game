# Spec: Phase 18 — The website on phones
Date: 2026-12-21 (draft)

## Why
You want to send the link to friends, and they will probably open it on their phones. The website was designed for a computer screen.

## Decision
Adapt the website. No app: an app would mean rebuilding the screens, paying Apple $99 a year for iPhone testing, and keeping two versions.

## What changes
On a phone held upright (screens up to 700 px wide):
- **Every screen fits**: start page, sign-in pop-up, Home, library, a list, song setup, game, results, How to play, About. Nothing is cut off and nothing scrolls sideways.
- **Buttons are easy to tap** (at least 44 px), and tapping a text box doesn't zoom the page.
- **Game screen**: the video goes across the top, at full width. The lyrics sit under it. The player bar is slimmer.
- **Typing**: the video, the current line and the box you type in stay visible with the keyboard open. The keyboard stays open from one blank to the next.
- **Singing**: offered only where step 0 shows it works. Elsewhere the Sing choice says why it isn't available on this phone.
- **Starting a song**: if the phone blocks the sound, one big button starts it.

## What does not change
- The computer version looks and works as before.
- Game rules, points and time limits. (If typing on a phone proves too slow during your play-test, we decide then.)
- No new packages, no new costs, nothing new to store.

## YouTube rules we keep
The official player stays visible and uncovered, at least 200 px high. No ad blocking.

## Not in this phase
- An app, or anything from an app store.
- A layout made for a phone held sideways, or for tablets.
- Working offline.
- Spotify on phones (friends use the YouTube-only web version).

## Risks
- **Singing on iPhone** may not work, or the mic may pick up the song without headphones.
- **Small phones**: video plus keyboard leaves little room. The previous and next lines may have to be hidden while typing.
- **The keyboard on iPhone** may only open after a tap.

## Done when
On a real phone, a friend can open the link, sign in, add a song, play it to the end and see the results, without pinching or scrolling sideways.
