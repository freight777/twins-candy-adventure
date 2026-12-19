# The games site — review of the two new games, the cheapest upgrades for every game, and a public edition

*For Claude Code (Opus). Written 2026-11-21 against the repository as zipped that day. Drop it in as `docs/PUBLIC-EDITION-PLAN.md`. Budget: $0. Three parts. Part 1 is a review with five small fixes. Part 2 is seven upgrades that each lift every game. Part 3 turns the site into one the owner can share with friends: players that belong to a device, and nothing about his own children in the site or the repository.*

**Decided by the owner, 2026-11-21.**
1. The two heroes get made-up names: the unicorn twin is **Rainbow** and the mermaid twin is **Sparkle**. Wherever a twin is named, one of those two names goes in. The app's short name, "A&E Games", stays.
2. **One tap home** in every game.
3. The three titles that are other people's names (P5) **stay**. Only the children's names go.
4. Sparkle Match and Puzzle Shelf **save per player**.
5. **The old address keeps working** (P6 says how to do that and still lose the names).

**This file names no child, on purpose, and neither may anything you write for it.** Where it has to point at a name it gives the file and line. The words themselves stay in an untracked list (Part 3, P1).

**How this was checked.** `npm test` passes as zipped (rules, 5,148 replayed steps, calibration, 10,000 mazes, 25,000 hidden-picture scenes, 78 sticker pages, 10,000 scoreboards), `npm run test:nav` passes (60 checks) and `npm run build` is clean. I served the build and loaded all thirteen pages in Chromium at tablet and phone sizes: no script errors anywhere. I measured the screens the specs make promises about. Then I wrote and tested the pieces in the appendices: the players module, the private-word checker, the lighter offline install (built and exercised in a browser, offline), and an all-pages smoke test.

| | Status |
|---|---|
| Part 1: every finding | Measured on the build, in a browser |
| Part 2 U1: lighter install (config, list tool, `offline.js`) | Built and tested: the first visit installs 280 files (4.3 MB) instead of 2,172 (23 MB); a game kept ahead of time opens offline with no failed request |
| Part 2 U6: smoke test | Run on the repository as zipped, 13 pages × 3 sizes. No page has a script error or scrolls sideways. It fails today for two real reasons: the vehicles game asks Google for a font (U7), and, with a private word list present, ten of the thirteen opening screens show a private word (Part 3). It takes several minutes |
| Part 3 P1: `tools/check-private.mjs` | Run on a copy with a five-word list: 281 places in 78 files. With a harmless list: passes |
| Part 3 P2: `src/engine/players.js` | Written and tested alone; not wired into any game |
| Everything else in Parts 2 and 3 | Design |

---

## 0. Rules

1. The repository's own habits stand: `npm test` green before every commit, `npm run build` clean, look at `npm run shots` after every visual change.
2. **No child's name, nickname, age or birthday in source, file names, recordings, docs or commit messages.** P1's checker runs before every build once P1 is done.
3. **Saved games survive.** The storage keys in use today (`ae:learn:v2`, `sm.v1`, `ps.v1` and the per-game keys) keep their names and their meaning. Part 3 adds to them; it never renames one.
4. Recorded voice lines are re-made with the existing tool (`tools/voice-bank.mjs`), never replaced by the device's robot voice, except for a name a grown-up typed.
5. Order: Part 1's fixes, then Part 2 U1 and U6 (they protect everything after; U1 includes renaming the vehicles game's folder), then Part 3, then the rest of Part 2. Stop for the owner after Part 3's P3 with a list of every renamed thing.

---

## Part 1 — Were the two new games built to spec?

Yes, both. This is the short list of what differs.

### Sparkle Match
- The rule engine, the level table and both test files are the spec's, line for line, with two fixes the builder made and marked: the `fall` step is now sent on every level (the spec's engine only sent it on bring-home levels, which was my mistake), and a made power-up carries its kind. Level 21 has the lesson preset the spec asked for.
- The calibration prints the spec's own table again: 2 to 15 moves for a child who follows the hint, 5 to 31 for one tapping at random, longest game 36, the friend helping in 59 % of the random tapper's games.
- Everything in the spec's rule list is there: no move count, timer or fail screen; the four lessons; the hint after 5 seconds and at once after a swap that matched nothing; one remembered swipe; praise at most every 8 seconds; charms and map friends; a new board on every replay; the grown-up corner behind a two-second hold with sound, music, the mermaid's skin tone, "always show hints" and a held reset.
- Pieces measure about 110 px on an iPad and 58 px on a phone (the spec asked for about 96 and 50).

Not to spec, all small: sound goes through the site's audio engine rather than `@pixi/sound` (better); the link is `?door=` rather than `?theme=` (the old one still works). Phase 4, watching the children play, is the only phase not done, and only the owner can do it.

### Puzzle Shelf
- §1A holds everywhere I measured: Home and Book are 64 × 64 px at the same spot (12, 12 and 88, 12) on every page at five screen sizes; the navigation test passes; maze corridors never go under 30 px (30.0 on a phone, 34.3 on an iPad at level 10).
- Beyond the spec: a fifth theme (Space), honeycomb and round mazes, real scores from a Worker (off unless a grown-up turns it on), spoken clue sentences.
- The listed drawing libraries (rough.js, perfect-freehand, panzoom, poisson-disk) were not used; the builder wrote small equivalents. Nothing is lost that I could measure, though the pages look cleaner and less hand-drawn than the spec's "book on the kitchen table".

### Five fixes

| | What | Where | Fix |
|---|---|---|---|
| **F1** | **Hidden pictures are too small on a phone.** Held upright the scene is 366 px wide and uses a third of the screen; things to find are 16 to 28 px across (21 to 36 px sideways; 42 to 73 px on an iPad). The spec's table promised 44 to 64 px and left phones to a two-finger pinch. The pinch works (`ispy/play.js:85–110`) but nothing shows a child it exists | `src/shelf/ispy/` | When the scene is drawn under half size: a magnifier button beside "?" that steps 1× → 2× → 3× at the last place touched, with the minimap showing; the hint's spotlight zooms to its area first; and the first three pages show a two-finger hand once. Test: at 390 × 844, after one tap on the magnifier every target is at least 36 px |
| **F2** | **Long words are cut off in the tray** when it stands at the side: "screwdriver" and "extinguisher" lose their last letters on an iPad and a phone held sideways | `shelf.css`, the `.ti .word` rule | Shrink the word to fit (down to 70 %), then wrap at a hyphenation point. Test: no `.word` wider than its tile on the canonical pages |
| **F3** | **Leaving Puzzle Shelf is a 1.5-second hold on a 48 px button**, in a game whose whole navigation rule is one tap. The father's note that started §1A was about getting back to the main screen | `shelf/main.js:51`, `shelf.html:21` | Part 2, U2 |
| **F4** | **Neither new game is in the sticker book.** The menu's gold dots cover six games (`hub.js:19`); Match's charms and the Shelf's trophies and album live only inside those games | | Part 2, U3 |
| **F5** | **The app is locked sideways when installed** (`vite.config.js:25`, `orientation: 'landscape'`), but Match and the Shelf are built for both ways. iOS ignores the line; Android obeys it | | `orientation: 'any'`. The seven older games already show their own "turn it" picture |

