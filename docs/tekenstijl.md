# Tekenstijl: word pictures

Every word gets an original flat-vector picture that looks as if it came out of the same box as the cast (Bram, Amina, Henk, Jada; `src/components/Characters.tsx`). Build pictures from the blocks in `src/pictures/kit.tsx` and the work gear in `src/pictures/gear.tsx` wherever possible. Check them on the review page `/?shot=pictures` (dev server), in light and dark mode.

## Style B "Volwassener" (2 December 2026)

The owner found the pictures too cartoony. A style study compared three directions (now, "Strakker",
"Volwassener"); the owner chose **B · Volwassener**. The goal is **recognisability**: a learner must see
at once, also at 48 px, *which* object or action a picture shows (a helmet, not a cap; work gloves, not
oven mitts; a forklift, not a toy truck; lifting, not carrying). So:

- **De-puffed shapes**: corner radius 1–2 (a little more only where the real thing is round), no pill
  shapes (no `rx` of half the height on a bar, a finger or a brim). Realistic proportions.
- **Slightly calmer colours**: the same families as before, a little less saturated (the palette below).
- **The detail that identifies the thing, nothing that only decorates.** Ask "what tells this apart
  from its look-alike?" and draw that: the harness and ratchet under a hard hat, the grip coating on a
  glove's palm, the steel toe cap and thick sole of a safety boot, the silver bands and ID holder of a
  hi-vis vest, the mast chain and counterweight of a forklift, bent knees and a straight back for
  lifting. Leave out what the eye does not need to name it (logos, stitching everywhere, texture).

Rolled out in steps: first the palette and the shared work gear (`gear.tsx`) with the pictures of the
study (de helm, de handschoenen, het hesje, de heftruck, tillen); then (step 3) the kit blocks (`Hand`,
`Box`, `Bubble`, `Clock`, `Calendar`) without pill shapes, the last loud colours (green, leaf, purple,
red, terracotta) a step calmer, silver tape on every hi-vis vest and work suit, and the special gloves
and the boot of "onder de knie" from the gear. Step 4 (2 December 2026, the owner's "yes" to the
comparison sheet): the cast itself, see "The cast in style B" below.

### Safety signs (style B, round 6: the safety units, 2 December 2026)

Where a picture is a sign, draw the real ISO 7010 shape and colour, without text:

- **Warning**: a yellow triangle, point up, a black edge and a black symbol ("pas op": `!`, "hoogspanning":
  a bolt). Since style B a thin yellow rim outside the black edge, as on printed signs, so the edge also
  reads on the dark card.
- **Mandatory**: a blue disc with a thin white rim and a white or real-colour symbol ("de oordoppen").
- **Prohibition**: a red ring with the red bar from top left to bottom right over a black symbol
  ("verboden toegang").
- **Emergency / first aid**: a green square or oblong in the safety green `PAL.ok`, small corners, white
  symbol ("de nooduitgang", "de pijl", "de EHBO", "de verzamelplaats").
- **Hazard symbol of a substance** (GHS): a red diamond on white with a black symbol ("giftig", "bijtend").

A sign and the thing it stands for get different pictures: "de EHBO" is the green sign with the cross,
"de EHBO-doos" the green case with its handle; "de pijl" is the arrow alone, "de nooduitgang" the figure
running to the door; "pas op" is the warning triangle, "gevaarlijk" the skull on a plate with hazard
stripes.

## "Echt licht" (24 December 2026)

The owner: "maak alle tekeningen iets realistischer, zodat de gebruiker ze makkelijker herkent en het er
volwassener uitziet", then "geef de voertuigen en alle objecten een 3D-effect, dus niet van de platte
zijkant", and on people: no flat profiles, a head of the right shape, hands that are right. It replaces
"Inkt en kleur" (23 December 2026): no ink line, no `?inkt=`. Four parts:

- **Light on every picture** (`src/pictures/licht.ts`). A drawing keeps its flat palette colours in the
  code; when it comes on screen each plain `fill` becomes a soft run from lighter (top left) to darker
  (bottom right), with one set of gradients for the whole page. So keep drawing with flat colours and
  shade shapes; no gradients of your own in a normal picture, and no gloss on top (`<Shine>` is hidden).
- **Depth for flat things** (`src/pictures/platen.ts`). A phone, a sheet, a clock, a calendar, a cupboard
  turns a little away from us and gets a side. The table says which shape is the slab.
  `node scripts/platen.cjs` makes it (with the dev server on); run it after a change to one of those
  drawings, `--add w.x` for a new flat thing, `--deep w.x` for a deep one. `tests/echtLicht.test.ts`
  fails until then. Not for a thing with depth of its own, a scene, or something lying down.
