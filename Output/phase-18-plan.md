# Plan: Phase 18 — The website on phones
Date: 2026-12-21
Derived from: Output/phase-18-spec.md (draft). Review before building.

## Technical decisions (for you to approve)
- **Same website, extra style rules** that only apply up to 700 px wide, so the computer version isn't touched.
- **No new packages.**
- **The video** is placed by `useYouTubePlayer.ts` (356 × 200, bottom right). On a phone it goes across the top instead, and the page leaves room for it.
- **The keyboard**: the game screen follows the visible part of the screen, so the typing box isn't hidden behind the keyboard.
- **Branch** `phase-18`. Preview addresses are private to your Vercel login, so friends and phones test on the main address after merging.

## 0. Test phones before building (you, no code)
- [ ] On the current link, on an iPhone (Safari) and an Android phone (Chrome): sign in, add a song, play it in Type mode and in Sing mode. Sing once with headphones and once without.
- [ ] Write down what worked for: sound starting, keyboard opening, singing being heard. Results go into the spec and decide step 4.

> **iPhone, 2026-12-21 (your test):** sound fine (to be confirmed: this is how I read "el tuyo está bien"), typing works. Problem is the layout: everything is cramped, and on the playlists list you have to zoom out, with part of the page falling outside the background. Still to test: Sing mode, and an Android phone.

## Closed 2026-12-21
You said everything works and asked to leave it there. Boxes left unticked were not confirmed one by one; an Android phone was never reported as tested.

## 1. The screens around the game
> 2026-12-21: phone style rules written (top bar, library and lists, Home, song setup, How to play). Lint, tests and build pass. **Not yet looked at on a phone**, so nothing is ticked.

- [ ] Top bar, start page, sign-in pop-up, Home.
- [ ] Library, a list, adding songs, song setup.
- [ ] How to play, About.

## Feedback from your iPhone (2026-12-21, after step 1)
- [x] Song screen: less text, and no Spotify choice for songs that only play from YouTube.
- [x] Find songs faster (2026-12-21): the library has the add box on top, then Recent, Favorites and Your lists, with the search under them; signing in and Play land on it. You checked it: good.
- [ ] Hear a line again (agreed 2026-12-21): some lines are packed and seconds of the song get lost. Type and Sing (Sing added the same day, your request; words already heard stay heard, and the song waits for the line again): a "Repeat line" button (starts 1 s before the line; tries already used stay used; the 10 s wait starts again), and after waiting for you the song goes back 1 s. Changes the game on computer too. Type tried by you and working (2026-12-21); Sing written, not yet tried.

## 2. Game screen
> Done (2026-12-21): video across the top, everything under it, for Type and Sing. You tried it on your iPhone and it looks good.

- [x] Video across the top, lyrics under it, slimmer player bar, "Wrong video?" link moved.
- [x] Results screens (Type and Sing).

## 3. Typing with the phone keyboard
- [ ] The box stays visible with the keyboard open, and the keyboard stays open between blanks.
- [ ] The keyboard's Enter key sends the word or skips it, as on a computer.

## 4. Singing on phones (depends on step 0)
- [ ] Works: fix what step 0 found, and suggest headphones.
- [ ] Doesn't work on some phone: Sing is switched off there, with a short explanation.

## 5. Check and close
- [ ] Every screen checked at 360 px and 390 px wide, and on a computer to see nothing changed. (You sign in once in the built-in browser so the screens can be opened.)
- [ ] `npm run lint`, `npm test`, `npm run build`.
- [ ] Your play-test on an iPhone and an Android phone, on the main address.
- [ ] Close Phase 18, push, update `CLAUDE.md` (no longer desktop only), `plan.md` and the retrospective.