---

## Part 2 — Seven upgrades that lift every game

Ranked by what they buy for the work.

### U1. The first visit should not download 23 MB — TESTED
Today the service worker installs **2,172 files, 23 MB**, the first time anyone opens the menu: every voice clip (7.8 MB), the Derby's stadium (3.6 MB), three sky photos (3.7 MB). Workbox installs all or nothing, so one dropped request on a phone fails the lot and it starts again next visit. For a site sent to friends that is the first thing they meet.

The change, as built and tested here (Appendix A):
- **Install only the pages, the code, the fonts, the menu's pictures and the small vehicles game: 280 files, 4.3 MB.**
- Everything else is kept the first time it is used (`runtimeCaching`, cache `game-files`). `matchOptions: { ignoreVary: true }` matters: three.js asks for textures with an `Origin` header, and without it they were saved and then not found.
- `tools/offline-list.mjs` writes `dist/offline.json` after the build: the on-demand files in 24 groups, 1,892 files, 19.3 MB.
- `src/engine/offline.js`: `keep(groups)` fetches groups ahead of time; `keepWhenIdle(groups)` does it quietly when a game opens; `status(groups)` says how much is already on the device.
- Tested in Chromium: after the menu, the install is complete (277 files in the cache); `keep()` of the Derby's groups and the voices saved 1,550 files in 11 seconds; then, offline, the Derby opened with **no failed request**. Without `keep()`, the Derby, never opened before, had 11. The vehicles game opened offline with one failed request, the Google font (U7).

To build around it:
- Add `node tools/offline-list.mjs` to the end of `npm run build`.
- Each game calls `keepWhenIdle` with its own groups when it opens. The groups I can tell from the folders: Candy Adventure `hdr`, `models`; Derby `derby`, `mocap`; Sparkle Match `match`; Puzzle Shelf `shelf`, `shelf-art`, `shelf-stickers`, `voice:announcer`; Plinko `plinko`. Voice groups are by speaker; work each game's list out from `engine/lines.js` and check it in the Network tab. Every game also keeps `voice:shared`, `voice:n` and `voice:stk`.
- The grown-ups page gets one switch: **"Keep every game for offline (20 MB)"**, with a bar from `keep(['*'], { onProgress })`, and `status(['*'])` to show what is already there.
- Test: after `keep` of a game's groups, that game's canonical pages load offline with no failed request. Do it for all nine.

### U2. One tap home from every game, and "Keep playing" on the menu
The father of the Shelf's first player said of the older games that the hard part is "going back to main screen". Inside the Shelf that became one tap. Everywhere else it is still a hold: 1.2 seconds in seven games (`homeGate`, `engine/gate.js:45–48`, called from six files), 1.2 on Match's doors, 1.5 to leave the Shelf.

- `homeGate` becomes one tap: save, then go. Keep its picture, size (at least 64 px) and corner the same in every game. It says "Home" the first three times, as the Shelf's does.
- The menu's first card is **Keep playing**: the last game opened, with its picture. One tap returns. That is what makes an accidental tap on Home cost nothing.
- Each game must be safe to leave: Match and the Shelf already save on every change. The Derby, Plinko and the claw lose at most the round in play; say so in `DECISIONS` rather than adding a question a child cannot read.
- The grown-up things (settings, reset, the progress page) stay behind a hold. Only going home changes.
- Extend `tests/shelf/nav.spec.mjs`: from each game's opening screen and from mid-play, one tap on Home shows the menu within 300 ms, and Keep playing returns to that game.

Decided: one tap. A hold was a guard against mashing; the Keep playing card is the guard now.

### U3. One sticker book for all nine games
Add stickers for the three games that have none, earned at moments those games already mark:

| Game | Sticker | Earned when |
|---|---|---|
| Sparkle Match | one per door for the first land finished; one per door for all ten | `match/main.js:232`, the "You finished …" line |
| Puzzle Shelf | first trophy; five trophies; ten pictures in the album | where `save.trophies` and `save.album` are written |
| Claw Machine | first toy won; ten toys on the shelf | `keepToys` in `claw/game.js` |

Each needs a row in `learn/stickers.js`, an `earn()` call, a spoken name (`stk_<id>`, through the voice tool) and its game in the menu's dot list (`hub.js:19`). Test: every game id on the menu has at least one sticker.

### U4. One place for a grown-up's switches
Sound, music, voice and bedtime live in three stores: `ae:learn:v2` settings (the older games), `sm.v1` (Match), `ps.v1` (the Shelf). A parent who mutes one game has not muted the next. Move the four switches to the grown-ups page (`progress.html`) and have every game read them through `learn/profile.js`'s `settings`. Each game keeps only the settings that are its own (the Shelf's teams, Match's skin tone). On first run, a game's own mute carries over if it was off.

### U5. Make saved progress last
Safari deletes what a site has saved after seven days of use without a visit to it (MDN's storage page says so; it does not say whether a site added to the Home Screen is spared, though WebKit's own announcement did). A friend's child who plays in a browser tab can lose a sticker book in a week away.
- On the first sticker earned, call `navigator.storage.persist()`.
- On the menu, once, in the grown-up corner's voice: a small card showing Share → Add to Home Screen, only in Safari and only when not already installed.
- On the grown-ups page: **Save a backup** (downloads one JSON file of every `ae:`, `sm.` and `ps.` key) and **Load a backup**. `exportJSON` (`profile.js:67`) is the start of it. This is also how a sticker book moves to a new iPad.