- **Things drawn again** (`src/pictures/echt/`), for what the light alone does not make real: vehicles,
  food, a drill, a ladder, shoes. Draw them with `teken` (a box of 480, gradients allowed: `lin`, `rad`,
  `vol`, `buis`). A solid thing is seen from a corner, never flat from the side: `kijk` in `ruimte.ts`
  gives the faces of a box in perspective, and `op` draws on such a face. The van, the car and the lorry
  there are the ones to use in other pictures (`Auto`, `Bus`, `Koelauto`, ...). The parts to build with are in
  `bouw.tsx` (`stang` a tube, `wiel` a wheel, `prisma` a solid with one side shape, `vel` a sheet) and `doos`
  in `achterkant.tsx`; ready to use: `Forklift`, `Rek`, `Hond`, `Koe`, `Kat`, `Kruin` (a tree's leaves), `Glove`,
  and `bovenstuk` and `broek` for clothes (`textiel.tsx`).
- **People**: one face for everyone (`src/components/Kop.tsx`), at three quarters: both eyes, one ear, the
  nose with a light and a shade side, two lips, a cheekbone and a jaw as soft light and shade. A feeling
  is brows, lids and mouth together (`Face`; the mouth is a `Mond`). Skin gets warmer in the shade, not
  grey (`huid`). `echt/gezicht.tsx` has a part of a face large on a card (`Uitsnede`) and grandma's head.

**Safety signs stay as they are** (`SIGNS` in `src/pictures/borden.ts`): flat, in the real colours, because a
learner has to know the sign on the wall. A new picture that is a sign goes in that list.

**A new drawing keeps the movement of the old one**: the same `<Move>` with the same meaning (the bit of the
drill still turns, the van still drives in).

### Real proportions, real things (25 December 2026)

The owner: "de voertuigen lijken teveel op speelgoed", "de trein lijkt een tram", "het hoofd iets groter, maar
niet te veel", "de helm zit niet goed", "handen kloppen niet".

- **Heads**: a little larger than life, no more: `HOOFD` in `leven/lijf.tsx` for grown-ups, 0.272 (toddler) and
  0.255 (child) of the figure in `child.tsx`. A helmet sits on the head, its brim over the brow, never on top.
- **Vehicles** keep the measures of the real ones (length against height, size of wheels and windows): use
  `echt/voertuigen.tsx` (`Bus open` has its sliding door open), do not stretch one. The train is an intercity.
  Their nose and tail go round in one curve from wheel to wheel (`ronding`, `rondom`), the roof is a little
  round across (`dakbogen`), the paint has one run of light (`lak`): a box with flat faces reads as blocks
  (the owner, 25 December 2026: "de auto's zien er nog te blokkerig uit"). The police cap is `PolitiePet`.
- **Arms and hands**: a bare forearm is `Onderarm` (with `Mouw`), fingers round a handle are `Greep`, a hand seen
  from its back (flat on something, or round an apple) is `HandRug`. The kit's `open` hand shows its palm.
- **Things** come in 3D from their front corner. Ready ones: `echt/werkvloer.tsx` (conveyor, crane, load),
  `loods.tsx` (pallets, dock door, control box, school), `snijden.tsx` (saws, garden machines, knife),
  `klein.tsx`, `schuur.tsx`, `huisraad.tsx`, `leiding.tsx`; the racking is `Rek`, a house is `Huis`.
- **First topics**: their things go in `echt/eerste.tsx`: `wordsFirst.ts` takes every file it touches as a whole.
- `Clock` adds the minutes to the hour itself: half past eight is `hour={8} minute={30}`.

### Things that come back in many pictures (25 December 2026)

Draw these once, so they are the same everywhere; do not make a second one in a topic's own file.

- **Coin, phone, sun, moon, cloud**: `src/pictures/echt/vast.tsx` (`Munt`, `Telefoon`, `Zon`, `Maan`, `Wolk`).
- **Stack of coins**: `MuntStapel` in the same file; never a pile of plain yellow discs.
- **Arrow**: `Arrow` and `CurveArrow` in `src/pictures/kitMeer.tsx`: one slim shape that widens to a swept head.
- **"No" and "stop"**: `<Hand pose="stop">`, the fingers closed and the thumb along the palm. `open` has spread
  fingers and reads as waving (the owner about "nee", 25 December 2026).
- **Wall calendar**: `KalenderBlad` in `src/pictures/kitMeer.tsx`; `Calendar` and `CalPage` stand on it.
- **Paper**: `src/pictures/stof.ts` makes every sheet thin with sharp corners, and turns the grey lines of
  `PAL.line` or `PAL.mist` on it into words. A line that is not text (the floor, speed lines) takes another grey.
- **Phones and screens in older drawings**: `src/pictures/toestel.ts` gives a slate frame with a screen in it a thin
  metal edge. `data-dik` on a shape says how thick it is.
- **Tools and fittings**: `src/pictures/echt/ambacht.tsx`, `metaal.tsx`, `werkdingen.tsx` and `werktuig.tsx`.
- **Machines**: `src/pictures/echt/apparaten.tsx`; `kast` draws a cabinet of sheet steel with its side and top.

A thing drawn for one of the first topics goes in `echt/eerste.tsx` or a file of its own: a file that one of the first
groups imports comes whole with the first screen.

### One level for every picture (25 December 2026)

The owner: "je ziet nog teveel dat het opgebouwd is door standaard vormen", "realistischer zonder dat de tekening te
complex wordt", "niets mag zweven", "vooral de poppetjes, vooral de handen". Check a picture at 220 px or more.

- **No standard shapes that you can see.** A plain circle, a rounded bar or a row of equal curls reads as made up. Give a
  thing its own outline, and scatter grain, curls or grit (`(i * 0.618) % 1`), never in rows or chains.
- **Nothing floats.** A thing stands on its shadow (`p.grond`), hangs from something, or is in a hand. A lock goes through
  what it locks, water comes out of the crack, a shovel stands in the heap.
- **Parts of a machine show how it works**, seen from the same corner: no flat gear on the side of a solid block.
- **Hands**: `stang` for fingers round a pole or handle, `vel` and `velduim` for a sheet of paper (the thumb in front, the
  fingers behind), `rand` for the edge of a tray or box. The thumb is short: it ends at the first joint of the index
  finger, its tip is flat and a little wider than round, and it starts low at the wrist. With a phone it stays behind it.
- **Faces**: eyes halfway down the head, so not a high forehead; brows close above the eyes; the mouth no wider than from
  pupil to pupil; an ear from brow to nose with its folds. No single hairs that stick out.
- **Speech balloon** (`Bubble`): a short tail, the balloon close to the mouth of the one who talks.
- **Children** are `Child`, `ChildBust` and `KindArm` (their arm), a baby is `baby.tsx`: not a small grown-up.
- **Clothes are not metal**: `stof.ts` makes the greys of `PAL` (steel, silver, line) shine. For grey cloth take
  `'#8a96a1'` or `'#5d6a76'`.
- **Bank notes** are `Biljet` (`echt/biljet.tsx`), brickwork is `metselwerk`, corridors, warehouses and bedrooms are in
  `echt/gangen.tsx`, doors and stairs in `echt/vakdingen.tsx`, everyday things in `echt/dagding.tsx` and
  `echt/slotronde.tsx` to `slotronde4.tsx`, small things beside people in `echt/mensspul.tsx`.
- **Small files for the first topics**: `echt/buis.tsx` and `echt/sleutel.tsx` stand alone, because an import from a big file
  there makes the first screen too large. The limits are in `scripts/bundle-size.mjs`; do not raise them.

- **The strict round of the evening** (25 December 2026). A flat thing (paper, card, phone, clipboard) is held at its lower edge
  with the pose `vel`: the thumb in front, the fingers behind. A hand on somebody's far shoulder is `Fingers`, small, at the
  outer edge of the upper arm. An arm that leans on a table is `Tafelarm`, both arms are `Armen` (`echt/tafelmens.tsx`). Cloth, fur, gauze and paint
  flakes are never a row of the same shape: folds, uneven edges, hairs close to the colour below them (`echt/streng.tsx`).
- **Shoulders and arms** (25 December 2026). Jada and Amina have narrower, sloping shoulders, a waist and thinner arms
  (`bouwVan` in `leven/lijf.tsx`, `breedte` in `bustBody.tsx`). The shoulder line runs on over the sleeve in one curve
  (`kap`): no ball beside the body. From the shoulder to the hand a whole figure's arm is at most about 29 units: bring the
  thing nearer, do not stretch the arm. No earrings and no necklace on anybody: many workplaces forbid them.

## Canvas

- `viewBox="0 0 120 120"`, square. A picture is a function returning a `<g>…</g>`. `WordPicture` adds the `<svg>` and `aria-hidden`.
- **Safe area: x 10–110, y 10–110.** Keep everything that matters inside it. Only a sleeve or a body cut off at the bottom may run to the edge.
- **Ground line at y ≈ 104–106.** Things standing on the floor get `<Ground />` (black, opacity .14) under them, drawn first.
- One subject, large: it fills about 70–85 % of the safe area. Centre it optically and leave about 8 units of air around it.
- Pictures sit on a **white card (light mode) or a dark-grey card (dark mode, about `#1f2b33`)**. They must read on both. Never let a white shape carry the silhouette alone. Give white objects (paper, a mug, a bubble) a grey shade side or depth edge (`PAL.paperShade`), or use a light tint (`#e3f5ff`).
- **Reflective tape is silver** (`PAL.silver` with a `PAL.silverShade` edge), never white: white tape vanishes on the light card and glares on the dark one.

## Must read at 48 px and at 160 px

- No detail lines thinner than 1.2 units (in the shape's own shade colour), no parts smaller than about 4 units, and at most about **20 shapes that carry meaning** (was 12 before style B: the extra ones are for identifying details, not decoration).
- Check the 48 px version on the review page. If you can't tell what it is, first ask whether the *identifying* detail is there and big enough; remove decoration, make the subject bigger, or make the contrast stronger.
- Gear blocks drop their finest details by themselves below about 40 % of their full size (a hard hat as a small icon on a card keeps its ridge, brim and harness, not its vents).

## Palette (tokens in `PAL` and `SKIN`, `src/pictures/kit.tsx`)

Style B: the cast's colour families, a little calmer. Use the tokens, not hex values.

| Role | Base | Shade | Light / highlight |
|---|---|---|---|
| Hard-hat yellow | `yellow` `#f0bb22` | `yellowShade` `#cc9914`, `yellowDark` `#a87c0e` (a seam on a shade side) | `yellowLight` `#f6d064` / `yellowShine` `#fbeab0` |
| Hi-vis orange | `orange` `#f2781c` | `orangeShade` `#c95f12` | `orangeLight` `#f6944a` |
| Reflective tape | `silver` `#d0d7db` | `silverShade` `#a6b0b7` | – |
| Work-shirt blue | `blue` `#2f78b4` | `blueShade` `#245f90` | `blueLight` `#6aa8da` |
| Sky blue (arrows, UI things) | `sky` `#2a8fd0` | `skyShade` `#2274aa` | `ice` `#8fdcff` |
| Navy (work jacket, trousers) | `navy` `#2a4466` | `navyShade` `#1d3350` | `navyLight` `#3d5a80`, `navyRim` `#4a6890` (the edge against the background) |
| Glove grip coating, pads | `coat` `#6b7884` | `coatShade` `#55616c` | `coatLight` `#8793a0` |
| Fleece green | `green` `#46955a` | `greenShade` `#357646` | `lime` `#cbe38c` |
| Leaf / OK green | `leaf` `#7cb342` / `ok` `#137a55` | `leafShade` `#5e8f2c` / `okShade` `#0d5a3f` | – |
| Headscarf purple | `purple` `#8551b8` | `purpleShade` `#673d93` | `purpleLight` `#a98ad4` |
| Alarm red (alarm, stop, not allowed: calmer, still clearly red) | `red` `#d6453a` | `redShade` `#ad3329` | `redLight` `#efbbb3` |
| Terracotta | `clay` `#cf6d46` | `clayShade` `#ad5434` | `clayLight` `#e08a64` |
| Cardboard | `card` `#d9a56c` | `cardShade` `#b98650`, `cardDark` `#9b6b3e` | `cardLight` `#e7c08f` (the lid), `tape` `#eed3a6` (packing tape) |
| Pallet wood | `wood` `#b98a57` | `woodShade` `#946a3f` | – |
| Paper / metal | `paper` `#eef2f4`, `mist` `#cfd8de` | `paperShade` `#d6dee3`, `steel` `#8a96a0`, `steelDark` `#5d6a75` (forks, chain) | `white` |
| Dark metal / plastic, tyres | `slate` `#3c4a56`, `tyre` `#38444f` | `slateDark` `#26313a` | – |
| Coffee / hair brown | `brown` `#6b3f22` | – | – |
| Brass (buttons, fittings) | `brass` `#c9a23a` | – | – |
| Ink (eyes, clock hands) | `ink` `#2f2a28` | – | – |

Skin `[base, shade]` (`SKIN`): Bram `#f0c19c/#d8a079`, Amina `#b47b55/#976244`, Henk `#ebb590/#cf9470`, Jada `#8a5739/#6b4129`. Vary the skin tones across pictures. Don't add new hues. If you need another tone, mix a lighter or darker step of a palette colour.

The cast wears the same palette: there is no separate set of cast colours any more. A hand with a sleeve next to a bust takes the bust's sleeve (`BUST_SLEEVE` in the kit).

## Work gear (`src/pictures/gear.tsx`)

One drawing per piece of gear, so a helmet is the same helmet in every picture. Never draw your own. Import them all from `./gear` (the hard hat itself is drawn in `kit.tsx`, because the "Safety first" unit banner on the first screen needs it and the kit is in the file that stays the same between deploys; `gear.tsx` re-exports it, and the rest of the gear only loads with the word pictures).

| Block | What identifies it | Props |
|---|---|---|
| `HardHat` | raised centre ridge, side ribs, vents, brim with rain gutter, the harness and ratchet knob under the brim | `x, y` (middle of the brim), `s` (94 wide at 1), `rotate`, `strap` (chin strap and buckle), `worn` (no harness/strap: on a head, or sitting on something that fills it), `color` (`'yellow'` or `'white'`, the leader's helmet) |
| `Glove` | orange knit with grey grip coating: dipped fingertips and knuckle pads on the back, a coated palm with a clear edge, a ribbed navy cuff. The same hand in other kinds: `mesh` (cut-resistant steel mesh, red wrist strap with buckle), `heat` (aluminised silver, long gauntlet), `thermo` (quilted navy, for the freezer), `rubber` (red insulating rubber for high-voltage work, a long flared gauntlet with a yellow label and a black bolt; 6 December 2026) | `x, y` (wrist), `rotate`, `s` (31 × 77 at 1), `side` (`'back'` or `'palm'`), `mirror` (thumb on the right; a pair is one back, one palm, mirrored), `kind` (`'work'`, `'mesh'`, `'heat'`, `'thermo'`, `'rubber'`) |
| `Boot` | side view, toe right: silver steel toe cap, yellow welt, thick sole with heel and tread, laces in eyelets, padded collar and pull tab | `x, y, s` (in the 120 box, 90 × 81 at 1), `dark` (the second boot of a pair) |
| `Vest` | orange hi-vis: silver braces and two bands, zip with pull, bound edges, lower pockets, a clear ID holder on the chest | `x, y` (top of the neckline), `s` (74 × 92 at 1) |
| `Forklift` | side view, forks left: mast with lift chain over a roller, overhead guard with an amber beacon, seat and wheel, heavy counterweight with tow pin, wheels with rims | `load` (box on a pallet on the forks), `lift` (the forks and load come down the mast on the intro card, once), `detail` (`false`: no chain or tow pin, for a small forklift); place it with a transform |

The kit also has `limb(p, q, w1, w2)`: a tapered limb (thigh thicker than shin, upper arm than forearm) as a path, for style-B figures such as the worker in "tillen"; and `fingerPath(x, base, top, w0, w1)`: a tapered finger with a round tip, which `Hand` and `Glove` are built from (never a pill-shaped `rect` for a finger).

## Outlines: none

- **No outlines.** Shapes are flat fills that touch or overlap. Separate them with a value step (light against dark), not a line.
- Thin strokes are only for **inner detail lines** (finger gaps, knuckles, seams, text lines on paper). Draw them in the shape's own shade colour, 1.2–2 units wide, with `strokeLinecap="round"`.
- Bold strokes (3–9 units, round caps) are allowed for **things that are lines**: arrows, motion lines, clock hands, window frames, a tick or a cross.

## Shading and highlight recipe

Light comes from the **top left**.

1. **Base**: the silhouette in its base colour.
2. **Shade**: a darker tone on the **right side** (and the underside), as one soft-edged shape. Either draw a darker shape (the hard hat's right third, the side of a box), or wrap the silhouette in `<Shade color={shade} opacity={…} at={[cx, cy, rx, ry]}>`, which lays an ellipse over the right side, clipped to the shape. This is what the cast's faces do. One shade step per object, no gradients.
3. **Highlight**: one short curved stroke on the **top left**, following the form, with `<Shine d="…" />` (white, or `PAL.yellowShine` on yellow, opacity about .5–.7, 3–5 wide, round caps). Use at most one or two per picture.
4. **Depth edge** for flat items such as badges, bubbles and paper: the same shape again in the shade colour, 3–4 units lower, behind it.
5. **Ground shadow** for objects standing on something: `<Ground />`.

## People, hands and faces

- **People large, one thing per picture** (23 December 2026, the owner chose this for every picture with
  small people): two people talking are at a scale of about 0.7 (heads from y 50, the shoulders cut off by the
  sides of the card), one person about 0.8, people behind a table about 0.62. Above them comes **one** thing:
  a bubble, a sign or an object, in y 4–45. No loose sparkles, no second symbol that says the same, and
  nothing in front of a face.

- People are **the cast**: `<Bust who="bram|amina|henk|jada" expr=… />` gives their real heads (`Kop`) on their own shoulders and clothes. Don't draw new faces. Pick the person who fits (Henk = supervisor/boss, Amina = greenhouse, Jada = order picking, Bram = warehouse/building).
- Hands come from `<Hand pose="open|point|thumb|fist|hold|side|press|pinch|grip" />`, with an optional sleeve in a cast colour. A hand is the main way to show a gesture. See "Handen" below.
- Feelings come from the cast expressions (`neutral`, `thinking`, `pleased`, `disappointed`, `joy`), with `squint` for laughing. Don't use emoji-style yellow smiley heads.

### Handen (5 December 2026)

The owner found the hands often badly drawn: hands seen from the side as a stack of equal bars with no
thumb, a hand bigger than a head, fingers that do not close round what they hold, a hard square cuff.
His choice: **clear and simple, with a little realism at large size**. One set of poses in the kit
(`Hand` in `src/pictures/kit.tsx`, all shown on the dev sheet `/?shot=kit&only=Hand`); never draw a
hand of your own.

- **Always four fingers and a clear thumb**, the middle finger the longest, the thumb from low on the
  side of the palm. Calm shapes: tapered fingers with round tips (`fingerPath`), no pill shapes.
- **The poses** (wrist at `x, y`, fingers up before `rotate`, about 48 long at `scale` 1):

| Pose | Seen from | Use it for |
|---|---|---|
| `open` | the front (palm or back) | stop, no, hello, waving, a raised hand, a hand with a wound or dirt on it |
| `point` | the front | a finger pointing up or at the viewer, counting: the fist of `fist` with the index finger straight up |
| `thumb` | the front | thumbs up: the curled fingers as in `hold` (round tips left, knuckle bumps right), the thumb straight up |
| `fist` | the fingers' side | a fist: anger, the union, a knock. The curled fingers side by side, each with a round knuckle on top (a row of bumps, the middle one highest), the thumb across the front with a shadow under it |
| `hold` | the front | a hand round something held up (a phone, a cup, a radio), and **a handle along the forearm** (a phone at the ear, a torch, a brush held up): draw the thing first, over the gap at y −20, then the hand over it. The fingers lie across its front (knuckle bumps on its right edge, round tips on the left, the middle finger longest); the thumb stands up on the left, apart from them, so the thing shows between thumb and fingertips and above the index finger |
| `slaap` | its back | a hand at one's own temple (a headache): the bent fingertips to the right, on the head, the thumb behind them |
| `side` | the side, a little from above | **a flat hand**: giving, receiving, laying down, letting go, washing, a hand on a shoulder, hands stacked ("samen"). The four fingers together as one shape, the thumb apart on the palm side |
| `palm` | the palm, open and up | **a hand that carries or receives**: money, a box, a pass; the arms of `shrug`. Same place and turn as `side`, so they can be swapped. Not for a hand under a tray or lying on something |
| `press` | the side | **a finger on something**: a button, a mouse, a screen, pointing at a thing ("aanwijzen"). The index finger straight, its pad at (−5, −46); the other fingers curled, the thumb along them |
| `pinch` | the side | **something small between index finger and thumb**: a pen, a card, a peeler blade. Draw the thing first, through `PINCH` (in the hand's box), then the hand over it |
| `grip` | the fingers' side | **a fist round a bar across the hand**: a steering wheel, a rail, a tool handle, a peeler. Draw the bar first, along the hand's x through `GRIP`, then the hand over it; the bar shows on both sides. The same fist as `fist` (knuckle row on top), the thumb over the front of the bar. A handle along the forearm is `hold` |

- **Which way round** (`side`, `press`, `pinch`): unmirrored the palm is on the hand's right. So
  `rotate={90}` (fingers to the right) is palm down and `rotate={-90}` (fingers to the left) palm up;
  `mirror` turns that round. The shade goes by itself to the side that ends up below or right.
- **Redrawn (23 December 2026**, the owner: the hands look strange and the proportions are off): every
  finger that bends and every thumb is one curve (`digit` in the kit), and the palm runs in a curve into
  the wrist: no cut corners there, no thick stripes past the edge. The poses, boxes and holding points
  are the same.
- **A hand that writes** is `<WritingHand>` and a **thumbs-up** is `<ThumbUp>` (`src/pictures/handwerk.tsx`,
  23 December 2026), not a turned `Hand`: the owner found the pen in a `pinch` held in a strange way. Give
  `WritingHand` the place of the pen's point; it brings its own pen.
- **Bram's hard hat** (23 December 2026, the owner: "het lijkt meer op een pet"): a raised ridge over the shell
  that shows in the outline, and a rim all round, not a long peak to one side (`Helm` in `src/components/Kop.tsx`).
- **The moving figures' hands** (23 December 2026): a hand held up shows its palm, so the index finger and the
  thumb are on the head's side (`m: true` in `POSES`, guarded by `tests/handSides.test.ts`).
- **Clear at a glance** (23 December 2026, all 2334 pictures looked through, 22 redrawn): the outline alone
  must not read as another thing. A splash with fat lobes was a bush, a progress bar with an end line a hammer,
  a dug hole in a ring of earth a toilet seat, smoke as one thick tube a trunk. Smoke is see-through and stops
  short of the nose. The colour words share one splash (`Splash` in `src/pictures/verf.tsx`).
- **Left or right hand** (23 December 2026, the owner, on a thumb up: "dit lijkt de linkerhand maar moet
  rechterhand zijn"): an unmirrored `Hand` is a **left** hand, `mirror` makes a right one. We see people from
  the front, so a `reach` with `side: 'r'` (the person's left arm) stays unmirrored and `side: 'l'` gets
  `mirror`: the thumb of a raised hand is on the side of the head. `tests/handSides.test.ts` checks this for
  `open`, `hold`, `point`, `press`, `fist` and `grip`; `side` and `pinch` can turn either way with the palm.
  `ThumbUp` with the fingers in sight is a left hand too; an arm that crosses the own chest shows the back
  of the hand (`back`), and so does a thumb down.
- **An arm grows out of the shoulder and stays whole** (23 December 2026, the owner: "laat iemand kritisch
  kijken naar alle armen"). Use `reach` on a `Bust`; no loose `Hand` or `limb` beside a bust whose own arm
  still hangs, because that makes a third arm. The elbow is beside or below the body, not on the chest, and
  the hand bends at most about 45 degrees against the forearm. A hand on one's own body or face is `side`
  (its back to us), not `open`. An arm round someone goes behind their back: draw the holder first, then the
  other, then `Fingers` on the far shoulder; two people shake hands with `ShakeHands` (`samen.tsx`).
- **A heart only for love** (23 December 2026, the owner): a couple, parents and children, a wedding. Not for
  friendship, colleagues, care or thanks. A heart that is meant literally (the organ, a like) may stay.
- **A tool in use shows what it works on**, away from the person's own body: the hammer comes down on a
  nail ("werk"), never over his own shoulder.
- **Proportions**: a hand from the wrist to the tip of the middle finger is about as long as the face
  of the person it belongs to (the face of a `Bust` at scale 0.76 is about 32: a hand at scale about
  0.65–0.75). A hand that comes in from the edge of the card on its own is about 40–55 long (scale
  0.85–1.15). A bare forearm is a `limb` that tapers to the wrist (about 11 wide at the wrist for a
  hand at scale 0.75), never a thick bar with a small hand on it.
- **The sleeve**: `sleeve={[cloth, cuff]}` gives a forearm in its sleeve that widens a little away from
  the hand, a cuff with round corners and a strip of wrist between hand and cuff. `arm` (44 by
  default) makes the sleeve longer, so it reaches the edge of the card instead of ending in the air.
- **Fine detail only at large size**: knuckle and finger creases, the lines between the fingers of a
  side hand and the nails have `className="pic-fine"`. `WordPicture` gives the picture the class
  `word-pic-small` at 64 px and smaller, and styles.css hides `.pic-fine` there, so a hand at 48 px is
  a calm silhouette. Give the same class to any fine line of your own that only helps at 160 px
  (never to a line that carries the meaning). The posters (scripts/posters) and the dev sheets draw
  the pictures large and show it.
- **Leave the hand out** where the word is clear without it (an object, a tool lying ready, a result).
  Keep it where the hand is the action: geven, wijzen, pakken, aanraken, drukken, vasthouden, loslaten.
- **Second pass (5 December 2026, both reviews of all pictures):** `hold`, `grip`, `fist`, `point`
  and `thumb` no longer have a square palm with stacked bars: round knuckles and fingertips, a thumb
  that reads at once (standing apart in `hold`, across the front with a shadow under it in the
  fist poses). `Handshake` is two hands clasped: the front hand's back from wrist to knuckles, the
  other hand's thumb over its top and its four fingers round under it, curled up onto its back.
  The body language of `Bust arms` uses hands of about the size of the face: `forehead` a flat
  `side` hand across the forehead, `clutch` a `hold` round the other upper arm, `crossed` one hand
  tucked away and a `grip` fist round the other upper arm, `shrug` two open `palm` hands
  beside the shoulders.
- The trial sheet of 5 December 2026 (w.samen, w.leggen, w.loslaten, w.koelen, w.aanraken,
  w.krabben, w.nee, w.schillen, w.aanwijzen, w.rijden, w.klikken, w.opnemen) uses the new poses; the
  other pictures with hands follow after the owner's yes.

### The cast in style B (2 December 2026)

The owner approved the four from the comparison sheet: adult proportions, a small head on broad
shoulders, the palette above, and the detail that tells who it is. One drawing everywhere: the rigged
`Character` in the lessons, `Kop` and `Bust` in the pictures, the celebrations, the logo, the
splash and the app icons. The splash and the language choice share one scene: the four behind the
name on its sign, before a Dutch street with a mill and a factory (drawn in `src/dev/WelkomArt.tsx`, written
to `public/welkom` by `scripts/icons/make-welkom.cjs`, shown by `src/components/Crew.tsx`; its
styles are in `index.html`; after a change: `npm run splash`).

- **Bram**: the hard hat of the work gear with the stencil V, short sideburns, a squarer jaw with a
  little stubble; an orange hi-vis vest with silver braces and band over a blue work shirt.
- **Amina**: a purple headscarf wrapped close round the face, with folds and a drape over the
  shoulders; a green fleece with a zip and a name badge with a seedling; thin brows, a lash line.
- **Henk**: short grey hair receding at the temples, glasses, a trimmed moustache, a line on the
  forehead; a navy work jacket with a silver band, a white shirt collar and a red pen.
- **Jada**: close curls, the safety goggles pushed up; a yellow T-shirt under
  blue dungarees with brass buttons.
- **Faces**: small eyes under an upper lid crease, one nose line, calm closed mouths; pleased lifts
  the cheeks and shows the folds from nose to mouth (no blush). The nine feelings (`emotion`) are
  drawn from the same places.
  - **The eyes** (owner's choice of variant D, 6 December 2026: "pupils alone look absent and
    distant"): a little warm eye white, a coloured iris with a fine dark rim, a dark pupil and a
    small white catch-light. Bram and Henk have blue-grey irises, Amina and Jada brown ones. The eye
    keeps its small size, so the faces stay calm and adult.
  - **The mouth** sits about a third of the way from the nose to the chin, also in the enlarged
    (`bold`) faces of the word pictures (6 December 2026).
- **The shapes**: one turned face (`FACE_D` in `src/components/Kop.tsx`) and one pair
  of shoulders (`BUST` in the kit) for all four. The neck base is at (60, 96) of the 120 × 140
  character box, the eyes at y 60, the chin at y 86, as before: a hat, a hand or a bubble placed at a
  head still lines up. The head is narrower (about 35 wide) and the shoulders broader (about 101 at
  scale 1), so a bust takes more room sideways than before.
- **Dark hair gets a lighter rim.** A picture must read on the dark card (`#1f2b33`) too, and Jada's
  near-black curls would disappear into it. So her curls have a rim of `#7a5a48` (a stroke under
  the fill, `paintOrder="stroke"`, 1.3 wide outside the edge). Any dark hair, scarf or hat whose edge
  meets the background gets the same: a rim one clear step lighter than itself, in its own hue. The
  other three need none (yellow hat, purple scarf, grey hair).
- **Dark clothes get the same rim.** Henk's navy jacket (#2a4466) had too little contrast on the dark
  card. Since 2 December 2026 the jacket's outline (the shoulders of `BUST_TORSO.henk`, and the torso
  of his whole figure) has a rim in `PAL.navyRim` (#4a6890), one clear value step lighter, as a 2.6
  wide stroke under the fill: 1.3 shows outside the edge. On the light card it hardly shows; on the
  dark card his silhouette reads. The stranger's dark suit (`StrangerBust`, `Figure who="stranger"`)
  has the same rule with `PAL.steelDark`. Any new dark navy, slate or black shape whose edge meets the
  background gets it too.
- **A black object at icon size** (5 December 2026): a rim in `PAL.steelDark` is lost at 48 px on the
  dark card. "de zonnebril" (black frame, dark lenses) has a rim in `PAL.steel`, 3.4 wide under the
  fill (1.7 outside), and its brow line the same. Check a black object in the dark tile of the
  picture sheet (`?shot=pictures&ids=…`).
- **Measure after a drawing round:** `node scripts/contrast/check.cjs` (with the dev server) lists
  the pictures that lose the most on the dark card, and those that lose the most on the white card
  (`scripts/contrast/README.md`). Look at what it lists before you change a drawing.
- **Busts side by side** (2 December 2026): since the shoulders got broader, keep every bust's
  shoulders inside x 7–113 (only the bottom edge may run off the card), and let two busts side by side
  overlap by at most half a shoulder (a shoulder is 37 × the scale). Two busts on one card fit at
  scale 0.56 with their middles at x 35.8 and 84.2. A group in depth (a back row higher up, one person
  in front: "de baas", "pesten", "de ploegleider") may overlap more.
- **The check of 23 December 2026** (the owner: "de handen, de benen, het lichaam") looked at every picture
  with a person or a hand in it. What was wrong came down to four things, so check a new picture for them:
  a body with an arm missing (draw both; a `Figure` always has two); a sleeve or a hand that starts in
  the air or at the card's edge while its owner is in the picture (start it at their shoulder); a hand
  over someone's face; a bust that sticks out under a table top (end it at the top's edge).
  Someone in other clothes (a uniform, a tunic) is `Figure` with `clothes`, `wear` and `head`; someone
  lying on the floor is `Lying`, someone kneeling behind them has `KneelingLegs` (`src/pictures/liggend.tsx`).
- **Whole figures** (`Figure` in `src/pictures/bust.tsx`, 2 December 2026): when a word needs the whole
  person (walking, getting on a bus, carrying, pregnant), use `Figure`, never an own blob body: the
  cast's own head on adult proportions (the head about a sixth of the height), the clothes of their
  bust, curved arms and legs, work shoes with a sole, `step` for the stride and `near`/`far`
  for the arms; `children` sit between the body and the near arm (a box in the hands). A stranger
  (the middleman, the bailiff) is `Figure who="stranger"` or `StrangerBust`: a grown man with his own
  face (`VreemdeKop`, src/pictures/leven/vreemde.tsx). **Nobody is without a face** (the owner, 23
  December 2026), also small in a car or on a pass: a `Bust`; a hood is `Capuchon`, a balaclava
  `Bivakmuts`. Only someone seen from behind and the far rows of a crowd have none. **Clothes fit the
  role**: a suit is for the office (lawyer, mayor, bailiff, director, a business visitor); a colleague at
  work has a hard hat and a vest (`werk`); a customer or a passer-by a jumper (`trui`).
  Shoes are brown leather with a sole and a heel (`Schoen`). A waving hand is `open`, never a fist. Two hands shaking are `Handshake` (`handen.tsx`).
- **Arms joined to the body** (owner's choice, 6 December 2026: "de arm staat los van het lijf"): a
  cast member's own hand on a bust picture is drawn with `Bust reach`, never as a loose `Hand` with a
  sleeve stub next to the bust. The arm runs from the shoulder: the upper arm under the clothes'
  shoulder (the torso's shoulder bulge on that side is cut away, so the side never shows two arms),
  an elbow below or level with the shoulder and out to the side, the forearm and the kit's hand over
  the body. Give the wrist (`x`, `y`), the `pose` and, best, the `elbow`; a held thing goes in `hold`
  (under the fingers) or `over` (over them), something between forearm and hand in `front`, a table
  under the forearm in `under`, a vest that must follow the cut in `wear`. A hand of someone else (a
  carer, a hand from off the card) stays a `Hand`.
- **Everything in the size of the head** (28 December 2026, the owner on Jada in a chat: "de verhoudingen kloppen
  nog niet"): the head was as wide as the chest, with doll's arms and hands. The moving figures (`Characters.tsx`) are
  now seen down to the hips: shoulders about one and a half heads wide, the elbow at the waist, a hand three quarters
  of the face, and each prop (`PROP_SIZE`) in the size of that hand. A `Bust` is a seventh wider than before for the
  same head (`breedte` in `src/pictures/bustBody.tsx`), and the two who stand at the end of a lesson (`Celebrate.tsx`) have a head
  of a good fifth of their height. Look at them all with `/?shot=cast` after a change.
- **The hanging bust** (sample sheet, 6 December 2026, `src/pictures/bustBody.tsx`): the
  bust has sloping shoulders, a narrower torso (about 80 wide with its arms at scale 1, not 101) and two
  sleeved upper arms hanging along its sides by default. A `reach` arm replaces the hanging arm on
  its side; `arms` (body language) keeps the old shoulders. Never draw a separate hand or forearm on
  a side that already has an arm: make it that side's `reach` (a hand on the heart is a `reach` with
  the elbow under the card's edge). Put a badge, strap or tool against the chest or the hanging
  arm, not where the old broad shoulder was; an arm that comes in from the card's edge (a
  handshake) starts at the person's own shoulder, not past it. Since 23 December 2026 the shoulders are
  about 2.3 faces wide and run into the arm in one curve (no loose rounded bar beside the body), a
  `reach` arm lies over the torso so its shoulder shows, and a hand on a bust is up to 0.84 times the
  bust's scale (about three quarters of the face; it was under two thirds). Two people in one picture
  are the same size unless one stands clearly in front.

### More life in the figures (23 December 2026)

The owner: "het lijkt nu nog te veel op houten poppetjes": a natural posture, a face that shows
something, a little more realistic, and still simple. Every person is drawn from these shared parts;
never draw an own head, arm or leg next to them.

- **The head** (`Kop`): turned a little to the side, one ear, a cheekbone; the brows, the lids, the eyes
  and the mouth work together. `src/components/Kop.tsx` has the calm faces and is on the first screen;
  the word pictures use `src/pictures/leven/kop.tsx`, which adds the feelings (also `tired`), `look` ("l" or
  "r") and `bare` (without the helmet or the glasses). A `Bust` looks to the middle of the card by itself;
  give `look` when what it is about is on the other side (a phone at the ear). Children have the same
  features through `Gezicht`.
- **The body** (`src/pictures/leven/lijf.tsx`): an arm or a leg is one curve along its joints, thicker at the
  muscle, with a shade and a fold at the bend; the weight is on one leg and the arms swing against the legs.
- **Whose shoulder** (the owner on "opstaan" and "zwaar werk": "de schouder lijkt de verkeerde schouder te
  zijn"): a figure faces right, so the shoulder near to us is the one at the back of the card. `Figure` and
  `Pose` choose it by themselves. Both hands in front of the body (x over 5): the figure stands side-on,
  the near arm starts in the middle of the torso and lies over it, the far arm comes from behind it. One
  hand in front: that is the arm at the front shoulder, and the other one hangs at the back.
- **How long an arm is** (the owner on "helpen": "de arm van Bram is te lang"): shoulder to wrist is about 26
  units in a figure (the wrist of a hanging arm is at the hip). `Figure` and `Pose` place the elbow for that
  length, but a hand you put further away still stretches the arm: keep the hand within about 29 of the
  shoulder, and bring the person or the thing nearer, or let them bend (`lean`), instead.
- **Where an arm meets the body** (the owner: "de schouder zit nog altijd niet zo goed"): never a round arm
  end lying on the chest. On a `Bust`, an arm that goes out or up ends in the armhole (`ARMHOLE`). A figure
  with a raised arm has it behind the torso. A figure that stands side-on wears its clothes side-on as well
  (`side` on `Romp`). The parts do this by themselves; you give only the hand and the elbow. Keep the
  elbow of a raised arm at or below the shoulder and outside the body, and never below the bust's lower edge.
- **Two people next to each other** keep their hands apart, unless the word is about holding hands (the owner
  on "begeleiden": they seemed to hold hands).

### Sitting and lying (24 December 2026)

The owner on "de baas": he seems to sit on a chair, but it does not look like it, the grey slab behind
him is more like a television; and the bed of "slapen" looked odd as well.

- **Someone who sits is a whole person from the side** (`Pose` in `src/pictures/poses.tsx`, with `clothes`
  and `wear`), as in "gaan zitten", "de cliënt" and "de baas": the back against the chair, the thighs level,
  the feet on the floor, in one line. The owner turned down both from the front with legs drawn under the bust:
  short stumps of arms, balls for shoulders, legs that hang from the desk.
- **A chair is more than its back.** A plain slab behind a bust reads as a screen or a wall: show the seat,
  the feet or wheels, and a back no higher than the head.
- **Lying in bed** is `SideBed` with `LyingHead` (`src/pictures/bed.tsx`): the head on the pillow, the
  blanket from the chin over a low shoulder to the feet. Never a `Bust` turned on its side: its upright
  shoulder stands up like a tent.
- **Sitting up in bed** is `BedHead`, `BedBust` and `Lap`: the chest shows above the blanket.
- **No work clothes in bed**: no helmet, glasses or jacket. `Bust` has `trui` (other clothes) and `bare`.
- People behind a table or a desk: close its front (`Voorkant`, `src/pictures/zitten.tsx`). Between open legs you see
  that nobody is there. A plain chair from the side is `Zijstoel`; a child on a seat is `Child` with `sit="side"`.
- Folded arms: one hand tucked away, the other a small flat hand on the upper arm, inside the body's outline.
- A waving arm is in sight from the shoulder: a fence or hedge stays below the shoulders, or the hand seems loose.
- A tool is in a hand (`reach` with `hold`), never beside someone in the air. A hand, phone, wheel or sheet
  never covers a face, also not someone else's.
- Nobody's bust ends in the air: people behind someone else go down to the same bottom edge.

### Holding and carrying (24 December 2026)

The owner looked closely three times: "de mok wordt niet juist vastgehouden", "arm en hand zijn niet juist".

- **A mug** has the fingers through or round it (`MokInHanden`); a mug is never next to a hand.
- **A sheet, a card or a pass** is held at its edge between thumb and finger (`pinch`), beside the face.
- **A bag** hangs from a fist round its handle, the bag in front of the forearm (`over` in a `reach`).
- **A box** rests on a flat palm or between two hands; not on top of a fist.
- **A loose hand** (without a person) has a sleeve that runs off the card: give `arm` enough length.
- **Folded arms**: the fingers lie round the other upper arm.
- **A baby** lies in a cloth on the forearm (`BabyInDoek`); a child on the arm is there from head to shoes.
- **Bubbles, arrows and badges** never lie over a head or a helmet.
- **At home, at a party or with a partner** nobody wears a helmet or a vest: `bare` with `trui`.
- A couple is drawn with their faces to us. A heart is for love only, not for friends.

### Kinderen (5 December 2026)

Children have no cast member, but they are drawn like the cast: never an own round head with dot
eyes, a blush, stick arms or pill legs. Use the blocks of `src/pictures/child.tsx`:

- **`ChildHead`** (a head alone, neck base at (x, y)), **`ChildBust`** (a bust placed like `Bust`;
  `lap` adds crossed legs for a child on the floor) and **`Child`** (a whole figure, like `Figure`:
  `age` "child" or "toddler", `step`, `sit` on the floor or `sit="front"` on a step or potty, `lean`
  to bend forward, `near`/`far` arms, `nearHand` for a kit `Hand` pose at the wrist, `wrapNear` to put a
  `Move` round the near arm). `LostBoy` is the boy in the red coat and blue cap of the unit
  "Recreatie en evenementen"; always use him for that boy.
- **Proportions**: the age (`child`, `toddler`, `baby`) makes the face rounder and the head bigger
  against the body (a toddler's head is a good quarter of its height, a school child's a fifth),
  the features sit lower, the neck is short. The face is the cast's: eyes under a lid line, one nose line, calm mouths, the nine
  feelings (`emotion`); no blush, no dot eyes.
- **Hair**: `short`, `bob`, `curls`, `tails` (with small red ties), `baby` or `none`, in a tone
  (`dark`, `brown`, `light`, `blond`, `red`); dark hair gets its lighter rim. Skins come from `SKIN`.
  Dark clothes follow the rim rule above.
- **A child is clearly smaller than the adults** on the same card: a `ChildBust` next to cast busts at
  about 0.85 × their scale, its head lower than theirs.

### The mouth pictures and the app icon

- **The mouth pictures** of "Hoe zeg je het?" (`src/components/Mouth.tsx`, the mouth from the front,
  and `src/components/MouthSide.tsx`, the cut through from the side) are in style B: Bram's skin
  (`SKIN.bram`) with one shade on the right along the cheek and the jaw, his squarer jaw and narrower
  chin, lips a step calmer than before but still clearly apart from the skin, no outlines. The
  shape per sound (`src/content/klankMond.ts`: how open, how round, where the tongue is) did not
  change: the shapes are what the card teaches, only the drawing around them did.
- **The app icon and the favicon** (`src/dev/LogoArt.tsx`, 25 December 2026) are the Bram of the word
  pictures with their soft light, on plain sand, in his hi-vis vest: head and shoulders for the large icons,
  closer by for 16 and 32 px and the top bar. `scripts/icons/make-icons.cjs` writes the files and
  `src/components/Logo.tsx` shows them, so the drawing is not in the start file. Look at 16 and 32 px after
  a change, and raise the `?v=`.

## Actions and abstract words

- **Actions (verbs)**: show the result or the movement of **one object**, plus a cue for the motion. Use `<Arrow>`/`<CurveArrow>` for direction (to lift: a box with an up arrow; to push: a hand behind a cart with an arrow), and `<Motion>` lines for shaking, ringing or waving. Use a **hand** for things done with the hands (to give, to hold, to point).
- **Directions** (left, right, up, straight on): a big sky-blue arrow, maybe over a simple floor or shelf. The arrow is the subject.
- **Yes / no / correct / forbidden**: `<Tick>` (blue) and `<Cross>` (slate) badges, also a cross badge over a small object. Never green or red: in the app a green tick and a red cross mean "right" and "not quite", so in a picture they read as an answer before the learner chose one.
- **Talk, ask, understand**: speech `<Bubble>` with `<Dots>` (talking), `<QuestionMark>` (question, don't understand) or a small object inside (what is talked about), next to a `<Bust>`.
- **Time words**: `<Clock hour minute />` for times of day, `<Calendar mark>` for days, a sun or moon for morning, evening and night.
- **Small scenes**: at most **two** subjects (for example a person and an object, or two people). Put the subject in the middle and anything extra small and to the side. Don't draw a background, room or horizon. A floor line or ground shadow is enough.
- Emphasis and joy: `<Sparkle>` (yellow, or white on a coloured banner) and `<ExclaimMark>` for warnings.

## No text in pictures

- **No letters or numbers.** Show meaning with shapes. Paper, labels and signs get grey lines (`#9aa5ab`), not words. A clock shows time with its hands, without numbers.
- `?` and `!` are allowed as shapes (`QuestionMark`, `ExclaimMark`). They are drawn, not typed. Never use `<text>`.
- Only if a word cannot be shown without it (for example a sign), use at most one short **Dutch** word, drawn in the app's font weight. Avoid it if you can.
- **Numbers are the one exception**, in exactly these cases:
  - **Number words** (4 November 2026): a number word ("dertien", "zevenenveertig", l.counting) cannot be shown without its digits, so it is a yellow label with the digits drawn as strokes (`src/pictures/group35.tsx`, like the 🔢 tiles of `e.cijfers`). All number labels look the same apart from the digits, so a picture choice (13 or 30?) is decided by the number alone.
  - **A house number** (2 December 2026, the owner's choice): "het huisnummer" is the blue enamel number plate next to a front door with the number 12 in white strokes, the same strokes as the labels (`src/pictures/basis/huisnummer.tsx`). Without digits the plate read as a wall socket or a blank sign.
  - **A room number** (5 December 2026, the owner's choice): "het kamernummer" has the same blue plate with 12 in white strokes, beside an office door and on a moving box (`src/pictures/facilitair/kamernummer.tsx`).

  - **A word that is about the characters themselves** (26 December 2026, the critical review): "de hoofdletters" shows A, B, C above a, b, c; "het nummer" a telephone number on a phone; "de inlogcode" the same six digits in a message and in the boxes. With grey blocks nobody could tell what was meant.

  Never put digits or letters in any other picture, except what is really printed on a thing (a number plate, a bus, a clock on a phone).

## Do / don't

- Do reuse kit and gear blocks and `PAL` tokens. Keep the light from the top left. Keep corners softened but crisp: **corner radius 1–2, no pill shapes** (style B; before 2 December 2026 the rule was "radius ≥ 2", which made things puffy). Keep pictures still, with one exception: a moving picture on the word's intro card, only where the meaning is a movement (see "Beweging" below).
- Don't copy emoji designs or other icon sets. Don't use gradients, filters, drop shadows, outlines, photos, `<text>`, `<image>` or external files.

## Beweging: a moving picture on the intro card (trial, 5 November 2026)

Pictures stand still. The one exception (the owner's "yes" to a trial, 5 November 2026):
**movement only where the meaning is a movement.** "glad" is the foot that slides away, "tillen" is
going up from the knees (since style B the still picture is the squat itself and the arrow goes up), "te laat" is the hand running past the start time. A still picture shows
only the end of that; a short movement shows the meaning itself. Where the meaning is not a movement
(a thing, a right, a feeling), a movement only distracts from the word and its sound.

The limits:

- **Only on the intro card**, where the word is first taught. In a picture choice, a match, the
  path, the pocket cards and the lists the same picture stands still (styles.css: only a rule under
  `.intro-card` animates).
- **Short and once**: 0.4–2 s per movement, it plays once and starts just after the word's sound (0.4 s). A tap on
  the card's speaker says the word again and plays the movement again. Since 28 December 2026 (Xavier:
  "een repeatknop ... zodat je de animatie nog eens kunt afspelen") a round arrow beside the picture plays
  only the movement again, without the sound. It is there only with a picture that moves, not with less
  motion or "Rustig scherm", and it takes no height of its own.
  No loop, at most two plays in a row, no step shorter than 0.4 s, no flashing (WCAG 2.3.1).
- **It waits for the word** (the owner, 20 December 2026: "in het begin verspreidt het en
  vervolgens wordt de hele beweging getoond"). Since the meaning comes first and the Dutch word a
  moment later (14 December 2026), the picture stands at its start (paused, `pic-wait` on the card)
  until the word is said, and only then moves. Before, it started with the card and started again
  with the word: half a movement, a jump back, and then the whole movement.
- **One movement at a time** with "Zeg het hardop" under the card (src/lib/sayAloud.ts, 5 November
  2026): its line appears once the word has sounded, but its three "your turn" dots wait until the
  picture is still (Element.getAnimations), so the picture and the invitation never move together.
- **It ends on a meaningful still picture**, and that still picture is the picture everywhere
  else. Draw the end; the movement only says where a part comes from.
- **One action, at most two subjects** (two people walking out together count as one action).
- **The card is the frame, not the picture's square** (the owner, 23 December 2026: "wanneer de hand
  zwaait verdwijnt deze door de rand half"). On the intro card a moving picture may go outside its
  120 × 120 square: left and right up to the card's edge, above some 20 units (on a
  phone the card keeps room for it, and a part that comes from far beside gets a smaller drawing: `pictureRoom` in FitScreen.ts), below at most 10 (then the text begins). Choose `dx`, `dy` and `turn` so that a face, a hand or a thing stays within
  that; only a sleeve may run off the card. The still picture must fit its square (motion lines
  too): everywhere else it is still cut off there. An arm from the side is drawn with a proper end
  to its sleeve, since the intro card shows it.
- **CSS only**: a part is wrapped in `<Move kind=… />` (`src/pictures/kit.tsx`), a `<g class="mv-…">`
  animated by `@keyframes` in styles.css with only a `from` frame. No SVG `<animate>` (SMIL), no
  `requestAnimationFrame` (except in a film, see "Films"). So with the phone's "less motion" and with "Rustig scherm" (both:
  `animation: none !important`) nothing moves and the still picture is all there is.
- The kinds: `from` / `slow` / `fast` (slide in from `dx`, `dy`: 1.2 s, 2 s, 0.5 s), `drop` (a
  slide speeding up, 0.7 s: with `tip` it makes one fall, see "vallen"), `then` (the slide of `from`,
  but after it: a second step, see "voordoen"), `steps` (a slide in three stops of 0.6 s: counting,
  see "tellen"), `turn` and `tip` (turn `turn` degrees back into place around the point `at`, in
  picture units: 1.4 s, or 0.7 s speeding up as a fall), `grow` (from its left edge, 1.6 s), `sag`
  (sinks onto its bottom edge from `grow` times its height, 2 s: see "lek"), `show` (fades in at the
  end: a tick, a mark). A joint chain nests: ankle → knee → hip → shoulder (each `turn` inside the one before; "tillen" did this until style B). A pose
  that is bent in the still picture bends from straight with `Bend` (group24, see "bukken"); a
  part that goes round another (two shift cards swapping) turns around the middle and back around
  its own centre (`Arc`, group37, see "ruilen").
- At most two steps one after the other (`from`, then `then` or `show`): the whole picture is still
  within 3 s.
- An abstract word whose still picture says too little gets `picture: 'motion'`: the picture is on
  its intro card only, never in a picture choice or a match (like `'hook'`).

The trial words (tests/motionPictures.test.ts): glad, tillen (redrawn: the safe way, knees bent and
the box close to the body, no longer above the head; in style B, 2 December 2026, a worker in that squat
with the up arrow, which rises once), ontruimen (`'motion'`), inchecken and
uitchecken (one slide: to the reader, away from it), bijna (`'motion'`, next to the full bar of
afmaken), langzaam and snel (one slide: 2 s for the snail, 0.5 s for the shoe; each keeps its own
still picture so the two stay apart in a picture choice) and te laat (the hands run on from 8:00,
Bram comes in, as on "op tijd"). Measure whether pairs are mixed up less often, and ask learners who
read little whether the movement helps or distracts, before more words move.

The second round (the owner's "go on", 5 November 2026; the same limits):

| Group | Word | What moves |
|---|---|---|
| Body | vallen | Bram drops in from above and tips over backwards (`drop` + `tip`); "gevallen" stays still |
| Body | bukken | redrawn the safe way (knees bent, back straight, no longer bent over at the waist): Amina goes down from standing to a squat at the low plant |
| A to B | inklokken / uitklokken | the card goes to the time clock, then the badge's arrow goes in at the door (or out of it) |
| A to B | inloggen | the door swings open and the arrow goes in |
| A to B | uitloggen (`'motion'`) | the same laptop: the account (avatar) and a red arrow come out of the door |
| A to B | ruilen (`'motion'`) | Bram's and Jada's shift cards (sun, moon) change places, one over the top, one underneath |
| A to B | versturen (`'motion'`) | the envelope leaves the laptop's screen to the top right |
| A to B | doorgeven (`'motion'`) | a note goes from Jada's hand to Henk's |
| A to B | sorteren | the red tomato goes left, the green one right, from Jada's hands |
| A to B | ophalen | Jada walks in from the left to the child at the daycare and takes its hand |
| A becomes B | uitzetten | the finger comes to the button, then the lit screen goes dark (one fade) |
| A becomes B | automatisch (`'motion'`) | a sliding door opens with nobody near it |
| A becomes B | verbeteren (`'motion'`) | the pen comes to the wrong row; the cross becomes a tick |
| A becomes B | lek | the tyre sinks onto its flat bottom, the rim with it; then the hiss lines |
| A becomes B | mengen | the two bottles tip over the bucket, then the streams and the cross (no cloud: it would look like "de damp" of the same lesson) |
| Time, order | eerst / daarna (`'motion'`) | a list of two jobs: the hand comes to the top one and it gets its tick / the hand goes on down to the bottom one and it gets its tick |
| Time, order | voordoen (`'motion'`) | Henk puts a box on his stack, then Jada does the same (`then`) |
| Time, order | verlengen (`'motion'`) | the contract's bar on a row of weeks grows past its old end (dashed) |
| Time, order | tellen (`'motion'`) | a finger taps three boxes one by one (`steps`) |
| Time, order | herhalen | the loop in Bram's speech bubble goes round once more |

The last round (the owner: "do the rest of the words where movement helps", 5 November 2026): the
report's "later" list and a pass over all 630 words (no words were added since the report's list),
by the same rules; in doubt, not.

| Word | What moves |
|---|---|
| opruimen | the hand lowers the wrench into the crate, then the sparkles |
| afruimen | the top plate goes up from the table onto the stack on the tray |
| inpakken | the two hands lower the product into the box |
| afpakken | the passport goes from her open hand away to his, at an even pace (nothing rough): away from someone, which "pakken" does not say; "pakken" stays still |
| kiezen (`'motion'`) | three cards (kinds of work): the finger goes along and stops at the middle one, then its ring and tick |
| beter | the green arrow rises from low to high, then the sparkles (getting well again, not a feeling) |
| duren | the hourglass runs: the top sinks, the heap grows (`sag`) |
| verhuizen | the box comes out from the old house on its way to the new one |
| vergrendelen | the padlock's shackle snaps shut, then the lines: to lock (the action; "op slot" stays the still padlock) |

Not moved in the last round, with the reason (many of these move since round 4, below: an action is no longer "already clear standing still"):

- **Already clear standing still, movement adds little** (in doubt, not): pakken, opschrijven,
  tekenen, stemmen, oogsten, vakken vullen, afkeuren, luchten, stoffen, spoelen, typen, klikken,
  ophangen, appen, posten, delen, terugbellen, inspreken, handen wassen, zoeken, vinden,
  laten zien, optellen, repareren, overwerken, klaarleggen, reageren, nalezen.
- **"afmaken"**: the still counterpart of "bijna" from the trial (a full bar with a tick); it stays
  still so that the two can still be told apart and the trial stays measurable.
- **Time words** (volgende week, vorige week, overmorgen, morgen, het uur, het kwartier, de minuut):
  the drawn week strips and clocks already say it; the clock of "duren" is the one that runs.
- **Up a level** (doorstromen, verder komen): a figure going up a step would be the same picture
  for two words in two lessons, and could read as "de trap".
- **Things** (helm, heftruck, kraan, hefbrug, lopende band, machine, boor), **blinking or
  flashing** (alarm, stoplicht, bellen, noodstop, storing), **harsh pictures** (bloeden, snijden,
  zagen, slijpen, vonk, aanraken, pesten), **rights, money and feelings** (cao, toeslag,
  uitbetalen, terugbetalen, betalen, pinnen, boos, bang, somber, misschien, gebeuren, proberen)
  and **"nog niet"** (it would look like "bijna"): as in the report.
- The **kl.\*** words (the mouth already moves) and the sayings (zg.\*).

Left out: "beginnen" (a start button on a machine, not the scene of "uitzetten"; a machine
starting would say more than "to start" your shift). In every `'motion'` word the still picture
would say too little or look like another word of its lesson, so it never stands in a picture
choice; the people in those pictures are cast heads, not busts, so the word's voice stays the
same (`pictureCast`).


### Gereedschap en machines: de beweging laat de functie zien (22 november 2026)

The owner's choice (22 November 2026): **a tool or a machine may move when its function is a movement
and a short movement makes clear what it is for.** The still picture of a pipe cutter, a hoist or a
pressure gauge shows the thing; the movement shows what you do with it: the cutter goes round the pipe,
the hoist lifts the load, the needle swings to its value. This widens the first rule ("only where the
meaning is a movement") for tools and machines; the list of "things" above stays still where a movement
would only decorate (a helmet, a forklift standing there).

All other limits stay: only on the intro card, short (since 23 November 2026: three rounds, under 5 s), at most two steps, ending on the still
picture (which does not change), CSS only, nothing moves with "less motion" or "Rustig scherm". In
doubt, not: a tool whose function a movement does not make clearer stays still.

The first round (the tools of the sector units of 20–22 November 2026) is listed in
tests/motionPictures.test.ts (MOTION_FUNCTION), with what moves per word in the pictures' comments.

### Ronde 4: elke handeling en elk gebruik beweegt (22 november 2026)

The owner looked at "zagen": the saw stood still with two arrows, and he expected it to move. "Zagen is
an example of a picture where I expected movement ... there are probably many others." So the rule is
now: **a picture moves when its meaning or its function is a movement or an action**, and a short
movement shows that more clearly than the still picture. Actions (zagen, boren, snijden, duwen,
trekken, vegen, wassen, vullen, opendoen, betalen, typen ...), tools in use (the hammer strikes, the
saw saws along its blade, the drill bit's flutes run so it seems to turn, the pliers close), things
that open or close, fill or empty, go on (a lamp: one fade, never a blink), and pictures that showed a
movement with arrows or motion lines. The arrows stay: the still picture needs them.

Still stay still: things that just are (a helmet, a building, a vehicle as a noun: bus, trein,
vrachtwagen; but "parkeren" and "proefrit" move), places (boven, beneden), people, documents,
feelings and states, colours and numbers, the time words, money as a noun (huur, borg, netto,
belasting), anything that would blink or flash (alarm, stoplicht, onweer, camera), "afmaken" (next to
"bijna"), "pesten", and the kl.\* and zg.\* words. Also left still where no kind of `Move` can show the
use well: a screwdriver or hex key (turning about its own axis), the rocker switch, "afkoelen".

All other limits are as before: only on the intro card, once, at most two steps, ending on the still
picture, CSS only, nothing with "less motion" or "Rustig scherm". All 725 still pictures were looked at
in six groups; 165 move since this round (and "zagen" itself). The list is MOTION_ROUND4 in tests/motionPictures.test.ts,
and a line above each picture says what moves.

### Lang genoeg om te zien (23 november 2026)

De eigenaar: "de beweging is erg minimaal, waardoor de gebruiker niet lang genoeg de functie van het
object kan zien". Daarom twee dingen:

- **Drie rondes**: elke beweging speelt drie keer (een tekening in twee stappen twee keer). Aan het eind
  van elke ronde staat de tekening even stil, zodat het oog ziet waar het deel eindigt. Samen blijft het
  onder de 5 seconden (WCAG 2.2.2: langer zou een pauzeknop vragen). Een ronde is 1,5 s (twee stappen:
  2,2 s). Een tik op de luidspreker speelt het opnieuw. "Zeg het hardop" wacht alleen op de eerste
  ronde.
- **Groot genoeg**: een schuif is minstens 20 eenheden, een draai minstens 25 graden, een groei begint
  bij 0,5 of minder. De te kleine bewegingen van de eerdere rondes zijn groter gemaakt.

Kalm en "minder beweging" zetten nog steeds alles stil; de tekening is dan haar stilstaande zelf.

### Altijd één keer (20 december 2026)

De eigenaar zag de helm bij "dragen" op het hoofd zakken, terugspringen, weer zakken en weer
terugspringen: "Terugspringen" en "Te vaak herhaald". Daarom speelt sinds deze dag **elke** bewegende
tekening haar beweging **één keer, rustig** (3 s, twee stappen 3,6 s) en blijft dan stil staan op de
stilstaande tekening. Er is geen sprong terug meer. Heen-en-weer (zwaaien, stoom, geluid) speelde al
één ronde en blijft zo. Wie het nog eens wil zien, tikt op de luidspreker. `<Move once>` verandert
sindsdien niets meer; het staat er nog als aantekening van wat de tekening laat zien. De regels
hieronder (één keer of drie keer) gelden niet meer.

### Eén keer of drie keer (23 november 2026)

De eigenaar: "bij goedemorgen zie je drie keer de zon omhoog gaan. Dat is nogal vreemd. Ik zou de zon
rustig omhoog laten gaan." Herhalen past bij het gebruik van een ding, niet bij een gebeurtenis:

- **Eén keer, rustig** (`<Move once>`: de hele tekening speelt één ronde van 3 s, twee stappen 3,6 s):
  een gebeurtenis of een verandering die één keer gebeurt en een eind heeft. De zon komt op, een deur of
  deksel gaat open of dicht, een lamp gaat aan, iets valt, morst of loopt vol, iemand komt aan of
  parkeert, iets wordt verstuurd, gegeven of neergezet, inloggen en betalen, één keuze, opstaan, en een
  last die een machine optilt (krik, hefbrug, tillift, kraan, heftruck).
- **Drie keer** (zoals sinds deze dag): gereedschap en machines aan het werk en wat je in het werk
  steeds opnieuw doet. Zagen, hameren, vegen, boren, een meter die uitslaat, een band die loopt,
  zwaaien, typen, druppelen.
- Bij twijfel: vertelt de tekening een verhaaltje met een eind (voor → na), dan één keer; laat ze een
  ding aan het werk zien, dan drie keer.

### Ronde 5: wat van nature beweegt (23 november 2026)

De eigenaar: "Van mij mogen meer afbeeldingen beweging krijgen. Bijvoorbeeld de bus die je dan toch
ziet rijden." Wat in het echt beweegt, mag dat nu ook op de woordkaart:

- **Voertuigen** (bus, trein, vrachtwagen, auto, fiets, ambulance, kar …) rijden **één keer** rustig
  binnen en stoppen waar ze getekend staan; de schaduw en de weg blijven staan.
- **Dieren** lopen, kruipen of vliegen naar hun plek: één keer.
- **Rook, stoom, damp, regen en druppels** gaan steeds door: drie rondes. Ze komen van achter het ding
  vandaan (de stilstaande tekening verandert niet).
- **Wind** (een vlag) en wat **draait** of **uitzendt** (een wiel, geluidsgolven): drie rondes.

Stil blijven: personen, gebouwen en plaatsen, documenten en borden, gevoelens en tijd, en alles wat
zou knipperen. 63 tekeningen bewegen sinds deze ronde (MOTION_ROUND4 in tests/motionPictures.test.ts).

### Ronde 6: handelingen die nog stilstonden (27 december 2026)

De eigenaar: "Maak animatie van afbeeldingen waarbij beweging voor meer duidelijkheid zorgt." Alle plaatjes op
de woordkaart die nog stilstonden zijn nagelopen: 55 bewegen sindsdien (MOTION_ROUND6 in
tests/motionPictures.test.ts), vooral uit de onderwerpen die na ronde 5 kwamen. Boven elke tekening staat wat er
beweegt. De stilstaande tekening is dezelfde gebleven.

- **De handeling zelf**: opvegen, krabben, aaien, borstelen, plukken, steken, plakken, voeren.
- **Een verandering van A naar B**: verzetten (de afspraak gaat naar een andere dag), palletruil, optellen, zwaarder.
- **De weg**: rechtdoor, linksaf en rechtsaf (eerst rechtdoor, dan de bocht), omlopen, wegwijzen.
- **Iets gaat mis**: uitglijden, omvallen, verschuiven, wiebelen.

Stil gebleven, omdat beweging het niet duidelijker maakt of niet goed te tonen is: vouwen, knielen, hurken, koken,
voetballen, draaimolen, wasmachine, overgeven, bijten en alles wat zou knipperen.

### Films: het lichaam en het ding bewegen zelf (27 december 2026)

De eigenaar over ronde 6: "Het is niet echt een animatie, met een verplaatsing. Ik wil echte animaties." Een
tekening die alleen verschuift is dus niet genoeg. `Film` (src/pictures/film.tsx) tekent het plaatje voor elk
moment opnieuw: `draw(t)`, met `t` van 0 (begin) tot 1 (het stilstaande plaatje, dat overal elders staat).

- De klok is een CSS-animatie (`mvF-clock`), dus een film wacht op het woord en stopt bij "Rustig scherm" en
  minder beweging, net als `Move`. Alleen films gebruiken `requestAnimationFrame`.
- Lopen: `loop()` in src/pictures/gang.ts. De voet op de grond staat stil terwijl het lichaam verder gaat; de laatste
  stap is precies de stilstaande houding. Knie en elleboog: `gewricht()`. Houdingen achter elkaar: `pose()`.
- Kant-en-klaar: `Loopt` (src/pictures/loopt.tsx) is een `Figure` die komt aanlopen, `Doet` (doet.tsx) een `Pose` die
  langs een paar momenten naar zijn houding gaat (bukken, tillen, vallen), `Strijkt` (film.tsx) een hand die een paar
  keer strijkt, veegt of borstelt. Armen die recht hangen: `HANGT`, anders kruisen ze voor het lichaam.
- Wielen: `Rol` (src/pictures/echt/bouw.tsx) om spaken, gaten of bouten. Ze rollen mee zolang het voertuig met `Move`
  binnenrijdt, vooruit of achteruit, en staan stil als het stilstaat. Geef een velg iets waaraan je het rollen ziet.
- Gereedschap: `Strijkt` met `zaag` blijft op het werk (zagen, schuren, raspen, typen); zonder `zaag` tilt de hand op
  over `op` en begint opnieuw (harken, krabben, vegen).
- Armen: `Reikt` (src/pictures/reikt.tsx) is een `Bust` waarvan de eerste arm langs `momenten` naar zijn plek gaat (hand
  opsteken, drinken, kammen); elleboog, bovenarm en wat hij vasthoudt gaan mee. `Schrijft`: de lijn komt uit de pen.
- `Langs` (film.tsx): een hand of ding langs een paar plekken, zoals eerst naar de doos en dan met het blik omhoog.
- Niet mechanisch (de eigenaar, 27 december: "nog best mechanisch"). `pose()` loopt door langs de momenten en stopt alleen
  waar het lichaam keert of rust. `Reikt` draait in schouder en elleboog, de hand komt na en veert uit (`veren()`), het
  lijf en het hoofd doen mee (`lijf`, `zak`, `tilt`). Eerst een kleine beweging terug, dan de echte. Wie tilt: eerst de
  benen, dan de rug, en het gewicht komt na. Hakken en slaan: `Strijkt klap`, langzaam omhoog, snel neer, nooit gelijk.
- Een voet, hand of wiel blijft vast aan het lichaam of het ding. Bekijk een film beeld voor beeld.
- De vormen blijven gelijk van moment tot moment, alleen hun plaats verandert: anders klopt het licht niet.

### Handen en beweging afgekeken van echte mensen (27 december 2026)

De eigenaar: "bewegingen die mechanisch uitzien, handen die niet juist grijpen". Na een proef koos hij: afkijken van
echte mensen. Die plaatjes staan in `src/pictures/mens/`.

- `HandEcht` (hand.tsx) tekent een hand die om het ding sluit. Er is een vaste set grepen in `handen.json` (fles, kam,
  mes, zaag, sleutel, bel, open, draag, rust, plat, wijs, bol): gebruik die opnieuw, een nieuwe greep kost ongeveer 2 kB. `omDing()` zegt
  waar de pols komt als het handvat vastligt. Het ding ligt onder de vingers (`onder`) of is al getekend.
- `Onderarm`: een hand met mouw voor een plaatje van dichtbij. De elleboog ligt buiten de kaart, waar de mens staat.
- `Gemeten` (meet.tsx) is een `Bust` waarvan de arm een opname volgt, `Lijf` een heel mens. De opnames staan in
  `clips.json`, 15 beelden per seconde. Kies het begin en het eind zo, dat het laatste beeld het stilstaande plaatje is.
- De andere hand is dezelfde greep met `spiegel`. Kies de greep op de duim: `sleutel` en `mes` zien we op de rug, `zaag`
  op de vingers. De duim ligt aan de werkkant, de arm komt uit de richting van de mens.
- Voor een hand die wrijft of trekt is alleen het ritme gemeten (`veeg`, `snij`, `zagen`, `trekken`): een rij getallen
  van 0 tot 1. Een ladder of leuning staat stil: `pak` van `Lijf` legt de handen erop.
- Een opname is niet heilig: een voet staat op de grond, een hand blijft op de steel (`samen`), niets gaat door iets heen.
- De handeling klopt ook technisch, zoals een vakman het doet (de eigenaar, 28 december 2026: "metselen moet dan ook
  technisch kloppen"). Zoek de volgorde op voordat je tekent. Een sleutel draait de moer mee en gaat los voor een nieuwe
  slag, een ladder staat onder 75 graden, een borstel gaat met de haren mee en is op de terugweg los.
- De bronnen staan in THIRD_PARTY_NOTICES.md.

### Ronde 8: per tekening bekeken of een film helpt (28 december 2026)

De eigenaar: "beoordeel of een animatie van de tekening van meerwaarde is. Zo ja maak een animatie." Een film
helpt als het woord een handeling, een beweging of iets wat verandert is. Een ding dat stilstaat blijft stil.

- Wat valt, valt steeds opnieuw: regen, sneeuw en stromend water met `Valt`, een lek met `Drupt` (de druppel
  zwelt, laat los, versnelt en maakt een kring), een lamp die knippert met `Knippert`, een vlam met `Brandt`
  (`src/pictures/film.tsx`).
- Eerst de oorzaak, dan het gevolg: de vinger drukt, dan pas gaat de lamp uit; de hand duwt, dan pas toetert het.
- Een hand hoort bij wat beweegt: wie een sleutel draait, een bed omhoog doet of een doos tilt, heeft de hand
  de hele film aan het ding.
- Een film staat niet in een bestand dat op het eerste scherm laadt (group1, 2, 18, 35, 51, groupAbstract).

### Vakhandelingen kloppen technisch (28 december 2026)

De eigenaar: "let er op dat de handelingen ook technisch correct in beweging worden gebracht. Dus bijvoorbeeld metselen
moet dan ook technisch kloppen." Een film van een vak laat zien hoe iemand die het geleerd heeft het doet, in die volgorde.
Deze plaatjes staan in `src/pictures/vak/`, met gedeelde delen in `delen.tsx` (`Vat`: hand met onderarm om een handvat,
`langs`: getallen langs momenten, `Tot`: wat er achter het gereedschap al klaar is).

- Zoek eerst op hoe het hoort: volgorde, richting, hoek, welke kant van het gereedschap. Schrijf dat in de regel boven het plaatje.
- Het gereedschap doet het werk: verf, lijm, lijn of spaan komt precies waar kwast, kam, potlood of beitel net is geweest.
- Een zaag snijdt op de duw, en zakt per haal dieper. Een schaaf gaat los van het hout terug. Een boor draait rechtsom en
  de groeven lopen naar de machine toe. Een nijptang rolt over zijn ronde bek. De luchtbel gaat naar de hoge kant.
- Metselen: specie uitspreiden, steen erin, aandrukken tegen de vorige, uitgeperste specie afsnijden. De rei gaat van onder
  naar boven. Aftekenen: vinkje, haak ertegen, lijn, kruis op het afval.
- Zagen en meten met een stuk werk erbij: wat gezaagd wordt staat met zijn kop naar ons toe, het blad zakt erachter.
- Een film duurt met zijn begin hooguit 5 seconden (test). Bekijk hem beeld voor beeld, ook de laatste.

### Safety signs are the real ones (26 December 2026)

The owner asked whether the earplug sign was right, and to check that the signs exist. A sign in a picture is the sign that hangs on a real work floor: shape, colours and symbol as in ISO 7010, with GHS diamonds for substances. Lay it next to the real one before drawing. The shared pieces are in `src/pictures/echt/borden.tsx`:

- Mandatory: a blue disc with a **white** symbol only. No coloured object in the disc; the real thing may lie in front of it (de oordoppen).
- Warning: a yellow triangle with a **black edge** and a black symbol (`Waarschuwing`). The white triangle with a red edge is a road sign (het gevaar).
- Prohibition: a red ring and bar, black symbol. A person who may not enter: the walking man (P004), not the road sign for vehicles.
- The stop sign (de stop) is the real one with the word on it (the owner, 26 December 2026: a sign with a hand does not exist). It is an exception to "No text in pictures".
- Escape and first aid: green with a white symbol; the man runs through a door.

### Not the cast for a bad example (26 December 2026)
Bram, Amina, Henk and Jada set the example. Somebody who smokes, vapes, bullies or swears is a stranger (`roker` in
`echt/tiende.tsx`, `<Figure who="stranger" trui={JAS}>`), "want ze hebben een voorbeeldfunctie" (Xavier).

## Where an arm comes from

The owner, 26 December 2026: a hand "comes from below, that is just not right", and a screwdriver held the wrong way round.

- An arm comes into the picture from where the person stands: beside a door, behind a workbench, in front of a shelf. Not straight up from the bottom edge because there is room.
- A tool in a fist: the thumb is on the side of the tool's working end. Something with a handle is held by the handle.
- A phone, a card, a clipboard or a sheet whose front we see: the fingers are behind it, only the thumb in front (`vel`, on a bust `reach` with pose `vel`). Fingers over the screen are wrong (the owner, 26 December 2026). `hold` is for round things: a bottle, a spanner, a radio.
- A key, a knock or a push is shown from the side, so that you see the hand touch the door.
- A hard hat on a head is `HelmOp` (`src/pictures/bust.tsx`): it is turned with the head. `HardHat` is for a helmet that lies somewhere.
- Cars stand along the road: turn the road, not the cars.

## Template

```tsx
import type { JSX } from 'react';
import { Box, Arrow, Ground, PAL } from './kit';
import { HardHat } from './gear';

export default {
  // "omhoog": up — a box going up
  'w.omhoog': () => (
    <g>
      <Ground cy={104} rx={30} />
      <Box x={30} y={52} w={48} h={40} depth={14} />
      <Arrow from={[96, 92]} to={[96, 26]} color={PAL.sky} />
    </g>
  ),
  // "de helm": the helmet — the shared hard hat, never a drawing of your own
  'w.helm': () => (
    <g>
      <Ground cy={103} rx={42} ry={4.5} />
      <HardHat x={60} y={81} s={1.06} strap />
    </g>
  ),
} as Record<string, () => JSX.Element>;
```

## Geheugenplaatjes: wanneer helpt een tekening bij een moeilijk woord?

A picture can do one of two jobs (the owner's question, 2 November 2026):

1. **Explain**: the picture alone says which word it is (de helm, op slot). It may be used anywhere,
   including "Which picture is it?" and the match cards, so it must not look like another word of the lesson.
2. **Help to remember**: the help-language gloss says what the word means; the picture is a hook to
   hang the word on (de huur, de borg, bruto). `Word.picture: 'hook'`. It is shown on the word's
   intro card only, never in a picture choice, a match, the path or a lesson icon
   (`src/lib/wordPicture.ts`: `hasPicture` for job 1, `introPicture` for both).

Four steps from concrete to abstract:

| Step | Kind of word | Example | Picture |
|---|---|---|---|
| 1 | a thing | de helm, de stekker | yes, job 1 |
| 2 | something you can see happen | op slot, kapot, tillen | yes, job 1 |
| 3 | abstract, with one fixed, familiar scene | de huur, de borg, de boete, het verlof, bruto/netto | yes, job 2 (`'hook'`) |
| 4 | purely abstract or ambiguous | het recht, eerlijk, misschien, de cao | no (`picture: false`): the example sentence and the sound do more |

A memory picture must pass three questions:

1. **One scene.** Readable at a glance: no strip of steps, no symbol you must learn first (§, ⚖️, a mayor's chain).
2. **From the learner's own working life.** Would an order picker or a cleaner recognise it?
3. **Not misleading.** Could someone take a wrong meaning from it? ("het recht" as a judge's gavel suggests a court case: no.)
   Check a Belgian twin too: `be.w.wachtdag` ("het gewaarborgd loon") keeps no picture, because the
   struck-out coin of "de wachtdag" would say the opposite.

Simple test with two or three learners or coaches:
- the right word is picked from the lesson's words with the picture alone → job 1;
- only with the gloss does the picture make sense → job 2;
- even with the gloss it is odd or misleading → no picture.

The first eleven memory pictures (`src/pictures/group34.tsx`): de huur, de borg, de boete, het verlof,
de wachtdag, bruto, netto, de feestdag, de allergie, de belasting, de zorgverzekering.

### Meer woorden met een plaatje (9 December 2026)

The owner: "more words get a picture, unless it only causes more confusion". Of the 410 words
without a picture, the first round (`src/pictures/groupBeeld.tsx`) gave 19 one:

- **Job 1** (the picture says the word): de hulpdiensten (fire engine, police car and ambulance),
  uitvallen (the train with a red cross).
- **Job 2** (`'hook'`): welkom, onder vier ogen, uitbetalen, de toeslag, het ontslag, de reisplanner,
  achteraan, vooraan, klaarleggen, onder spanning, spanningsloos, de millimeter, aanwezig, afwezig,
  een momentje, op, groot genoeg. Most have a scene that would explain them, but a word of the same
  lesson looks too much like it in a choice (de meetlat / groot genoeg, de stroom / onder spanning,
  het roerei / op), or they come in a pair that only reads side by side (aanwezig / afwezig).

Where it fits, a new picture reuses the app's own drawing of a thing (the train, the ambulance, the
door mat), standing still (`Reuse` in groupBeeld.tsx): its movement belongs on its own intro card.

A third round (the owner, 12 December 2026: "maak zelf de afweging" over every word without a
picture): 24 memory pictures in groupHookA-D.tsx. Feelings and doing: je zorgen maken, ineens,
twijfelen, vriendelijk, het geduld, druk, proberen. Talking it over: de oplossing, de kritiek, het
verbeterpunt, de agenda, de beurt, nadoen. Safety: onveilig and veilig (a pair: the same ladder),
er is iets mis, onbekend (the caller), wegblijven, de keuze. The roster: de wijziging, beschikbaar,
aanvragen, tijdelijk (a pair with het vaste contract), vrij. Eerlijk stays without: it means both
"fair" and "honest", and a picture shows only one.

Still without a picture, on purpose (step 4): the small words (niet, geen, dus, hoe), the verb forms (ik ben, gedaan, ging), feelings with no plain scene (somber and heimwee: since 16 December a memory picture), and rights,
laws and bodies (het recht, de cao, de Arbowet, de vakbond, het UWV), where a picture would point to
a wrong meaning.

Candidates for a next round (one plain scene, to check against their lesson first): de bijrijder,
wachten, aanspreekbaar, inwerken, onderbreken, de vraag, de rusttijd, de verkiezing,
verdwalen, wissen, installeren, de update, de overdracht, slagen and gezakt. (Onderbreken and de
vraag went into the Gesprek family below.)

### Abstracte woorden in families (9 December 2026)

The owner: "think about picturing abstract words without it causing confusion", then "work out all
families". 31 abstract words got a memory picture (`'hook'`, `src/pictures/groupAbstract.tsx`). The
rules:

1. **Build on codes the learner already knows.** The conversation of "vragen" (Bram left, Henk
   right, a bubble each), the calendar of "morgen" and "vandaag", the round signs of the work floor
   (blue: you must, green: you may).
2. **One template per family; only one thing changes.** That one change is the word. Learners see
   the template again and again, and learn to look for the change.
3. **The meaning lies in the difference.** So a family picture is never the answer of a picture
   choice or in a match (`'hook'`): the intro card shows it next to the gloss.
4. **Reserved meanings.** Within these families: a yellow glow = who or what is meant; a green round
   sign = mogen; a green tick in a bubble = "dat klopt"; a blue tick = done; an orange dot on the time
   line = the thing; a dashed outline = not (yet) there.
5. **Grammar words and rights stay without** (dus, want, omdat, niet, geen; het recht, de cao): a
   picture would point to a wrong meaning.

The families:

| Family | Template | What changes | Words |
|---|---|---|---|
| Wie | Bram talks to Henk | where the yellow glow is | ik, jij, wij, ze |
| Borden | round work sign | colour and sign; with Bram in the glow for "ik" | moeten, mogen, verplicht, ik moet, ik mag |
| Gesprek | Bram and Henk, bubbles | the bubbles | dat klopt, de vraag, onderbreken, uitpraten, doorvragen, het misverstand, de uitleg |
| Tijd | calendar (days); time line with a clock on "now" | where the orange dot is | gisteren, vanochtend, nu, meteen, straks, later, al, nog niet, altijd, nooit |
| Hoeveelheid | a glass with a line; boxes | how full, how many | genoeg, te veel, meer, meer dan, alles |

Ik, jij, wij and ze had no picture by the owner's choice of 5 December 2026; the owner's request of
9 December 2026 to work out all families overrides that for these four.

### Alle tekenbare woorden, in porties (16 December 2026)

The owner: "Ik wil voor alle woorden een afbeelding tenzij het alleen maar verwarrend is", in
portions. Of the 388 words still without a picture, about 145 can get one; about 240 stay without
(the small words, verb forms, laws and bodies, money terms: a picture would point to a wrong
meaning). The new drawings live in `src/pictures/beeld2/`, one file per word, gathered by
`src/pictures/groupBeeld2.tsx`. Each portion is drawn by five drawers and checked by one critic
against this guide, at 160, 120 and 48 px, light and dark.

- **Portie 1, gezondheid, ziek zijn en verlof** (25 words): all memory pictures (`'hook'`), as a
  word of the same lesson would look too much like them in a choice (the leave kinds all share the
  calendar; drukte and werkdruk share the boxes). Somber and heimwee, kept without on 12 December,
  now have a plain scene (a grey calendar of rain clouds; a thought of home), shown on the intro
  card only. One explains itself: the Belgian "het ziektebriefje" (BeLine `picture: 'own'`, its
  own drawing whatever the Dutch "doorbetalen" has). The Belgian "het zorgverlof" means the
  birth leave there, so it keeps the drawing of the Dutch geboorteverlof (`samePicture`).
- **Portie 2, opleiding en stage** (20 words): all memory pictures, in small families that
  continue drawings the learner already knows: slagen and gezakt are the exam of "het examen" with a
  green tick or a red cross; zelfstandig is the scene of "de begeleider" with Henk as a dashed
  outline (not there); de praktijkopleider and de stagebegeleider share one template (Jada and her
  guide in the yellow glow, a badge with the company hall or the school); aanmelden and de open dag
  share the school. The Belgian twins that mean the same keep the Dutch drawing (`'same'`: laten
  erkennen, de studentenjob, de snuffelstage, inschrijven, de opendeurdag, de mentor); "de
  praattafel" has a memory picture of its own (BeLine `picture: 'hook'`, new), and "het CLB" (in
  the place of het leerbedrijf) stays without, as the company hall would point to a wrong meaning.
- **Portie 3, online, contact en gegevens** (25 words): one explains itself, de geboortedatum (a
  calendar with one day marked and a sleeping baby; no other word of its lesson has either). The
  rest are memory pictures in families of one template where only the meaningful part changes:
  the form of "invullen" (het verplichte veld: an empty field with a red frame and an asterisk, a
  drawn symbol the gloss names; de postcode: 4 + 2 blocks and a house; de hoofdletters: tall blocks
  in separate boxes and the shift key, as letters may not be drawn); the pass of "verlopen" (geldig:
  a green badge with sand still running; de verloopdatum: a calendar with the last day marked); one
  mail window (het onderwerp, beste, nalezen); one login window (het account, de gebruikersnaam, de
  inlogcode); pairs (de groet / beste: a glow and a waving hand at the end or the start; online
  zetten / wissen; de update / installeren; de boodschap / noemen). Doorsturen is the template of
  "verhuizen" with a letter in place of the box. The Belgian "de huurwaarborg" keeps the drawing of
  de borg (`'same'`).
- **Portie 4, maatschappij, buurt en klanten** (19 words): all memory pictures, mostly continuing a
  drawing of the same lesson: de verkiezing and de stempas use the ballot box of "stemmen" (the
  stempas is an envelope with a card, so it serves the Belgian "de oproepingsbrief" too); de
  gemeenteraad and de burgemeester stand before the town hall of "de gemeente" (no mayor's chain:
  a symbol to learn first); onderhandelen sits at the table of "de ondernemingsraad"; het grapje has
  the layout of "de opmerking", with the listener laughing (equal colleagues, no touching: it does
  not make harassment look funny); kennismaken is the handshake of "begroeten" with two name cards;
  de overlast is the speaker of "het lawaai" through a wall; het vrijwilligerswerk is the tabard of
  "de vrijwilliger"; vandaag nog is the Tijd family's time line. Lid worden has no union symbol (de
  vakbond stays without). The Belgian twins of be.u.society keep the Dutch drawing (samePicture),
  except de gemeenteraad and de burgemeester: their town hall flies the Dutch flag, so they have
  their own drawing on the same template with the Belgian town hall of be.w.gemeentehuis
  (beeld2/be-burgemeester.tsx, be-gemeenteraad.tsx; the owner, 16 December 2026).
- **Portie 5, afronden, baanverlies, ploegen, samenwerken en tijd** (21 words): all memory
  pictures, again in pairs on one template: de overdracht / aflossen (Bram and Jada at the machine:
  talking, then Bram leaving); werkloos / de baan (Jada with the job card of "de werkzoekende", a
  red cross or a proud face); overdoen / vergeten (Jada with her checklist); de werkdag / achter
  elkaar share the orange of "eerder weg" (working time on the clock, six days in a row on the
  calendar). De rusttijd is the bed of "slapen" with the alarm clock where the moon was and the hard
  hat ready; missen is the cloud of "het heimwee" with a colleague in it; bijwerken is the cv with
  the round arrows of "de update"; rustig and afmelden use the Gesprek family (a long even wave; the
  blue done tick). Opzeggen is the contract cut in two (the gloss says it is done with a letter).
- **Portie 6, the rest: talking, feedback, applying, safety and animals** (19 words): all memory
  pictures. De lichaamstaal and het gebaar share one code, a talking bubble whose tail sits on the
  body or on the hand instead of the mouth, and look like none of the drawn signs in their lessons.
  Oplossen is "het misverstand" talked out (the same box in both bubbles, the blue done tick);
  bespreken is one bubble with two tails. Aanspreekbaar is the scene of "bewusteloos" with open eyes
  and an answer. Beschermen / voorkomen / de veiligheid share one Bram (a hammer bouncing off the
  helmet; a box pushed back on the shelf; the green tick of "veilig"). De zuurstof is air streams
  into a log fire, with no O2 letters. Het beoordelingsgesprek is the table of "het
  functioneringsgesprek" with stars on the sheet; voor gezien tekenen signs that sheet with an eye
  badge and no tick or thumb, because signing does not mean agreeing. De bijrijder is the car of
  "meerijden" with the Wie glow on the passenger; de eetlust / lusteloos are the lesson's dog at a
  full bowl or flat under the empty battery of "moe"; de dierziekte is the pig with green germs,
  not gory. With this portion every drawable word has a picture, in Belgium too (see portie 4).

### Ronde 7: ook waar het weinig toevoegt (21 December 2026)

The owner: "Kijk nog eens naar woordkaarten die wel een tekening kunnen gebruiken. Waar dit misschien
niet direct van meerwaarde is maar ook niet tot verwarring leidt", then "maak alles in 1 keer af".
The bar is lower than in the portions above: a picture no longer has to help much, as long as it
cannot point to a wrong meaning. All 79 are memory pictures (`'hook'`): only on the intro card, next to
the gloss, never an answer in a choice or a match, so they cannot mix words up in an exercise.
One file per word in `src/pictures/beeld2/`, gathered by `groupBeeld2.tsx` (portie 7 to 10).

- **Portie 7, tijd en hoeveelheid** (25): the Tijd family carries on (zo meteen sits between meteen
  and straks on the time line; geleden marks the stretch from the dot back to now; vanmiddag and
  vanavond put the sun of vanochtend later on its arc); morgenvroeg is the page of "morgen" with the
  alarm clock of "de rusttijd"; binnenkort and volgende maand use the week strip and the month sheet.
  Parttime / fulltime share one week (three or five orange work days); de rustdag is that week with
  one night-blue day; het seizoen a year sheet with the summer months piled with crates; de rijtijd a
  green band on a clock behind a steering wheel; de proeftijd the contract with its first month in
  the glow; de opzegtermijn the cut contract, the weeks still to work, the door. Groter, kleiner,
  sneller and net zo ... als follow the template of zwaarder and langer (future/compare.tsx): the
  same two things, only the glow moves. Minder mirrors meer; het totaal is the payslip with only the
  amounts and the sum in the glow; het aantal counts boxes with tally strokes (no digits).
- **Portie 8, geld** (23): the Coin, the CoinStack, the payslip and the month sheet the learner
  knows. A dashed coin means missing or unpaid (het tekort, de nabetaling, de achterstand,
  inhouden); a green arrow is money coming in, a red one money going out. De stagevergoeding comes
  from the company badge, not the school: the company pays it.
- **Portie 9, papieren, gegevens en controle** (18): the contact card of de gegevens (head, house,
  phone) also serves de klantgegevens, with the customer's photo and bag; het pictogram is a plain
  square plate that looks like none of the signs of its lesson; anoniem is a report whose sender is
  a dashed outline; de toestemming uses the Gesprek family with the blue tick.
- **Portie 10, school en loopbaan** (13): one staircase for niveau 2 (Jada on step two, in the glow)
  and doorstromen (Jada going up a step); de bbl is the work week with one school day; de herkansing
  the exam sheet with the round "again" arrow; het parlement a building with a half circle of seats,
  no flag.

Belgian twins: a Belgian word with the same meaning keeps the drawing (`picture: 'same'`: duaal
leren, afhouden, de woon-werkvergoeding); one with another meaning stays without (`picture: false`:
het secundair onderwijs, het volwassenenonderwijs, de VDAB-opleiding, de opzegvergoeding; and, as
before, terugkrijgen, het barema and de bijdrage).

Still without, on purpose (152 words): the small words and verb forms, words for thinking and
judging with no plain scene (de mening, logisch, de reden, normaal), rights, laws and bodies (het
recht, de cao, de wet, de vakbond, het UWV, de WW, de Belastingdienst, the allowances), the heavy
subjects where a drawing makes light of it or points at someone (geweld, bedreigen, uitschelden,
discriminatie, mensenhandel, uitbuiting, het slachtoffer, het strafblad, de drugs), and eerlijk (two
meanings).

## Who sits, sits (26 December 2026)

- A whole person who sits is a `Pose` on a real chair: the hip on the seat, the knee at the edge, the feet on the floor. Never loose legs drawn under a table.
- People drawn as a `Bust` behind a table are a close-up. The front of that table runs out of the picture at the bottom (`Voorkant` with `floor` past 120). A low table with short feet leaves no room for their legs.
- Better still (27 December 2026, the owner: "deze moeten nog beter"): the parts of `src/pictures/echt/aantafel.tsx`. We look down on the table top (`tafelvlak`, `kleedvlak`), a chair back (`leuning`) stands behind the shoulders, and both forearms lie on the table. On a sofa the knees show (`schootNavy`).
- Shoulders and hands at the table (27 December 2026, the owner: "schouders kloppen niet en handen met handen kloppen ook niet", "ze zitten te laag ten opzichte van de tafel"): use `Plaats` and `Armen` of `src/pictures/echt/tafelmens.tsx`. The table comes at the elbows, never at the chest. The sleeve runs on from the shoulder line and the upper arm hangs beside the body. A hand goes on in the line of its forearm, without a kink at the wrist. Jada's arms are bare below her T-shirt.
- The table is as wide as the people behind it: no body may show beside or under its top.
- A hand at your own face, or on what you point at with your back to us, shows its back: pose `rug` or `press`, not `fist` or `point`.

## The higher bar (27 December 2026)

The owner: "leg de lat nog iets hoger". A picture is good when all of this holds at 220 px:

- **Nobody is half a person.** Who is at a table shows both arms and hands on it (`Plaats`, `Armen`, a child `KindPlaats`,
  `KindArmen`); a table is `tafelvlak`, seen a little from above, never a flat front that hides the body.
- **A hand does something**: it holds, points, rests or carries, and its forearm runs to somebody or out of the picture.
- **Everything has depth**: a road, a wall, a cupboard or a car is seen from a corner, not straight from the front.
- **No plain shapes for real things**: no bare circle, bar or row of dashes where the thing itself can be drawn.
- **One moment, one idea**: at most two signs (arrow, tick, stripes) beside the thing itself.
- **It looks like the thing the learner meets** at work, in the shop or in the street.
- **Who writes**: `Schrijfarm` (`echt/tafelmens.tsx`); it turns the hand so that the wrist runs straight on from the forearm.
- **A handle goes through the fist, across the fingers**, never along the forearm: a hammer in a fist whose fingers stand
  upright lies level, and its end comes out on the other side of the hand.

**Leaves, tools and arms (27 December 2026).** A bush or a tree is never a row of round balls: `Kruin` and `loof` (`echt/groen.tsx`) give a crown a ragged edge with leaves that stick out, and `struik` (`echt/eenendertigste.tsx`) shows its stems. A long tool with two handles has a hand round each, with the fingers in front of the handle. A hand that works stays close to the body with the elbow bent: move the person nearer instead of stretching the arm.

**Who holds it, holds it** (posture, arms and grip, 777 pictures checked on 27 December 2026):

- A tool drawn as `children` of a `Figure` covers the far hand, so the handle seems to lie on the fist. Draw that fist
  again over the handle with `Vuist`, and a thumb over a board or tablet with `DuimVoor` (`src/pictures/vuist.tsx`).
- A sleeve runs on to the edge of the picture. It never stops in mid-air.
- `stang` and `rug` lie on something. Whoever holds something uses `grip`.
- A lone arm at a door or on a ladder becomes a whole person.

## Getekend (28 December 2026)

The owner: pictures should feel a little as if somebody drew them by hand; "te glad, te computer" is what bothers him. The
style he chose ("Beter!"): a loose line and very light pencil, on top of the light of "Echt licht". `src/pictures/potlood.ts`
does it for every word picture by itself, so **a drawing needs nothing for it**:

- **Soft strokes go round the form**: across the long way of a shape, light on the left and dark on the right. Wide, faint
  and over each other: shading, never stripes. Skin gets a quarter of it, white things about half.
- **A loose line round the whole drawing**, a little uneven, here and there with a second try of the pencil. It lies behind
  the drawing, so there is never a line through an eye or between two parts.
- **Not on** the safety signs, on icons (64 px and smaller), on shadows on the ground, or on see-through things (steam, glass,
  glow: opacity 0.85 or less). No line round dashed lines and round shapes with a `clipPath` or `mask`.
- **In a film** the line and the strokes go along with their shape; `Move` groups are copied for the line, with their class.
- No live SVG filter: it took a film from 211 to 95 frames. The shapes are measured by `omtrek.ts` for the same reason.

- **The moving cast** (`Character`, larger than 64 px) gets the strokes and the grain, not the loose line: that lies behind the
  whole drawing and would not go along with an arm that turns. The four on the start screen get both, in their files
  (`src/dev/WelkomArt.tsx`, `scripts/icons/make-welkom.cjs`); their heads are 0.82 of a bust's, as only the shoulders show.

Do not draw pencil strokes, grain or an outline in a picture itself: it would get them twice.

## Grips (29 December 2026)

The owner: "de handen zijn echt nog niet goed", and a plan instead of loose repairs. Step 1 of that plan: thirteen grips he
judged one by one on a plate. They are in `src/pictures/mens/handen.json`, traced from the 3D hand seen obliquely from above, so
the fingers show (the older `sleutel`, `kam` and `mes` show the back of the hand and are being replaced):

| grip | for | how |
| --- | --- | --- |
| `vuist` | hammer, knife, anything you strike or cut with | thumb and fingers right round the handle, forearm in line with it |
| `steel` | spanner | thumb flat on the shank, on the side of the jaw: "zo kun je kracht zetten" |
| `tang` | pliers with open legs | fingers over both legs, never in between them |
| `tangAchter` + `tangVoor` | pliers where the thumb goes behind | two layers: `tangAchter` behind the tool, `tangVoor` (the same hand without its thumb) in front |
| `veger` | hand brush | hand from above over the handle |
| `pistool` | drill, grease gun | index finger on the trigger |
| `reling` | rail | hand over the bar |
| `knijpfles` | glue bottle | palm and fingers close round it |
| `stekker` | plug | thumb and fingers on the sides |
| `pincet` | tweezers | pinch of thumb and index finger |
| `druk` | button | one finger |
| `vlak` | sanding block | flat hand on top |
| `zijgreep` | side grip of a drill | palm to the viewer: the thumb comes round the handle from one side, the fingers from the other |
| `knop` | knob of a stamp | the knob in the palm, the fingers round it; made for a ball of about 5 cm |
| `bestek` | spoon, fork | thumb on top of the handle, fingers under it, the handle in between |
| `pook` | gear lever | the palm on top of the knob, the forearm level, thumb and fingers hang down round it (the same hand as `knop`, seen from the side) |
| `rug` | the near hand of a figure on a tube or handle | the fist of `vuist` seen on the back of the hand: the handle slants behind it, the fingers curl out of sight |

His rules, all from that plate:

- **The thumb is on the working side** (head, jaw, bristles).
- **No kink in the wrist**: hand, wrist and forearm are one line. `Onderarm` bends the sleeve at most 8 degrees; if the arm
  has to come from elsewhere, choose a grip or turn the tool, never bend the wrist.
- **The hand has its real size next to the tool**: with pliers the hand covers both legs, so a hand of scale 1.9 at pliers of
  0.84. If the hand cannot close, the hand is too small or the legs are too far apart.
- **A thumb that goes behind the thing is drawn behind it**: two layers as with `tangAchter` and `tangVoor`
  (`open` and `rest` in the tracer), never a thumb laid in front.
- A drill that is shown mirrored gets its lettering mirrored back (`boorArt(…, om)`).

**Which grip where** (second round, about 40 pictures): `Vat` without `v` is `steel`, for a long handle or a stick (rake, mop,
spoon) and where the thumb steers (snap-off knife: thumb on the slide). A handle you hold from the front, with the arm from
below or above, gets `reling` (floats on a wall, the straightedge, a lever, the bike pump). Screwdrivers, hammers
and knives get `vuist`; pliers `tang`; a compass `pincet`; the grease gun `pistool`. If the thumb points to
the free end, turn the grip: `as` plus 180 and `spiegel`, so the arm stays on its side. `kam`, `mes`, `zaag` and `boven` stay
where the owner found the old hand better (mallet and chisel, mixer, impact wrench, cordless drill on "bevestigen",
brushing the dog) and where the viewer really sees the back of the hand (plane, saws). `sleutel` is left for the chisel and
the moving people (`Lijf`).

The owner on that round: almost every new hand was **too small** next to its tool ("hand is te klein": hammer, screwdriver,
snap-off knife, kitchen knives, bike pump). A hand at a hammer is about 1.2, at a screwdriver 1.1, at a knife 1.3 to 1.4;
make the scene smaller rather than the hand. A drill with a side grip is held with **two hands**, the second round the side
grip (`zijgreep`). Pincers: the thumb round one leg, the fingers round the other (`knijp`). A new grip
is not better by itself: put old and new side by side before it replaces one.

**A passport before the drawing** (the owner: "echt eerst goed beschrijven voordat we verder gaan", so that the learner sees
how tool and machine are held and used the right way). Eight lines, written down before a hand is placed: the action (power
grip or precision grip), which hand and what the other one does, from where we look, which side of the hand shows (back,
palm, thumb side, little-finger side), where the thumb is, forearm and wrist, where the force goes, and the size. The plan
(the document "Plan voor betere handen") has them for about 75 tools.

- **Two hands of one person seen from the side show different sides**: "als de dorsale zijde van de ene hand wordt getoond
  moet de andere de ventrale zijde zijn". At the drill the right hand at the trigger shows its back, the left hand lies with
  its palm round the side grip: the thumb comes from the left, the fingers from the right.
- **Measure the hand, do not guess**: one centimetre is 2.7 units of the hand times its scale (a hand is about 8.5 cm
  across the knuckles). A stamp is 7 cm, a start button 8 cm, a sugar bowl 12 cm. If it does not fit, the thing gets
  smaller, not the hand. `meet.cjs` and `lat.py` in the project files lay a ruler over every picture.
- **A knob sits in the palm** (`knop`), a fingertip is on the middle of the button, and a spoon is held like the rest of the
  cutlery: thumb on top, fingers under, the handle in between (`bestek`). `bol` only fits a ball of about 13 cm.
- **A tool on a long handle gets a whole person** (29 December 2026, on the brush: "bij borstel moet misschien de hele
  persoon worden getoond"; on the gear lever: "schakelen doe je met pook in handpalm"). A brush, broom or mop is shown
  with the person who works with it, both hands round the handle: `Veegt` (mens/meet.tsx).
- **On a long handle the hand follows its forearm, not the handle** (29 December 2026, after the first `Veegt`: "Van de
  bewuste greep klopt nu helemaal niks", with a picture of a man sweeping; then: "Beter maar nog niet goed. De
  linkerarm moet achter het lichaam"). The hands are far apart. The arm on our side holds the top of the handle beside
  the hip, its elbow up and back; the other arm comes from behind the body and hangs nearly stretched down to the
  handle low in front. The handle runs diagonally in front of the body. A hand never sits in front of the chest while
  its arm is behind the torso: `opzij` keeps the torso side-on so the far arm stays behind it. Each arm is solved from
  its hand (`pak`, with `kant` for the side of the elbow), and the grip is picked from the angle between forearm and
  handle: an arm that runs nearly along the handle takes `vuist` (mirrored where needed), never a grip that stands
  square on it (`reling`, `steel`): then the hand sits backwards on its arm and the fingers lie on the handle instead
  of round it. `sleutel` on a figure hides the handle's place.
- **The vacuum cleaner and the ladder** follow the same rule. Who vacuums has one hand on the grip in front of the hip
  and the other lower on the tube (`Veegt` with its own `steel`). On a ladder the near hand lies over its rail
  (`reling`); the far hand has its palm behind the far rail and its fingers round it towards us (`zijgreep`, a piece of
  the rail over the palm and the fingers over that: `omStijl` in mens/tweede.tsx). A figure that draws its own far hand
  (`ver`) gets no fist from the kit under it (`farHand` off).
- **The hand on our side shows its back** (29 December 2026, on vacuuming: "Bij stofzuigen moet de bovenste arm met
  hand rug worden getoond"). The top hand on the tube is the hand nearest to us, so we see the back of it and the
  tube goes behind it: grip `rug` (the fist of `vuist`, seen from the other side; `boven` on `Veegt`). The arm hangs
  nearly straight to the grip. The far hand shows its fingers round the tube.
  The same on every broom, brush and pusher (29 December 2026, on the sweeping figure: "Rechterarm moet rug van hand
  tonen en linksom moet met handpalm om de steel"): the right hand, on top and nearest to us, shows its back; the left
  hand, lower, has its palm round the handle and shows its fingers. `rug` is what `Veegt` gives the top hand by itself.
- **A hand lies over what it holds, never beside it** (29 December 2026, on the ladder: "En bij trappen vallen de handen
  in de trap"). A fist that stops at the edge of a rail seems to sink into it. So the near fist sits across its rail
  and the rail runs on under it; the far hand's fingers lie on the face of its rail (`KLIM_OP` in mens/tweede.tsx).
- **Every long handle in two hands is a `Veegt`** (step 4 of the hands plan, 29 December 2026): the feed pusher of
  "voeren", the manure scraper of "uitmesten" (`schuif` in dieren/voeren.tsx) and the broom of "afwisselen". A smaller
  figure is a `Veegt` in a scaled group. The list of all whole figures and what they hold is in the project files
  (`tekeningen/handen-plan/stap-4-notities.txt`).
- **A tool in one hand of a whole figure gets a traced hand** (`pakt` in mens/meet.tsx): the figure's arm ends at the
  cuff (`hand={false}`), the point of the handle that lies in the hand and the handle's angle give the wrist and the
  hand, drawn after the tool. A handle never runs along the forearm: the grips hold it 40 degrees across (`rug`, the
  back of the hand to us) or square (`kam`, `reling`), so the elbow is put where the forearm fits the hand.
- **The hands are locked** (step 5 of the hands plan, 30 December 2026; tests/handenMeetlat.test.ts): every traced
  hand of every word picture is written down in tests/fixtures/handen.json (grip, mirrored or not, size). A changed or
  new hand fails that test until somebody has looked at the picture with the measuring rod above and writes it down
  again (`HANDEN=schrijf npx vitest run tests/handenMeetlat.test.ts`). The grips seen from behind (`sleutel`, `mes`,
  `zaag`, `bol`, `fles`, `plat`) stay only where they are (tests/fixtures/handenOud.json, a list that only gets
  shorter), and two hands of one person never show the same side twice.

The tracer and every grip's parameters are in the project files (`tekeningen/handen-plan/werk`: `hand2.html`, `trace3.cjs`,
`g*.js`). A new grip replaces an old one: the file may not grow.
