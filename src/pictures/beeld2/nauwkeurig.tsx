import { meetlint } from '../echt/werkplaats';
import { balkStreep } from '../echt/werkplaats';
import type { JSX } from 'react';
import { PAL, SKIN } from '../kit';
import { WritingHand } from '../handwerk';

export default {
  // "nauwkeurig": careful and exact — a tape measure laid on a plank; a hand puts a fine pencil line
  // on the plank exactly in line with one mark of the tape, not a little beside it. A memory picture
  // ('hook').
  'w.nauwkeurig': () => (
    <g>
      {balkStreep()}
      {meetlint()}
      {/* The pencil draws its line exactly at one long mark of the tape */}
      <WritingHand x={85} y={89} scale={0.66} rotate={-34} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={90} pen={[PAL.red, PAL.redShade]} tip={PAL.cardLight} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
