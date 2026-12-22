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
- each one is based on a real animal from one of **three home regions**: Cornwall, Manchester, and Fleetwood/Blackpool (see section 3b)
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

**UI (rebranded to a cartoon adventure style, Dec 2026):**
- the player is a monster explorer on an expedition across the three regions, with Snatchdaw as guide
- a parchment-map background with faint contour lines; chunky rounded cartoon type (Lilita One) for headings and buttons, rounded Nunito for text
- glossy, bouncy cartoon buttons and a bottom navigation bar (Home, Packs, Play, Swap, Binder)
- pack reveals are "discovery moments": a soft glow, spotlight beams, sparkles drifting up, a medal and a ribbon banner ("Rare Find!", "Holo Treasure!", "Legendary Find!", "Secret Discovery!", "Shiny Discovery!"). No comic-book sound-effect words, halftones or spinning rays.
- the doodle monsters and the cards keep their hand-drawn, margin-doodle look
- **Home Screen:** Snatchdaw welcomes the player (a 4-step intro the first time, then greetings and tips that react to what's waiting), an Add to Home Screen shortcut (Chrome's real install prompt on Android; illustrated steps on iPhone), the free daily pack, four big ways in, and an expedition map showing progress per region

---

## 3. Elements (our own set of 8)

Blaze, Splash, Sprout, Zap, Frost, Rock, Gust, Spook.

- Each element has a colour family, an icon and a doodled background texture for its card.
- **The element chart (Dec 2026, replaced the old wheel, which players found confusing):** common-sense matchups. Every element beats exactly two and is beaten by exactly two.
  - 🔥 Blaze burns Sprout, melts Frost
  - 💧 Splash puts out Blaze, wears down Rock
  - 🌱 Sprout drinks up Splash, cracks Rock
  - 🪨 Rock grounds Zap, smashes Frost
  - ⚡ Zap shocks Splash, strikes Gust
  - 🌀 Gust blows out Blaze, blows away Spook
  - ❄️ Frost nips Sprout, freezes Gust
  - 👻 Spook scares Spook (it takes a ghost to catch a ghost), haunts Zap
- Used by Element Dash and Element Showdown. The chart is on the Games screen ("Element chart" button), in the Element Dash intro, and every card's Inspect panel shows *Strong vs* and *Weak vs*.

---

## 3b. Regions: where the monsters live

The players live in Manchester and Fleetwood/Blackpool and holiday in Cornwall, so every monster is based on an animal from one of those three places. Local in-jokes in names and flavour text are encouraged.

Each region is a binder section with its own pack design. The elements are spread across all three regions.

**🌊 Cornwall:** coast, cliffs, moors and harbours.
- **Jackdaw: the flagship monster.** Card **No. 001**, the first in the binder. It gets the best Holo and Red Pen secret art in the set and appears on the title screen and the pack art. Jackdaws in Cornwall are cheeky, clever, pale-eyed and always nicking chips, so lean into that.
- **Other animals:**
  - birds: chough (the red-billed Cornish crow), puffin, gannet, cormorant
  - sea creatures: grey seal, basking shark, common dolphin, mackerel, pilchard (sardine), cuttlefish, spider crab, lobster, rockpool anemone, compass jellyfish
  - land animals: adder, slow worm, badger, Exmoor-style moor pony, rabbit on the cliffs