### U6. A test that opens every page — TESTED
`tests/smoke.spec.mjs` (Appendix B) opens every `.html` in the root, and every small game that is a folder under `public/`, at tablet, phone-sideways and phone-upright sizes. It fails on a script error, a request to any other website, or a page that scrolls sideways. With the private word list present it also fails if a page's title or opening screen shows one. Today it fails only for the two reasons in the table at the top, and it is done when it passes with the owner's list. Add `"test:smoke": "node tests/smoke.spec.mjs"`. Also widen `tools/shots.mjs` from two games to all nine, so there is a picture of every opening screen to look at.

### U7. The one outside request
The vehicles game loads its font from Google (`public/<folder>/index.html:13–14`), the only request the site makes to anyone else, and the reason that game needs a connection the first time. Copy the Fredoka file already in `src/engine/fonts/` into the game's folder and point its stylesheet at it. The smoke test passes on that page once this is done.

---

## Part 3 — The public edition

### P0. What is personal today
Counted with the checker in P1 and a list of five first names and nicknames:

| Where | Places |
|---|---|
| Game code under `src/` | 191 lines in 40 files; the heaviest are `mermaid/game.js`, `engine/lines.js`, `learn/stickers.js`, `party.js`, `claw/game.js` |
| Pages and config in the root | 43 lines: `index.html` 11, `candy.html` 6, `GAME_PLAN.md` 6, `claw.html` 4, `plinko.html` 4, three each in `derby.html`, `princess.html`, `stickers.html`, two in `vite.config.js`, one in `mermaid.html` |
| Recordings | 24 clips in `public/voice/` with a name in the file name and in the audio |
| A folder | `public/<a child's name>/`, a whole small game, 20 lines inside it |
| Docs and tools | `docs/REVIEW-2026-11-18.md`, one tool |
| **Total** | **281 places in 78 files** |

And the things a word list cannot find:
- The app's name is the two girls' initials (`index.html:9, 13`, the manifest in `vite.config.js:22–24`, three icon files). That stays, by the owner's choice. The big heading on the menu spells both names out (`index.html:52`), and so does the manifest's description; those change.
- The vehicles game opens on a birthday greeting with a child's name and age.
- Plinko's player row includes two grown-up faces (the parents).
- Three profiles are built into the save (`learn/profile.js:7, 68`), into every sticker's "who may earn it" (`learn/stickers.js:4`), and into each game's own player list (`claw/game.js:187`, `derby/game.js:65`, `plinko.html:35–37`, `candy.html:27–36`, `claw.html:41–42, 67`).
- Two games are one child's by name in their titles; one game's heroine is a child; the story in `GAME_PLAN.md` is the family's.
- The package is named for the twins (`package.json`), and so is the repository.

### P1. A rule the build enforces — TESTED
`tools/check-private.mjs` (Appendix C) reads a word list that is **not in the repository** (`.private-words`, git-ignored, or the `PRIVATE_WORDS` secret in CI) and fails if any word appears in a text file, a file name or a folder name, in the source or in `dist`. Hits print with the word masked.
- Add `.private-words` to `.gitignore` first. The owner writes the list himself: first names, nicknames, the family name, the school, the street.
- `"prebuild": "node tools/check-voice.mjs && node tools/check-private.mjs"` and, in `.github/workflows/deploy.yml`, `env: PRIVATE_WORDS: ${{ secrets.PRIVATE_WORDS }}` on the build step.
- It passes when there is no list, so a friend's clone still builds.
- **Done means:** `node tools/check-private.mjs` prints `ok` with the owner's real list, and so does `node tools/check-private.mjs dist`.

### P2. Players belong to the device — TESTED module
`src/engine/players.js` (Appendix D) replaces every built-in list of children.
- A new device has one player with a picture and no name. Up to six. A grown-up can type a name on the grown-ups page; it is stored on the device and never leaves it.
- `isNewDevice()` is true until someone picks a picture: the menu opens on **"Who is playing?"**, a row of ten animal and thing pictures. One tap and the child is in. No typing, no reading.
- `active()` is who is playing now. The menu shows that picture in a corner; tapping it switches player or adds one.
- **A device that has played before keeps everything, with no names in the code.** Old profiles that were actually used become players under the id their saves already use, so no other key has to move. They arrive with a picture and no name; on the family's own iPads a grown-up types three names once. Old profiles nobody played are dropped, so a friend's device does not grow three empty players. (Tested: five cases, including damaged storage.)
- `keyFor('sm.v1')` gives a storage key for the active player: the first player keeps today's key, others get `sm.v1:<id>`.

