import { puzzelStuk } from '../echt/werkplaats';
import { puzzelPlank } from '../echt/werkplaats';
import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';
import { Langs } from '../film';

export default {
  // "de puzzel": the puzzle — a wooden toddler puzzle: a board with four shapes in their holes (a red
  // circle, a yellow triangle, a blue square, a green diamond), each with a little knob; a hand puts the
  // green diamond in by its knob.
  // On the intro card the heart comes down into its hole, once (the last piece goes in).
  'w.puzzel': () => (
    <g>
      {puzzelPlank()}
      {/* The piece is held over its hole, turned until it fits, and put in */}
      <Langs ms={3200} at={[93, 80]} weg={[[0, 12, -30, 34], [0.3, 1, -13, 34], [0.62, 0, -11, 0], [0.7, 0, -11, 0], [0.9, 0, 0, 0]]}>
        {puzzelStuk()}
        <Hand pose="pinch" x={101.9} y={60.3} rotate={-150} scale={0.66} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={73} />
      </Langs>
    </g>
  ),
} as Record<string, () => JSX.Element>;
