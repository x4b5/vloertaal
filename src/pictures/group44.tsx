import { Strijkt } from './film';
import { schoonbord, serveerblad, theedoek } from './echt/drieentwintigste';
import { vaatwasmachine } from './echt/zestiende';
import { etensbord } from './echt/elfde';
import { koksjas, koksmuts } from './echt/bijmensen';
import { afwas } from './echt/allerlei';
import { glas } from './echt/dagelijks';
import { bestek } from './echt/dagelijks';
import { heet } from './echt/werkvloer';
import { HandRug } from './handrug';
import type { JSX } from 'react';
import { Bust } from './bust';
import { Sparkle, Hand, Move, PAL, SKIN } from './kit';
import { terras, tafel } from './echt/magazijn';

/**
 * Word pictures, group 44 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * The sector lessons of 14 November 2026: Horeca (u.horeca: l.dishes, l.rush).
 *  - "Washing up" (l.dishes): the washing-up (a steel sink: plates and a blue cup standing in
 *    suds), the dishwasher (a machine, its door open, a blue rack of plates pulled out), the plate
 *    (one empty plate with a blue band, nothing else), the glass (one tall light-blue glass), the
 *    cutlery (fork, knife and spoon upright, all steel) and to dry (a face-on plate, a red tea
 *    towel and a hand over it, sparkles). Six silhouettes: a wide tub, a tall cabinet, a flat
 *    oval, a tall cone, three thin bars, a round disc with a red cloth.
 *  - "When it is busy" (l.rush): hot (a dark pot, red heat waves above it, a yellow warning
 *    triangle on it), the chef (Henk in a tall white chef's hat and white jacket), the terrace
 *    (an orange parasol over a bare table and two chairs), the table (one round table with a long
 *    cloth, laid with a plate and a glass, no parasol) and the tray (a round tray with two glasses
 *    on one hand). "wachten" has no picture.
 */


export default {
  // "de afwas": the washing-up — a steel sink with plates and a blue cup standing in the suds
  'w.afwas': () => (
    <g>
      {afwas()}
    </g>
  ),

  // "de vaatwasser": the dishwasher — a machine with its door open; a blue rack of plates pulled out
  'w.vaatwasser': vaatwasmachine,

  // "het bord": the plate — a white dinner plate on the table: a raised rim with a thin blue line, the
  // well lies deeper.
  'w.bord': () => etensbord(),

  // "het glas": the glass — one tall empty drinking glass, light blue
  'w.glas': glas,

  // "het bestek": the cutlery — a fork, a knife and a spoon side by side, all steel
  'w.bestek': bestek,

  // "afdrogen": to dry with a cloth — a hand rubs a red tea towel over a plate; it shines. On the
  // intro card the hand rubs the towel over the plate, out and back, then the sparkles.
  'w.afdrogen': () => (
    <g>
      {/* The other hand holds the plate at its edge: the fingers behind it, the thumb on the rim */}
      <Hand pose="vel" x={11} y={97} rotate={40} scale={0.8} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} />
      {schoonbord()}
      <Hand pose="velduim" x={11} y={97} rotate={40} scale={0.8} skin={SKIN.bram} />
      {/* The tea towel */}
      <Strijkt dx={-20} dy={14} n={3} ms={3000} zaag>
          {theedoek()}
          {/* The flat hand on the towel, seen from the back (5 December 2026), the arm from the bottom right */}
          <HandRug x={100} y={92} rotate={-40} mirror scale={0.82} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} />
      </Strijkt>
      <Move kind="show">
        <Sparkle x={22} y={22} r={9} />
        <Sparkle x={48} y={12} r={5} />
      </Move>
    </g>
  ),

  // "heet": hot — a dark pot with red heat waves above it and a yellow warning triangle on it
  // On the intro card the heat waves rise out of the pot: it dissolves as it rises, then comes again (the owner, 30 November 2026).
  'w.heet': heet,

  // "de chef": the chef, the boss of the kitchen — Henk in a tall white chef's hat and a white jacket
  'w.chef': () => (
    <g>
      <Bust who="henk" x={60} y={126} scale={0.72} expr="pleased" trui={['#eef2f4', '#a9b7bf']} />
      <g transform="translate(60 126) scale(0.72) translate(-60 -134)">
        {koksjas()}
        <g transform="translate(0 20) translate(60 16.8) scale(.84) translate(-60 -16.8)">{koksmuts()}</g>
      </g>
    </g>
  ),

  // "het terras": the terrace — an orange parasol over a small bare table and two chairs outside
  'w.terras': terras,

  // "de tafel": the table — one round restaurant table with a long cloth, laid with a plate and a glass
  'w.tafel': tafel,

  // "het dienblad": the tray — a round tray with two glasses, carried on one hand
  'w.dienblad': () => (
    <g>
      {/* The flat hand under the tray, palm up (5 December 2026, pose "side"), the arm from the right */}
      <Hand pose="palm" x={84} y={92} rotate={-90} scale={0.95} skin={SKIN.jada} sleeve={[PAL.slate, PAL.slateDark]} />
      {serveerblad()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