Wiring, in this order:
1. `learn/profile.js`: drop the three built-in profiles (`:7`); `allKids()` (`:68`) becomes the device's players; `migrateV1` keeps working without naming anyone (map the old store's entries by position).
2. `learn/stickers.js`: remove `who` from every sticker; any player can earn any sticker. `stickersFor(who)` returns them all.
3. The sticker book (`stickers.html`, `src/stickers.js`): one tab per player, drawn from `players()`, showing picture and typed name.
4. The grown-ups page (`src/progress.js`): a card per player with rename, change picture, reset and remove; "Add a player".
5. Every game asks `active()` instead of carrying a list. Where a game has its own "who" picker (the claw, Plinko, the Derby's leaderboard), draw it from `players()`. Candy Adventure's two heroes are played by the active player and, if there is one, the next; the claw's "take turns" uses the same two.
6. Match and the Shelf save per player (decided): `const KEY = keyFor('sm.v1')` and `keyFor('ps.v1')`. One line each, and two sisters stop sharing one map.
7. `hub.js:14`: the parade sticker goes to the active player.

### P3. Rename everything that is somebody
**The rule.** Rainbow and Sparkle are characters now, not children. The twin named first in the menu's heading (`index.html:52`) is the unicorn one: her name, and her nickname on the Plinko tile, become **Rainbow** everywhere: titles, menu lines, spoken lines, file names, code. The twin named second is the mermaid one and becomes **Sparkle**. Any other child's name is taken out and nothing put in its place. In code the two heroes are `rainbow` and `sparkle`; no hero is tied to a player, and whoever is playing plays them.

Keep the site's words in one file, `src/site.js`: the site's name, each game's title and menu line.

| Today | Becomes |
|---|---|
| The app's name, "A&E Games" (browser tab, home-screen name, icons) | stays, read from `site.js` as `shortName`, so changing it later is one line |
| The big heading on the menu, both names and "…'s Games" | "Rainbow & Sparkle's Games", from `site.js` as `name`. The manifest's description becomes "Games with Rainbow and Sparkle." |
| Menu lines under each game that say whose it is | the same line with the new names ("Sparkle · under the sea", "Rainbow & Sparkle · win a toy!") |
| The games titled as one child's | a twin's name becomes Rainbow or Sparkle by the rule; any other child's name comes out of the title |
| The mermaid game's heroine and her sister | Sparkle, and Rainbow |
| Candy Adventure's two girls | Rainbow and Sparkle in every line; in code, `party.js`'s two members are `rainbow` and `sparkle`, and `characters.js`'s `createTwin` becomes `createHero` |
| The kitchen's egg delivery, done by a brother | a delivery character without a name |
| Plinko's six faces, two of them parents | the device's players |
| The claw's two named toy shelves | one per player |
| The vehicles game: folder, birthday greeting, age | the folder becomes `public/vehicles/` (three places name it: the menu's link at `index.html:90`, `navigateFallbackDenylist` at `vite.config.js:39`, and the comment beside it); the greeting and the age go. No redirect from the old folder: a redirect would keep the name in the repository |
| `GAME_PLAN.md`, `docs/REVIEW-2026-11-18.md` | out of the public repository (keep them privately) |
| `package.json` name | the site's name |

**The 24 recordings.** Each line is in `engine/lines.js:82–135`. Put the new name in, re-record with `tools/voice-bank.mjs` in the same voice, and delete the old clips (their file names carry the old names). The patterns: "*name*'s turn!" → "Rainbow's turn!" / "Sparkle's turn!"; "Hello *name* and *name*!" → "Hello, Rainbow and Sparkle!"; "Hi *name*! I'm …" → "Hi Rainbow! I'm …"; "*name* made it to the castle!" → "Rainbow made it to the castle!". A line that names any other child loses the name: "Thank you, *name*!" → "Thank you!".

**A typed name, spoken.** Where a line praises the player, and a grown-up has typed a name, the device's own voice may say it after the recorded line, as the Shelf already does (`shelf/main.js:61`). Nowhere else.

Then stop and give the owner the full list of what was renamed to what.

### P4. A page for the friends' parents
`about.html`, linked from the grown-ups page and from a small "i" on the menu (a hold, like the gear):
- What this is, in three sentences. Free, made by a parent for his kids and their friends.
- **Nothing is collected.** No accounts, no ads, no tracking, no cookies. Progress is saved on this device only. (The smoke test is what keeps "asks nothing of any other website" true.)
- How to add it to the Home Screen, and why (U5).
- The one optional network feature: real scores in Puzzle Shelf, off unless a grown-up turns it on.
- Credits, complete: OpenMoji (CC BY-SA 4.0) and game-icons need them by licence; the rest is in `CREDITS.md`.

### P5. Names that belong to somebody else
Decided: the three stay (the board game the candy cat names in `engine/lines.js:87`, "Plinko", "Home Run Derby"). I am not a lawyer; I flagged them because a public site is not a private one, and the owner has chosen.

One thing here is not a name and should still go: `CKLA_NationalEd_PD_GK_Skills_CurriculumMaps.pdf` in the repository root. It is a publisher's document, the build does not need it, and it should not be in a public repository.

### P6. Publishing, with the old address still working
The site is already public: `.github/workflows/deploy.yml` publishes every push to GitHub Pages. The owner wants that address to keep working. Two facts decide how:
- If the repository is public, so is every old commit, names and all. Rewriting today's files does not change that.
- Saved progress belongs to the address. Same address, same sticker books; a new address starts empty.

So publish the public edition **into the same repository, as one fresh commit that replaces its history**. The address never changes, the family's iPads keep everything with no backup step (P2's hand-over runs in place), the scores Worker's allowed address stays as it is, and the names leave the history.

1. First copy the whole old repository, history included, into a new **private** one. That is the family's archive.
2. When P7 passes: `git checkout --orphan public`, commit everything once, force-push it over `main`, and delete every other branch and tag.
3. Add the `PRIVATE_WORDS` secret to the repository before that push, so the deploy checks itself.

What this does not do, said plainly: anyone who copied the repository earlier still has the old commits, and as far as I know GitHub can keep removed commits reachable by their id for a while (its support can clear them on request). If that is not good enough, the alternative is a brand-new repository and address, with the old one made private; then the old address stops and U5's backup file is how the family's iPads move.

`sw-cleanup.js` and `cleanupOutdatedCaches` stay, so devices that had the old site pick up the new one on their next visit.

### P7. Done means
1. `node tools/check-private.mjs` and `node tools/check-private.mjs dist` print `ok` with the owner's list.
2. `npm run test:smoke` passes with that list present.
3. On a browser with empty storage: the menu asks who is playing; one tap; every game opens for that player; a sticker earned in any game is in that player's book; a second player's book is empty.
4. On a copy of a family iPad's storage: every sticker, charm, trophy and score is still there, under players with pictures and no names.
5. After P6's rewrite, `git log -p --all | grep -i` for each word on the owner's list returns nothing.

---

## What is still the owner's

1. **Write the private word list** (P1): first names, nicknames, the family name, the school, the street. It goes in `.private-words` on the build machine and in the `PRIVATE_WORDS` secret, and nowhere else. If a word on it is also part of the site's own web address (a GitHub username, say), leave that word off, or the address in `workers/scores` will fail the check for ever.
2. **Read the list of renames** when Opus stops after P3.
3. **Type the three names once** on each family iPad, on the grown-ups page, if you want them shown.
4. **The short name.** The heading will read "Rainbow & Sparkle's Games" while the tab and the home-screen icon still say "A&E Games". If you would rather they matched, say what the short name should be; it is one line in `src/site.js` and three icon files.

---

## Appendix A — the lighter install (U1)

**A1. `vite.config.js`**: replace the one `globPatterns` line inside `workbox` with this, and change `navigateFallbackDenylist` on line 39 to `[/\/vehicles\//]`. It assumes the vehicles game's folder is already `public/vehicles/` (P3); do that rename in the same commit, with the menu's link (`index.html:90`).

```js
        // Installed at once: the pages, the code, the fonts, the menu's pictures and the small vehicles game (about 4 MB).
        // Everything a game needs beyond that (voices, models, textures, sticker art) is kept the first time it is used, and
        // tools/offline-list.mjs writes the list a grown-up's "Keep every game for offline" switch downloads.
        globPatterns: ['*.{html,js,png}', 'assets/*.{js,css,woff2}', 'emoji/**/*.{png,webp,svg}', 'vehicles/**/*.{html,js,css,png,mp3}'],
        runtimeCaching: [
          { urlPattern: ({ url, sameOrigin }) => sameOrigin && /\/(voice|assets|art|stickers)\//.test(url.pathname), handler: 'CacheFirst',
            options: { cacheName: 'game-files', matchOptions: { ignoreVary: true }, expiration: { maxEntries: 4000, purgeOnQuotaError: true }, cacheableResponse: { statuses: [200] }, rangeRequests: true } },
        ],
```

**A2. `tools/offline-list.mjs`** (new). Run after `vite build`.

```js
// tools/offline-list.mjs — after `vite build`: writes dist/offline.json, the files the service worker does NOT install up front,
// in groups a game can ask for (src/engine/offline.js). A group is a folder under assets/ ("derby", "match", "hdr" …), the
// Puzzle Shelf art ("shelf-art", "shelf-stickers"), or the voice clips by speaker ("voice:announcer" …).
//   node tools/offline-list.mjs            writes the file and prints the groups with their sizes
import fs from 'node:fs';
import path from 'node:path';
const DIST = path.resolve(import.meta.dirname, '../dist');
const INSTALLED = ['assets', 'emoji', 'vehicles'];   // folders the service worker installs itself (vite.config.js globPatterns); assets/<folder>/ is handled above
const groups = {};
const add = (g, rel, bytes) => { (groups[g] ||= { bytes: 0, files: [] }); groups[g].bytes += bytes; groups[g].files.push(rel); };
const walk = (rel) => { for (const e of fs.readdirSync(path.join(DIST, rel), { withFileTypes: true })) { const p = rel ? `${rel}/${e.name}` : e.name; if (e.isDirectory()) walk(p); else file(p); } };
function file(p) {
  const bytes = fs.statSync(path.join(DIST, p)).size, parts = p.split('/');
  if (parts[0] === 'voice') return add(`voice:${parts[1].includes('_') ? parts[1].split('_')[0] : 'misc'}`, p, bytes);
  if (parts[0] === 'assets' && parts.length > 2) return add(parts[1], p, bytes);
  if (parts[0] === 'art') return add('shelf-art', p, bytes);
  if (parts[0] === 'stickers') return add('shelf-stickers', p, bytes);
  if (parts.length > 1 && !INSTALLED.includes(parts[0])) return add(parts[0], p, bytes);   // any other folder, under its own name
  // everything else (pages, code, fonts, the menu's pictures) is installed by the service worker itself
}
walk('');
// a speaker with only a handful of clips is not worth a group of its own: those go in voice:shared
for (const [k, g] of Object.entries(groups)) if (k.startsWith('voice:') && g.files.length < 8) { for (const f of g.files) add('voice:shared', f, 0); groups['voice:shared'].bytes += g.bytes; delete groups[k]; }
for (const g of Object.values(groups)) g.files.sort();
fs.writeFileSync(path.join(DIST, 'offline.json'), JSON.stringify({ v: 1, groups }));
const rows = Object.entries(groups).sort((a, b) => b[1].bytes - a[1].bytes);
const total = rows.reduce((s, [, g]) => s + g.bytes, 0), n = rows.reduce((s, [, g]) => s + g.files.length, 0);
console.log(rows.map(([k, g]) => `${(g.bytes / 1e6).toFixed(2).padStart(6)} MB ${String(g.files.length).padStart(5)} files  ${k}`).join('\n'));
console.log(`offline.json: ${rows.length} groups, ${n} files, ${(total / 1e6).toFixed(1)} MB kept on demand`);
```

**A3. `src/engine/offline.js`** (new).

```js
// Keeping games for offline. The service worker installs the pages, the code, the fonts and the menu's pictures. Everything
// else is kept the first time it is used (vite.config.js runtimeCaching, cache "game-files"). keep() fetches whole groups ahead
// of time: a game calls it for its own groups when it is opened, and the grown-ups page calls it for everything.
const CACHE = 'game-files';
let listP = null;
const list = () => (listP ||= fetch(new URL('./offline.json', document.baseURI)).then((r) => (r.ok ? r.json() : { groups: {} })).catch(() => ({ groups: {} })));

/** names of groups: exact ("derby") or a prefix with a star ("voice:*") */
function pick(groups, names) {
  const out = [];
  for (const [g, v] of Object.entries(groups)) if (names.some((n) => (n.endsWith('*') ? g.startsWith(n.slice(0, -1)) : g === n))) out.push(...v.files);
  return [...new Set(out)];
}
/** what a set of groups weighs, and how much of it is already on the device */
export async function status(names = ['*']) {
  if (!('caches' in globalThis)) return { files: 0, kept: 0, bytes: 0 };
  const { groups } = await list(), cache = await caches.open(CACHE), files = pick(groups, names);
  let kept = 0; for (const f of files) if (await cache.match(new URL(f, document.baseURI))) kept++;
  const bytes = Object.entries(groups).filter(([g]) => names.some((n) => (n.endsWith('*') ? g.startsWith(n.slice(0, -1)) : g === n))).reduce((s, [, v]) => s + v.bytes, 0);
  return { files: files.length, kept, bytes };
}
/** fetch what is missing, a few at a time; never throws (a file that fails is simply tried again next time) */
export async function keep(names, { onProgress = null, parallel = 4, signal = null } = {}) {
  if (!('caches' in globalThis)) return { files: 0, kept: 0, failed: 0 };
  const { groups } = await list(), cache = await caches.open(CACHE), files = pick(groups, names);
  let done = 0, failed = 0, next = 0;
  const one = async () => {
    while (next < files.length && !signal?.aborted) {
      const url = new URL(files[next++], document.baseURI);
      try { if (!(await cache.match(url))) { const r = await fetch(url, { signal }); if (r.ok) await cache.put(url, r); else failed++; } } catch { failed++; }
      done++; onProgress?.(done, files.length);
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, parallel) }, one));
  return { files: files.length, kept: done - failed, failed };
}
/** a game's own groups, quietly, when the device is idle and not on a data-saving connection */
export function keepWhenIdle(names) {
  if (navigator.connection?.saveData) return;
  const go = () => keep(names, { parallel: 2 });
  if ('requestIdleCallback' in globalThis) requestIdleCallback(go, { timeout: 8000 }); else setTimeout(go, 4000);
}
```

---

## Appendix B — `tests/smoke.spec.mjs` (U6)

It starts its own Vite server and takes several minutes for the whole site; the claw machine is the slow page. Run it before a release, and one page at a time while working (`node tests/smoke.spec.mjs shelf`).

```js
// Every page of the site, in a real browser, at tablet and phone sizes. Run: npm run test:smoke   (needs: cd tools && npm install)
// One page only: node tests/smoke.spec.mjs shelf
// A page passes when it loads with no script error, asks nothing of any other website, and does not scroll sideways. If the
// private word list is there (.private-words or PRIVATE_WORDS, see tools/check-private.mjs), no page may show one of its words
// in its title or on its opening screen.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
const ROOT = path.resolve(import.meta.dirname, '..');
const req = createRequire(path.join(ROOT, 'tools/package.json'));
const { chromium } = req('playwright');
const { createServer } = await import('vite');

async function launch() {                                                    // Playwright's Chromium, or any installed one, or Edge
  const dir = path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), '.cache'), 'ms-playwright'), tries = [{}];
  if (fs.existsSync(dir)) for (const d of fs.readdirSync(dir).sort().reverse()) for (const exe of ['chrome-headless-shell-win64/chrome-headless-shell.exe', 'chrome-win64/chrome.exe', 'chrome-linux/chrome'])
    if (/^chromium/.test(d) && fs.existsSync(path.join(dir, d, exe))) tries.push({ executablePath: path.join(dir, d, exe) });
  tries.push({ channel: 'msedge' }, { channel: 'chrome' });
  for (const t of tries) { try { return await chromium.launch(t); } catch { /* next */ } }
  throw new Error('no browser');
}
const listFile = path.join(ROOT, '.private-words');
const words = (process.env.PRIVATE_WORDS ? process.env.PRIVATE_WORDS.split(',') : fs.existsSync(listFile) ? fs.readFileSync(listFile, 'utf8').split(/\r?\n/) : []).map((w) => w.trim().toLowerCase()).filter((w) => w && !w.startsWith('#'));
const priv = words.length ? new RegExp(`(?<![a-z])(?:${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![a-z])`, 'i') : null;

// every page in the site's root, and any small game that is a folder under public/ with a page of its own
const inFolders = fs.readdirSync(path.join(ROOT, 'public'), { withFileTypes: true }).filter((e) => e.isDirectory() && fs.existsSync(path.join(ROOT, 'public', e.name, 'index.html'))).map((e) => `${e.name}/index.html`);
const only = process.argv[2];                                                // node tests/smoke.spec.mjs shelf   → only pages with "shelf" in the name
const PAGES = [...fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')), ...inFolders].filter((f) => !only || f.includes(only)).sort();
const SIZES = { tablet: { width: 1180, height: 820 }, phone: { width: 844, height: 390 }, upright: { width: 390, height: 844 } };

const server = await createServer({ root: ROOT, configFile: path.join(ROOT, 'vite.config.js'), server: { port: 5194, strictPort: false }, logLevel: 'error' });
await server.listen();
const base = server.resolvedUrls.local[0].replace(/\/$/, '');
const browser = await launch();
let checks = 0; const bad = [];
for (const [size, viewport] of Object.entries(SIZES)) {
  const ctx = await browser.newContext({ viewport, hasTouch: true, serviceWorkers: 'block' });
  for (const page of PAGES) {
    const p = await ctx.newPage(), errors = [], outside = [];
    p.on('pageerror', (e) => errors.push(String(e).slice(0, 120)));
    p.on('request', (r) => { const u = r.url(); if (!u.startsWith(base) && !/^(data|blob):/.test(u)) outside.push(u.slice(0, 80)); });
    const where = `${page} (${size})`;
    try { await p.goto(`${base}/${page}`, { waitUntil: 'domcontentloaded', timeout: 60_000 }); } catch { bad.push(`${where}: did not open in a minute`); await p.close(); continue; }
    await p.waitForTimeout(3500);
    const seen = await p.evaluate(() => ({ title: document.title, text: document.body.innerText.slice(0, 4000), labels: [...document.querySelectorAll('[aria-label]')].map((e) => e.getAttribute('aria-label')).join(' | '), wide: document.documentElement.scrollWidth > innerWidth + 2 }));
    if (errors.length) bad.push(`${where}: script error: ${errors[0]}`);
    if (outside.length) bad.push(`${where}: asked another website: ${outside[0]}`);
    if (seen.wide) bad.push(`${where}: scrolls sideways`);
    if (priv && priv.test(`${seen.title}\n${seen.text}\n${seen.labels}`)) bad.push(`${where}: shows a private word`);
    checks += priv ? 4 : 3;
    await p.close();
  }
  await ctx.close();
}
await browser.close(); await server.close();
assert.equal(bad.length, 0, `\n${bad.join('\n')}`);
console.log(`smoke ok (${PAGES.length} pages × ${Object.keys(SIZES).length} sizes, ${checks} checks${priv ? ', private words checked' : ''})`);
```

---

## Appendix C — `tools/check-private.mjs` (P1)

`.private-words` is one word or phrase per line. `node tools/check-private.mjs` checks the source and `dist`; `node tools/check-private.mjs dist` checks only the build; `--all` prints every hit instead of the first 200.

```js
// tools/check-private.mjs — nothing private in what gets published.
// The words to keep out (names, nicknames, a street, a school) are NOT in this file or anywhere in the repository. They come from
//   .private-words   one word or phrase per line, next to package.json, git-ignored; or
//   PRIVATE_WORDS    the same list separated by commas (for CI: a repository secret).
// It reads every text file that is published or pushed (source, pages, tools, tests, docs, workers, and dist if it is there),
// and the NAME of every file (a recording called hello_<name>.mp3 is a leak too). A hit prints the file and line with the word
// masked, and the run fails. With no list it says so and passes, so a clone without the list still builds.
//   node tools/check-private.mjs            everything
//   node tools/check-private.mjs dist       only the built site
//   node tools/check-private.mjs --all      every hit (the default stops printing at 200)
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const args = process.argv.slice(2), ALL = args.includes('--all'), only = args.find((a) => !a.startsWith('--'));
const listFile = path.join(ROOT, '.private-words');
const raw = (process.env.PRIVATE_WORDS ? process.env.PRIVATE_WORDS.split(',') : fs.existsSync(listFile) ? fs.readFileSync(listFile, 'utf8').split(/\r?\n/) : []);
const words = [...new Set(raw.map((w) => w.trim().toLowerCase()).filter((w) => w && !w.startsWith('#')))];
if (!words.length) { console.log('check-private: no list (.private-words or PRIVATE_WORDS), nothing checked'); process.exit(0); }

const esc = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// a word counts when it stands alone or is glued by _ - or camelCase (hello_name.mp3, nameScore); not inside a longer word
const re = new RegExp(`(?<![a-z])(?:${words.map(esc).join('|')})(?![a-z])`, 'gi');
const mask = (w) => w[0] + '*'.repeat(Math.max(2, w.length - 1));
const SKIP_DIR = new Set(['node_modules', '.git', '.cache', 'shots', 'coverage', 'raw-assets']);
const TEXT = /\.(js|mjs|cjs|ts|json|html|css|md|txt|svg|yml|yaml|toml|cmd|sh|webmanifest|xml)$/i;
const roots = only ? [only] : ['src', 'public', 'tools', 'tests', 'docs', 'workers', '.github', 'dist'];
const top = only ? [] : fs.readdirSync(ROOT).filter((f) => fs.statSync(path.join(ROOT, f)).isFile() && f !== '.private-words');

const hits = [];
const check = (rel) => {
  const base = path.basename(rel).replace(/([a-z])([A-Z])/g, '$1 $2');
  for (const m of base.matchAll(re)) hits.push(`${rel.replace(re, (w) => mask(w))}  (file name: ${mask(m[0])})`);
  if (!TEXT.test(rel)) return;
  const text = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  if (!re.test(text)) return; re.lastIndex = 0;
  text.split(/\r?\n/).forEach((line, i) => { const found = [...line.replace(/([a-z])([A-Z])/g, '$1 $2').matchAll(re)]; if (found.length) hits.push(`${rel.replace(re, (w) => mask(w))}:${i + 1}  ${[...new Set(found.map((m) => mask(m[0])))].join(', ')}`); });
};
const walk = (rel) => {
  const abs = path.join(ROOT, rel); if (!fs.existsSync(abs)) return;
  for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
    if (e.isDirectory()) { if (!SKIP_DIR.has(e.name)) { for (const m of e.name.matchAll(re)) hits.push(`${path.join(rel, e.name).replace(re, (w) => mask(w))}/  (folder name: ${mask(m[0])})`); walk(path.join(rel, e.name)); } }
    else check(path.join(rel, e.name));
  }
};
roots.forEach(walk); top.forEach(check);
if (hits.length) {
  const files = new Set(hits.map((h) => h.split(/:\d+ | {2}\(/)[0]));
  console.log((ALL ? hits : hits.slice(0, 200)).join('\n')); if (!ALL && hits.length > 200) console.log(`… and ${hits.length - 200} more (--all prints them)`);
  console.error(`\ncheck-private: ${hits.length} places in ${files.size} files still carry a private word`);
  process.exit(1);
}
console.log(`check-private ok (${words.length} words, nothing found)`);
```

---

## Appendix D — players on this device (P2)

**D1. `src/engine/players.js`** (new).

```js
// Who plays on this device. Nothing here names anyone: a new device starts with one player who has a picture and no name;
// a grown-up may type a name on the grown-ups page, and it stays in this device's storage. Every game asks this module who is
// playing instead of carrying its own list. Pure data in localStorage (no network).
const KEY = 'ae:players:v1', OLD_LEARN = 'ae:learn:v2', OLD_PICK = 'ae:stickerKid';
export const MAX_PLAYERS = 6;
export const NAME_MAX = 16;
/** pictures a player can wear (Fluent emoji, drawn by engine/fluent.js like every other emoji on the site) */
export const AVATARS = ['\u{1F984}', '\u{1F9DC}‍♀️', '⚾', '\u{1F996}', '\u{1F692}', '\u{1F436}', '\u{1F431}', '\u{1F98A}', '\u{1F438}', '\u{1F680}'];

const ls = () => { try { return globalThis.localStorage || null; } catch { return null; } };   // private mode: play on, remember nothing
const read = (k) => { try { return JSON.parse(ls()?.getItem(k) ?? 'null'); } catch { return null; } };
const played = (k) => !!k && ((k.sessions | 0) > 0 || (k.stickers?.length | 0) > 0 || Object.keys(k.items || {}).length > 0);

/** A device that played before players existed: every old profile that was actually used becomes a player, under the id its
 *  saves already use (so nothing else has to move), with a picture and NO name. Unused profiles are dropped. */
function fromOldSaves() {
  const old = read(OLD_LEARN); if (!old || typeof old !== 'object') return null;
  const ids = Object.keys(old).filter((id) => id !== 'settings' && played(old[id]));
  if (!ids.length) return null;
  let pick = null; try { pick = ls()?.getItem(OLD_PICK); } catch { /* ignore */ }
  return { v: 1, players: ids.slice(0, MAX_PLAYERS).map((id, i) => ({ id, name: '', avatar: AVATARS[i % AVATARS.length] })), active: ids.includes(pick) ? pick : ids[0] };
}

function load() {
  const s = read(KEY);
  if (s && s.v === 1 && Array.isArray(s.players) && s.players.length) {
    const players = s.players.filter((p) => p && typeof p.id === 'string').slice(0, MAX_PLAYERS).map((p) => ({ id: p.id, name: String(p.name || '').slice(0, NAME_MAX), avatar: p.avatar || AVATARS[0] }));
    if (players.length) return { v: 1, players, active: players.some((p) => p.id === s.active) ? s.active : players[0].id };
  }
  return fromOldSaves() || { v: 1, players: [{ id: 'p1', name: '', avatar: AVATARS[0] }], active: 'p1', fresh: true };
}
let state = load();
const commit = () => { const { fresh: _f, ...keep } = state; delete state.fresh; try { ls()?.setItem(KEY, JSON.stringify(keep)); } catch { /* storage full or blocked */ } };
if (!state.fresh && !read(KEY)) commit();                       // a migrated device is written once, straight away

/** true until somebody has picked a picture on this device: the menu shows "Who is playing?" first */
export const isNewDevice = () => !!state.fresh;
export const players = () => state.players.map((p) => ({ ...p }));
export const activeId = () => state.active;
export const active = () => ({ ...state.players.find((p) => p.id === state.active) });
export const playerById = (id) => { const p = state.players.find((x) => x.id === id); return p ? { ...p } : null; };
/** what to show under a picture: the typed name, or nothing (never a made-up name) */
export const label = (p) => p?.name || '';

export function setActive(id) { if (!state.players.some((p) => p.id === id)) return false; state.active = id; commit(); return true; }
/** the first tap on a new device ("Who is playing?"): give player one a picture */
export function start(avatar) { state.players[0].avatar = AVATARS.includes(avatar) ? avatar : state.players[0].avatar; commit(); return state.players[0].id; }
export function addPlayer(avatar) {
  if (state.players.length >= MAX_PLAYERS) return null;
  let n = state.players.length + 1; while (state.players.some((p) => p.id === `p${n}`)) n++;
  const free = AVATARS.find((a) => !state.players.some((p) => p.avatar === a)) || AVATARS[0];
  state.players.push({ id: `p${n}`, name: '', avatar: AVATARS.includes(avatar) ? avatar : free }); commit();
  return `p${n}`;
}
export function rename(id, name) { const p = state.players.find((x) => x.id === id); if (!p) return false; p.name = String(name ?? '').replace(/\s+/g, ' ').trim().slice(0, NAME_MAX); commit(); return true; }
export function setAvatar(id, avatar) { const p = state.players.find((x) => x.id === id); if (!p || !AVATARS.includes(avatar)) return false; p.avatar = avatar; commit(); return true; }
/** never the last player; the caller also clears that player's saves (profile.resetKid and the games' own keys) */
export function removePlayer(id) {
  if (state.players.length <= 1 || !state.players.some((p) => p.id === id)) return false;
  state.players = state.players.filter((p) => p.id !== id);
  if (state.active === id) state.active = state.players[0].id;
  commit(); return true;
}
/** a storage key that belongs to one player: player one keeps the old key, so a device's existing saves stay where they are */
export const keyFor = (base, id = state.active) => (id === state.players[0].id ? base : `${base}:${id}`);
```

**D2. `tests/players.test.js`** (new). Add `node tests/players.test.js` to `npm test`. The ids in case 2 are made up; the module never knows a real one.

```js
// The players on a device: a fresh device, a device with old saves, adding, naming and removing. Run: node tests/players.test.js
import assert from 'node:assert/strict';
const mem = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), _m: m }; };
let n = 0;
const boot = async (seed = {}) => { const s = mem(); for (const [k, v] of Object.entries(seed)) s.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); globalThis.localStorage = s; return { P: await import(`../src/engine/players.js?run=${++n}`), s }; };
const profile = (extra = {}) => ({ reading: { level: 0, hist: [] }, math: { level: 0, hist: [] }, items: {}, stickers: [], sessions: 0, lastPlayed: 0, ...extra });

// 1. a new device: one player, a picture, no name, and nothing written until somebody picks
{
  const { P, s } = await boot();
  assert.equal(P.isNewDevice(), true);
  assert.equal(P.players().length, 1); assert.equal(P.players()[0].name, ''); assert.equal(P.activeId(), 'p1');
  assert.equal(s.getItem('ae:players:v1'), null);
  P.start(P.AVATARS[3]);
  assert.equal(P.isNewDevice(), false); assert.equal(P.active().avatar, P.AVATARS[3]);
  assert.equal(JSON.parse(s.getItem('ae:players:v1')).players.length, 1);
}
// 2. a device with old saves: the profiles that were played become players under their old ids, with no names; unused ones go
{
  const old = { kidone: profile({ sessions: 4, stickers: ['castle-crown'] }), kidtwo: profile({ items: { 'snd:m': { box: 1 } } }), kidthree: profile(), settings: { on: true } };
  const { P, s } = await boot({ 'ae:learn:v2': old, 'ae:stickerKid': 'kidtwo' });
  assert.equal(P.isNewDevice(), false);
  assert.deepEqual(P.players().map((p) => p.id), ['kidone', 'kidtwo']);
  assert.ok(P.players().every((p) => p.name === ''), 'migrated players have no names');
  assert.equal(new Set(P.players().map((p) => p.avatar)).size, 2);
  assert.equal(P.activeId(), 'kidtwo');
  assert.deepEqual(JSON.parse(s.getItem('ae:learn:v2')), old, 'the old saves are not touched');
  assert.ok(s.getItem('ae:players:v1'), 'written once on migration');
  // player one keeps the games' old keys; the others get their own
  assert.equal(P.keyFor('sm.v1', 'kidone'), 'sm.v1'); assert.equal(P.keyFor('sm.v1', 'kidtwo'), 'sm.v1:kidtwo');
}
// 3. old saves that nobody ever played are not a reason to make players
{
  const { P } = await boot({ 'ae:learn:v2': { a: profile(), b: profile(), settings: {} } });
  assert.equal(P.isNewDevice(), true); assert.deepEqual(P.players().map((p) => p.id), ['p1']);
}
// 4. adding, naming, switching, removing
{
  const { P, s } = await boot(); P.start(P.AVATARS[0]);
  const ids = [P.activeId()]; for (let i = 0; i < 10; i++) { const id = P.addPlayer(); if (id) ids.push(id); }
  assert.equal(P.players().length, P.MAX_PLAYERS); assert.equal(new Set(ids).size, P.MAX_PLAYERS);
  assert.equal(new Set(P.players().map((p) => p.avatar)).size, P.MAX_PLAYERS, 'each new player gets a picture nobody has');
  assert.equal(P.rename('p2', '   A   very long name that will not fit at all  '), true);
  assert.equal(P.playerById('p2').name.length <= P.NAME_MAX, true); assert.equal(P.label(P.playerById('p3')), '');
  assert.equal(P.setActive('nope'), false); assert.equal(P.setActive('p3'), true); assert.equal(P.activeId(), 'p3');
  assert.equal(P.removePlayer('p3'), true); assert.equal(P.activeId(), 'p1');
  for (const id of ids.slice(1)) P.removePlayer(id);
  assert.equal(P.players().length, 1); assert.equal(P.removePlayer(P.players()[0].id), false, 'never the last player');
  const again = (await import(`../src/engine/players.js?run=${++n}`));                 // the same storage, read again
  assert.deepEqual(again.players(), P.players());
  assert.ok(s.getItem('ae:players:v1'));
}
// 5. damaged or blocked storage: play on with one player
{
  globalThis.localStorage = { getItem: () => '{not json', setItem: () => { throw new Error('full'); }, removeItem() {} };
  const P = await import(`../src/engine/players.js?run=${++n}`);
  assert.equal(P.players().length, 1); P.start(P.AVATARS[1]); assert.equal(P.addPlayer() !== null, true);
}
console.log('players ok');
```
