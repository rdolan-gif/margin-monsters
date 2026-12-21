# Monster card collecting game: design doc (working title: MARGIN MONSTERS)

A phone-first trading card **collecting** game. Play quick, silly mini-games to earn packs, rip them open, and fill your binder with original, hand-doodled elemental animal monsters. There's no battling deck game: the whole joy is the collecting, the reveals and completing the binder.

**Theme:** these are the monsters a bored kid doodles in the margins of a school exercise book. That makes the scrappy hand-drawn look part of the story, and it gives us a natural world for screens, packs and jokes: exercise books, pencil cases, biros, highlighters, the teacher's red pen and detention.

Built on PackDraft's proven collection mechanics: pack opening, rarity reveals, the binder (PackDraft's sticker album), the Swap Shop, trophies, sound effects and the daily challenge. The new session has read access to the PackDraft repo to reuse code and patterns.

---

## 1. Pillars

1. **Ripping packs is the best moment in the game.** Tension, a flip-by-flip reveal, a rarity stinger, confetti, shine.
2. **Silly and punchy.** Joke names, wobbly doodles, bright pastel cards. It should make people laugh and screenshot.
3. **Always something to chase.** A missing slot, a holo variant, a secret rare, a set bonus.
4. **Short mini-games, big rewards.** Every mini-game round takes 30–90 seconds and always earns progress.

---

## 2. Art direction

**Style reference:** hand-drawn doodle cards. Thick, wobbly black ink outlines, flat pastel fills, minimal detail and deliberately goofy anatomy. Funny names and solid pastel card backgrounds. The rare cards are the showpieces, with a **shimmering holo mosaic background** behind the doodle.

We take the *feel* (doodle linework, pastel colours, joke names, holo rares). We create our own monsters, card layout, logo and name. No monster may be a doodle of a creature from an existing franchise: every one is an original design based on a real animal plus an element.

**The monsters:**
- each one is based on a real animal, from the everyday (cat, frog, pigeon, snail) to the odd (axolotl, tapir, blobfish, mantis shrimp)
- plus an element twist, such as a toad with a lava backpack, a pigeon made of storm cloud, or a sleepy sloth with an icicle beard
- one-line joke names and a one-line flavour text, for example *"Gym Rat: has never skipped leg day. Has never had a leg day."*

**Drawing them:**
- **Doodles drawn in code (SVG)**, built from a parts library: body shapes, heads, ears, eyes, mouths, limbs, tails and element add-ons. This follows the PackDraft portrait approach.
- **A wobble filter makes the lines look hand-drawn**: the SVG is distorted slightly (`feTurbulence` + `feDisplacementMap`) with a seed per monster. On top of that come uneven stroke widths, flat pastel fills, a blush on the cheeks and a few scribble shading marks.
- **Each monster is authored as a recipe** of parts, colours, pose and quirks, so each one has a personality rather than being random.
- Hand-drawn or AI-made art can replace any monster later, card by card, without changing the game.

**Card layout (our own):**
- slightly rounded corners and a pastel colour fill based on the element
- name in a scrawled handwriting font
- the monster big in the middle
- element icon, rarity mark and set number (e.g. `042/120`)
- flavour text on the back or on inspection
- the rare art uses PackDraft's holo, foil and shine CSS techniques, retuned to a mosaic shimmer that moves with tilt

**UI:**
- exercise-book paper with ruled lines and margins
- pencil-case tabs for navigation
- highlighter accents, sticky tape and doodled arrows

---

## 3. Elements (our own set of 8)

Blaze, Splash, Sprout, Zap, Frost, Rock, Gust, Spook.

- Each element has a colour family, an icon and a doodled background texture for its card.
- The element wheel is used only by the "Element Clash" mini-game: each element beats two others and loses to two.

---

## 4. Cards and rarity

**Set 1:** 120 monsters, 15 per element.

| Rarity | Pull feel | Look |
|---|---|---|
| Common | Most of a pack | Flat pastel card |
| Uncommon | 1–2 per pack | Pastel card with doodled pattern |
| Rare | About 1 in 3 packs | Glitter-ink outline, sparkle stamps |
| **Holo Rare** | About 1 in 10 packs | Holo mosaic background, the showpiece |
| Full Art | Rare | The doodle fills the whole card, off the frame |
| Secret: "Red Pen" | Very rare | Redrawn by the teacher's red pen, gold stamp, numbered beyond the set (121+) |

- **Variants:** any monster can also appear as a **Shiny** (an alternate palette) at very low odds. Shinies get their own binder slot under the main slot.
- **Duplicates** go to a swap pile, which feeds the Swap Shop.

---

**Seaside promo set:** a small bonus set of seaside monsters, such as a chip-stealing seagull, a crab in a bucket hat, a surfing seal and a pasty-hoarding badger. They're earned from a "Beach Day" event, a nod to playing it on a seaside holiday.

---

## 5. Packs

- **5 cards per pack:** at least 1 Uncommon, plus a guaranteed "hit slot" that rolls Rare or better.
- **Pack types:**
  - the Standard booster
  - element packs (half the cards from one element)
  - a premium "Shiny Tin" earned from big achievements
- **Opening flow:** reused and re-skinned from PackDraft.
  - Tear the wrapper along a perforated line with a swipe.
  - Fan the cards out face down and tap to flip each one, or use "flip all".
  - Rares and up get a build-up: card shake, a comic burst, a stinger sound, confetti.
  - NEW! and GOT GOT tags on each card.

