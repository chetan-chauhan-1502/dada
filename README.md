# Hanuman Chalisa (Next.js)

An animated, habit-building Hanuman Chalisa site. Next.js 14 (App Router) and TypeScript, no UI libraries.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## What is on the site

**Home (`/`)**
- Hero with a rotating verse ring, animated counters and a scrolling mantra band
- Today: verse of the day, day streak, next Hanuman day, reading progress
- Reader: all 40 chaupais plus the dohas, 10 scripts, verse jump chips, recite-along, focus mode, text size, save and copy
- Practice: a 108-bead digital mala with a rotating ring, sound and haptics
- Learn: story timeline linked to verses, 12 names that flip, a five-question quiz and an FAQ
- Offering: light five diyas with a synthesized bell

**Guide (`/guide`)**: a 20-chapter guide to Hanuman (introduction, birth, names, childhood, Ramayana and Mahabharata, powers, iconography, lessons, worship, texts, mantras, festivals, temples, other traditions, Shani, myths, modern relevance, quick facts, further reading). It has a sticky contents list that follows your scroll, search, source notes for every story, and tables that scroll on phones.

**Songs (`/songs`)** player with a queue, previous and next, auto-advance and an add-your-own YouTube link form.

**Header** Home, Read, Practice, Learn and Songs, a streak badge, a language dropdown (10 scripts) and a light and dark switch. On phones there is a menu and a bottom dock.

Streak, reading progress, saved verses, bead count, diyas and quiz score are stored in the browser (`localStorage`) only.

## Interaction

Label cursor (shows words like Play and Tap), ember trail, spotlight, 3D tilt, magnetic buttons, ripples, click sparks, scroll reveal, scroll progress bar, and parallax. All are switched off for visitors who prefer reduced motion.

## Where to edit

| What | File |
| --- | --- |
| Verses, Roman text, meanings | `src/data/chalisa.json` |
| Hanuman guide (all 20 chapters) | `src/lib/guide.ts` |
| Story, names, quiz, FAQ | `src/lib/content.ts` |
| Songs | `src/lib/songs.ts` |
| Script conversion | `src/lib/chalisa.ts` |
| Language, theme and progress state | `src/lib/prefs.tsx` |
| Colours and animation | `src/app/globals.css` (tokens at the top) |

## Songs

In `src/lib/songs.ts`, set `yt: "VIDEO_ID"` to play a video inside the page, or `audio: "/audio/name.mp3"` for your own file in `public/audio/` (only use audio you have the rights to). Songs with neither show a "Find on YouTube" button.

## Notes

- The guide is written in English with Sanskrit and Hindi terms. Chapter numbers of the epics are not given because they differ between editions, so please check specifics against your preferred edition. Benefits mentioned are devotional beliefs.
- Hindi meanings exist for the first six entries only. Other verses show the English meaning.
- Scripts other than Devanagari and Roman are converted by code. Have a native speaker proofread them.
- The verse text is the traditional Chalisa. Please check it against your preferred printed edition before publishing.

## Push to GitHub

Create the GitHub repository `chetan-chauhan-1502/dada`, then run these commands from the project folder:

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/chetan-chauhan-1502/dada.git
git push -u origin main
```

If this folder is already a Git repository, add the remote and push the current branch:

```bash
git remote add origin https://github.com/chetan-chauhan-1502/dada.git
git branch -M main
git push -u origin main
```
