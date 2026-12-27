import { handveger } from '../echt/werkplaats';
import { blik } from '../echt/werkplaats';
import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "opvegen": to sweep up — seen from the side: a hand brush sweeps crumbs of dirt along the floor into a
  // blue dustpan that the other hand holds on the left, its thin lip on the floor and its handle up; crumbs go over the lip.
  'w.opvegen': () => (
    <g transform="translate(7 6) scale(0.92)">
      {blik()}
      <>
        {handveger()}
        <Hand pose="grip" x={106} y={75} rotate={166} scale={0.6} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={170} />
        <Hand pose="grip" mirror x={14} y={51} rotate={214} scale={0.6} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={170} />
      </>
    </g>
  ),
} as Record<string, () => JSX.Element>;