---

## 6. Mini-games (how you earn packs)

Every mini-game is **quick, snappy and exciting**: rounds of 20–40 seconds, instant restart, big feedback on every hit (screen shake, pops, combo counters, rising pitch on streaks), and a reward screen that fills a pack-token meter. Each round pays **pack tokens** on a sliding scale by score. Every round gives something, and a great round gives a lot.

**Launch with 4:**
1. **Pencil Case Catch** (30 s):
   - Monsters tumble down the page. Drag the pencil case to catch them and dodge the ink blots.
   - Catching the same element in a row builds a combo multiplier.
   - Golden monsters are worth 5×.
   - The speed ramps up throughout the round.
2. **Snap!** (20 s per round):
   - Cards flip onto a pile at speed. Slam SNAP the instant two in a row match: same monster for big points, same element for small points. A wrong snap costs a life.
   - **2-player on one phone:** each player gets a SNAP button at their end of the screen, phone flat on the table. First to slam wins the pile. Best of 5 piles. Both players earn tokens, and the winner gets a bonus.
3. **Element Dash** (30 s):
   - A monster charges in. Tap the element that beats it (one of 3 buttons) before it reaches you.
   - The timer shrinks with every correct answer. 3 lives.
   - Teaches the element wheel without ever explaining it.
4. **Scratch Card** (10 s, once per day):
   - Scratch three panels with your finger. Match 3 to win a pack, and every scratch pays some tokens.
   - A quick daily hit of excitement.

**Later candidates:**
- **Whack-a-Doodle:** monsters pop out of pencil pots; tap fast, avoid the teacher.
- **Doodle Pairs:** a fast memory grid against the clock.
- **Trace Race:** trace a monster's outline quickly and accurately.

**Also:** high scores per game, a daily seeded challenge (same game and seed for everyone) with a share grid, and streak bonuses.

**Balance:** mini-games sit next to the collection, never above it. The aim is "one more go", then rip a pack.

## 7. Binder (the album)

- A ring binder of 9-pocket pages, grouped by element. Empty pockets show a faint pencil outline and the number.
- Filled pockets show the card. Tap to inspect it big, with a tilt shine, flavour text, rarity and how many you own.
- **Page and element completion bonuses:** a free pack, a binder sticker, and a title for the cover.
- **Completion tracker:** overall %, per element, holo count, shinies found.
- **Binder cover customisation:** stickers and doodles unlocked by achievements.

---

## 8. Two players (for playing together on holiday)

The game is mainly for two siblings playing side by side on two phones.
- **Snap! head-to-head** on one phone (above).
- **Trade codes:** offline trading between two phones, with no server.
  - Pick cards to give, and the game shows a short code or a QR code.
  - The other phone enters or scans it to receive the cards; the sender's copies are removed.
  - A confirm code sent back completes the swap, so cards aren't duplicated by accident.
- **Binder compare:** show a "what I've got that you haven't" list, again via a code.

## 9. Economy and meta

- **Free daily pack.**
- **Swap Shop**, reused from PackDraft: trade spare duplicates for packs with a guaranteed rarity.
- **Trophies**, reused from PackDraft: first holo, a full element page, 10 shinies, a perfect Pencil Case Catch, and so on.
- No real money, ads or accounts. Everything is saved locally with versioned saves.

---

## 10. Tech

- **Stack:** Vite + React + TypeScript + Tailwind, the same as PackDraft. SVG for the monsters, CSS for the card effects, Web Audio sound effects.
- **Works offline:** a PWA with a service worker. Once loaded, it plays with no signal (holiday Wi-Fi and coastal signal are patchy). It can be added to the home screen to feel like an app.
- **Platform:** phone portrait first. Deploy to GitHub Pages; a single-file preview build for Artifacts.
- **Workflow:** work on `dev`; push to `main` only when the user says "release".

**Reuse from PackDraft**, by reading its repo. Adapt, don't depend on it:
- pack opening flow and animations (`PackOpener`, `ComicTell`)
- card CSS effects (`tradingCard.css` foil and holo)
- album/binder logic (`stickerBook`), Swap Shop, achievements, daily seeding
- sound effects (`soundEffects`) and confetti (`fx`)
- PackDraft's procedural SVG portrait approach (`PlayerCaricature`), as the model for the doodle parts library

---

## 11. Build plan

1. **Doodle engine and card:**
   - the SVG parts library and wobble filter
   - 8 sample monsters, one per element
   - card layout for every rarity, including the holo mosaic
   - a gallery page to review the art
   - *The art must make people smile before anything else is built.*
2. **Pack opening and binder:** packs with rarity odds, the reveal flow, the binder with pages and completion.
3. **Set 1 content:** all 120 monsters (recipes, names, flavour text), shinies and secret rares.
4. **Mini-games:** Pencil Case Catch, Snap! (including 2-player), Element Dash and Scratch Card, plus the token economy.
5. **Two players and meta:** trade codes, binder compare, daily pack, Swap Shop, trophies, daily challenge with share grid, binder cover.
6. **Polish:** sounds, juice pass, onboarding, performance on phones, offline PWA and home-screen install.

---

## 12. Open questions

- **Final name:** not decided. Use *Margin Monsters* as the working title in code and UI so it's easy to rename later (one constant). Shortlist: *Margin Monsters*, *Biro Beasts*, *Scribblings*, *Inkimals*, *Sketchlings*.
- **Set size:** 120 suggested; it could launch with 60 and grow.
