import { langhaar } from '../echt/streng';
import type { JSX } from 'react';
import { BUST_SLEEVE, Ground, Hand, SKIN } from '../kit';
import { Hond } from '../echt/dieren';
import { Strijkt } from '../film';

export default {
  // "de vacht": the coat, the fur of an animal — the brown dog of these pictures, large, with a long
  // coat: tufts along its neck and back, a ruff, a fringe under the belly, a plume under the tail,
  // strands of hair lying back. A hand from above strokes the fur on its back; the dog shuts its eyes.
  'w.vacht': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={54} cy={104} rx={44} ry={4} />
      <g>
        <Hond x={54} y={103} s={0.9} rustig />
        <g transform="translate(54 103) scale(0.9)">
          <g transform="translate(-50 -80)">{langhaar()}</g>
        </g>
      </g>
      {/* The flat hand on the back, palm down, stroking the fur the way it lies (hands of 5 December
          2026, pose "side"); the arm comes in from the top right */}
      <Strijkt n={2} ms={3600} dx={14} dy={0} op={[3, -7]}><Hand pose="side" x={58} y={36} rotate={-138} scale={0.74} skin={SKIN.amina} sleeve={BUST_SLEEVE.amina} arm={100} mirror /></Strijkt>
    </g>
  ),
} as Record<string, () => JSX.Element>;
