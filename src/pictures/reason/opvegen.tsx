import { Strijkt } from '../film';
import { handveger } from '../echt/werkplaats';
import { blik } from '../echt/werkplaats';
import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "opvegen": to sweep up — seen from the side: a hand brush sweeps crumbs of dirt along the floor into a
  // blue dustpan that the other hand holds on the left, its thin lip on the floor and its handle up; crumbs go over the lip.
  // On the intro card the brush sweeps towards the dustpan.
  'w.opvegen': () => (
    <g transform="translate(7 6) scale(0.92)">
      {blik()}
      <Strijkt n={3} ms={3000} dx={24} op={[2, -7]}>
        {handveger()}
        <Hand pose="grip" x={106} y={75} rotate={204} scale={0.6} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={170} />
      </Strijkt>
      <Hand pose="grip" mirror x={14} y={51} rotate={172} scale={0.6} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={170} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
