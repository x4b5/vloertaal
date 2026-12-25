import { puzzelStuk } from '../echt/werkplaats';
import { puzzelPlank } from '../echt/werkplaats';
import type { JSX } from 'react';
import { Hand, Move, PAL, SKIN } from '../kit';

export default {
  // "de puzzel": the puzzle — a wooden toddler puzzle: a board with four shapes in their holes (a red
  // circle, a yellow triangle, a blue square, a green diamond), each with a little knob; a hand puts the
  // green diamond in by its knob.
  // On the intro card the heart comes down into its hole, once (the last piece goes in).
  'w.puzzel': () => (
    <g>
      {puzzelPlank()}
      <Move kind="from" dy={-26} dx={6} once>
        {puzzelStuk()}
        <Hand pose="pinch" x={101.9} y={60.3} rotate={-150} scale={0.66} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={73} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