**🐝 Manchester:** city, canals, rain and parks.
- **Worker bee: the city's symbol.** It should be the region's flagship holo.
- **Other animals:**
  - birds: feral pigeon, canal heron, magpie, peregrine falcon (they nest on city buildings), mallard on the canal, crow
  - mammals: urban fox, grey squirrel, rat, canal-boat cat, pipistrelle bat
  - small creatures: garden slug (it's always raining), moth, spider in the bath, ladybird
- **Local jokes:** the rain, trams, a "brew", "our kid", the canals, and red-brick mills.

**🎢 Fleetwood / Blackpool:** promenade, piers, sands and the Fylde.
- **Starling: the region's flagship holo.** Murmurations over the piers are famous, so the card could show the starling as a swirling flock-shaped monster.
- **Other animals:**
  - seaside staples: beach donkey, herring gull (the chip thief), oystercatcher, eider duck
  - the Fylde: pink-footed goose (huge flocks), natterjack toad (Fylde dunes)
  - the shore: brown shrimp (the famous bay shrimps), cockle, shore crab, mussel, lugworm, moon jellyfish, harbour seal
- **Local jokes:** the Tower, illuminations, rock (the sweet), the trams, the tide going out miles, Fleetwood's fishing harbour and the ferry.

Every monster is still an **original doodle**: the real animal plus an element twist plus a joke. For example:
- a herring gull with a Blaze chip-shop fryer belly
- a Zap pigeon that rides the tram roof
- a Frost slug that only comes out in drizzle
- a Spook jackdaw that collects shiny keys

---

## 4. Cards and rarity

**Set 1:** 120 monsters: 40 per region and 15 per element. **Launch with 60** (20 per region) so it's playable fast, then add the rest in updates.

| Rarity | Pull feel | Look |
|---|---|---|
| Common | Most of a pack | Flat pastel card |
| Uncommon | 1–2 per pack | Pastel card with doodled pattern |
| Rare | About 1 in 3 packs | Glitter-ink outline, sparkle stamps |
| **Holo Rare** | About 1 in 10 packs | Holo mosaic background, the showpiece |
| Full Art | Rare | The doodle fills the whole card, off the frame |
| Secret: "Red Pen" | Very rare | Redrawn by the teacher's red pen, gold stamp, numbered beyond the set (121+) |

- **Variants:** any monster can also appear as a **Shiny** (an alternate palette) at very low odds. Shinies get their own binder slot under the main slot.
- **Specials (121–132):** 3 Red Pens (Snatchdaw, The Grafter, Swirly Shirley) and 9 Full Arts: Huff 'n' Puffin, Deep Fry Guy, Bin Raider, plus six added in Dec 2026 (two per region): Pinchy McCrabface "Shallows Shindig" (127), Eight Frights "Midnight Pasty Heist" (128), Sparky Coo "Free Ride to Piccadilly" (129), Pebbledash "Lights Out in Stockport" (130), Hee-Haw Haw "Seaside Rock Star" (131), Over the Moon "Miles From Shore" (132). Each is a whole new scene for a monster that already has a normal card. The 6% Full Art hit chance is shared across all nine.
- **Card backgrounds (Dec 2026):** Commons and Uncommons sit on a backdrop for their element (Blaze volcano evening, Splash sunlit shallows, Sprout garden meadow, Rock crystal cave, Zap stormy field, Gust blustery hilltop, Frost frozen pond, Spook moonlit mist), drawn quiet in the middle so any monster reads on top. Shinies keep the pearl foil and Red Pens the lined paper. Every card body also has a faint swirly speckled foil texture.
- **Duplicates** go to a swap pile, which feeds the Swap Shop.
- **Packs (Dec 2026):** region packs were removed. There are two boosters: the **Set 1 Booster** (the 120 Set 1 monsters plus Holos, Full Arts and Red Pens, with Shinies) and the **Set 2 Booster** (four stage 2 evolutions plus a last card that is a Holo printing 12% of the time, a stage 3 30% of the time, else another stage 2). The Swap Shop deals (Holo Hunter, Shiny Tin) are unchanged and use the Set 1 pool.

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
2. **Peek Pairs** (45 s), which replaced solo Snap! in December 2026:
   - A memory game. Each board is dealt face up for a 1.6 s peek, then flips face down. Flip two at a time to find pairs.
   - A pair scores 20, plus 5 per pair in a row (up to +30). Clearing the board scores 50 + 10 per board and deals a bigger one (6, then 8, then 10 pairs).
   - **Snap! (2-player only now)** on one phone: each player gets a SNAP button at their end of the screen, phone flat on the table. First to slam wins the pile. Best of 5 piles. Both players earn tokens, and the winner gets a bonus.
3. **Element Dash** (30 s):
   - A monster charges in. Tap the element that beats it (one of 3 buttons) before it reaches you.
   - The timer shrinks with every correct answer. 3 lives.
   - Teaches the element chart; a wrong answer shows the rule ("Zap strikes Gust!").
4. **Scratch Card** (10 s, once per day):
   - Scratch three panels with your finger. Match 3 to win a pack, and every scratch pays some tokens.
   - A quick daily hit of excitement.

**Later candidates:**
- **Whack-a-Doodle:** monsters pop out of pencil pots; tap fast, avoid the teacher.
- **Doodle Pairs:** a fast memory grid against the clock.
- **Trace Race:** trace a monster's outline quickly and accurately.

**2-player games on one phone (as built):** phone flat on the table, each player's half faces them.
- **Snap! Face-off:** first to slam a match wins the pile; first to 3.
- **Quick Draw:** wait for Snatchdaw's sign to say DRAW!, fastest finger wins; tapping early or on a trick word ("DRAGON!", "DRIZZLE!") gives the point away; first to 3.
- **Monster Tug of War:** tap like mad to drag the flag over your line; best of 3.
- **Element Showdown:** race to tap an element that beats the monster; a wrong tap locks you out for the round; first to 5.

**Also:** high scores per game, a daily seeded challenge (same game and seed for everyone) with a share grid, and streak bonuses.

**Balance:** mini-games sit next to the collection, never above it. The aim is "one more go", then rip a pack.

**Token payouts (as built, `src/engine/economy.ts`):** 100 tokens = 1 pack. An ordinary round pays about half a pack and a great round about a whole pack. Catch: 10 + score × 0.12. Peek Pairs: 10 + score × 0.16, capped at 120. Element Dash: 10 + score × 0.18. 2-player Snap!: 75 if player 1 (the phone's owner) wins, else 50. Scratch Card: 10 per panel, plus a whole pack for a match of 3 (about 1 in 3). Plus 3 welcome packs and a free daily pack.

## 7. Binder (the album)

- **As built: a book you flick through.** It opens on its cover (colour, title, trophy stickers, stats); after that, one 9-pocket sleeve per page. Drag a page and it follows your finger, curling over at the rings with shading; let go and it turns, or falls back if it wasn't dragged far. Arrow buttons and arrow keys turn pages too, with a page-turn sound. Coloured divider tabs on the right jump to Cornwall, Manchester, Fleetwood & Blackpool and the Specials. Only the visible pages are drawn.
- A ring binder of 9-pocket pages, grouped by region (originally planned by element). Empty pockets show a faint pencil outline and the number.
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
- **As built (milestone 4):** the Swap tab. Codes are Crockford base32 (no I/L/O/U) in groups of four with a checksum, so typos are caught; every code also shows as a QR code, and the other phone can scan it with the camera. Giving takes the cards out of your binder and puts them on hold in *Pending trades*; the receiver's phone adds them and shows a short confirm code; typing that on the giver's phone clears the hold. A code works once per phone. An unconfirmed offer can be cancelled to get the cards back (with a warning, since that would duplicate them if the other phone already took them). Cards are identified by set number plus holo/shiny flags, so codes keep working across updates.
- **Friends (Maizy's idea):** the top of the Swap tab. You make a friend card (a name of up to 14 letters and a monster from your binder), then each of you scans the other's friend card QR code. There's no server: the card holds your name, monster, a random player id and a snapshot of your album (which cards you own, and which you have spares of, squashed so a new album gives a short code). Scanning a friend again refreshes their snapshot. Each friend shows "N spares you need, M they need". Their page lists both, has a *Give them to {name}* button that opens Give with those cards already picked, and has their album as the same flip-through book, where their spares you're missing carry a *You need!* tag. In your own binder, an empty pocket shows *{name} has a spare* when a friend can fill it.

## 9. Economy and meta

- **Free daily pack.**
- **Swap Shop**, reused from PackDraft: trade spare duplicates for packs with a guaranteed rarity. As built: 4 spares → a Booster, 12 → a pack with a Holo or better, 20 → a Shiny Tin (guaranteed Shiny). Spares are taken commons first and you always keep one of each card.
- **Trophies**, reused from PackDraft: first holo, a full element page, 10 shinies, a perfect Pencil Case Catch, and so on. As built: 22 trophies (first pack, Snatchdaw, first Holo/Full Art/Shiny/Red Pen, all Red Pens, 10/30/60 cards, each region complete, trades, Swap Shop, 25 packs, and one per mini-game). Each pays 1–3 packs, adds a sticker to the binder cover, and some unlock a cover title (Cornish Legend, Proper Mancunian, Prom Royalty, Teacher's Pet...). The cover colour and title can be changed.
- No real money, ads or accounts. Everything is saved locally with versioned saves.

---

- **Daily challenge (Dec 2026):** one small goal a day, picked from the date so both phones get the same one (never the same kind two days running). Examples: score 250 in Peek Pairs, pull 2 Splash cards, find 2 new cards, play a 2-player game, a ×4 combo in Catch. It shows on Home and Games with a progress bar; a pop-up appears when it's done. Claiming pays 50 tokens, and every 3rd day in a row also pays a whole pack (the streak resets if you miss a day).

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

**Status (Dec 2026):** milestones 1–5 are built and released: all 120 Set 1 monsters (40 per region, 15 per element), unique scene art for every Rare, Holo, Full Art and Red Pen card, shinies, region packs, five mini-games, trading, Swap Shop, trophies and the binder cover. Since then: the rebrand, the Home Screen, 2-player games, the flip-through binder and friends (section 8). Next candidates: the cartoon adventure rebrand and the Doodle Duel battle mode (both in section 12).

**Urgent:** the players are on holiday in Cornwall **right now**, so get a playable build onto their phones as fast as possible, then improve it daily. Every milestone must end with a release to GitHub Pages they can play.

1. **Playable fast (first priority, aim for the first day):**
   - the doodle engine (SVG parts and wobble filter)
   - the first ~20 monsters, Jackdaw included
   - cards in every rarity, including the holo mosaic
   - pack opening with the reveal flow
   - the binder
   - Pencil Case Catch and 2-player Snap! to earn packs
   - offline PWA
2. **Fill out the set:** the launch 60 monsters (20 per region) with names and flavour text, region packs, shinies and Red Pen secrets.
3. **More games:** Element Dash and Scratch Card, plus token economy tuning.
4. **Two players and meta:** trade codes, binder compare, daily pack, Swap Shop, trophies, binder cover.
5. **Complete Set 1 and polish:** the full 120, sounds, juice pass, onboarding, performance.

---

## 11b. Set 2: Evolutions (pilot built Dec 2026)

- **The plan:** at least three quarters of each region's monsters (about 30 per region) get a bolder, more stylised **stage 2**; fan favourites (Snatchdaw, Bin Raider…) also get an extravagant **stage 3**. Wacky and powerful-looking is the brief, but always original and clearly the same character.
- **How you get them:** evolve in the binder. Tap a monster you own → *Evolves into ???* → power it up with **spare cards of the same element** (5 for stage 2, 8 for stage 3). You keep the monster you evolved from. Evolutions also come in the Set 2 Booster (see section 4).
- **Rarity roll:** stage 2 cards are Uncommons (the new drawing on its element backdrop), stage 3 cards are Rares with their own scene. Every evolution also has a **Holo printing**: evolving gives the Holo 15% of the time at stage 2 and 30% at stage 3.
- **Numbering:** evolutions are numbered EVO 01+ (set numbers 201+), with their own *Evolved* binder section. Friend and binder codes carry a 2-byte stamp of the card list instead of a card count, so the set can grow past 255 cards.
- **Status (Dec 2026):** Set 2 is complete with 116 evolutions (EVO 01–116): about 30 per region (Cornwall 10 three-stage lines, Manchester 10, Fylde 6, the rest stage 2s), each drawn then reviewed (Cornwall and Manchester also had a polish pass by fresh helpers). Chip Tyrant was rebuilt using a Google Flow reference image for clearer anatomy.
- **Pilot (6 designs):** Snatchdaw → Grabdaw (master thief) → Chip Tyrant (Jackdaw King, scene "The Throne of Trays"); Bin Raider → Bin Baron → Wheelie Warlord (scene "Midnight Bin Run"); Sparky Coo → Thunder Coo; Pinchy McCrabface → Crabmageddon.

## 11c. Set 2 specials and the Legends (Dec 2026)

- **Blue Pen secrets:** Set 2's secrets are redrawn by the teacher in blue biro (Set 1 keeps the red pen): Chip Tyrant, Wheelie Warlord, Murmuration Max. **Full Arts:** 12 (four per region). Set 2 Booster hit odds: Blue Pen 2.5%, Full Art 6%, Holo 12%, stage 3 30%, else a stage 2.
- **The Legends: "The Torn Page".** The first kid to ever doodle drew one enormous monster across a whole page; the teacher tore it in three and threw it out of the window; each piece came alive in a region. **Kernowyrm** (Cornwall, the head), **Millstorm** (Manchester, the heart), **Lumenwing** (Fylde, the wings); all three together give **The First Doodle**. New rarity *Legendary* (gold frame, full-art layout). Earned, never pulled: own 25 of a region's 40 Set 1 cards to wake its Legendary Encounter (Play → Legends), a boss battle where you counter its element attacks: 10 hits wins, 3 misses and it escapes. Snatchdaw drops cryptic hints on the Home Screen without naming them.

## 12. Open questions

- **Doodle Duel battle mode (on hold, possible later update):** a *light* battle mode, not a full deck-building battle game. Each player picks 3 monsters from their binder; each card gets one joke attack named in its flavour (e.g. Snatchdaw's *Chip Snatch*). The element chart decides most fights so team choice beats owning rares; rarity adds only a small bonus and shinies are cosmetic. 2-minute best-of-3 rounds, pass-and-play on one phone or vs the computer for tokens. Use our own names and rules (no terms or look lifted from any existing battle game). Best after trade codes, and a good fit alongside the rebrand. Not started: the user said hold off for now.
- **Rebrand to a cartoon adventure style (done Dec 2026, see section 2):** the user wants to move away from the comic-book look inherited from PackDraft: the "KA-POW!/RIIIP!" sound-effect words, halftone dots, spinning sunburst rays and comic stingers in the pack reveal. Replace them with a cartoon adventure feel (think treasure maps, expeditions, field journals, discovery moments), restyling the pack reveal, rarity tells, buttons and screens to match. The doodle monsters and the card art stay. To be scoped and confirmed with the user before starting; do it as its own milestone.

- **Final name:** not decided. Use *Margin Monsters* as the working title in code and UI so it's easy to rename later (one constant). Shortlist: *Margin Monsters*, *Biro Beasts*, *Scribblings*, *Inkimals*, *Sketchlings*.
- **Set size:** 120 total, launching with 60.
