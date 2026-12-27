import { handveger } from '../echt/werkplaats';
import { blik } from '../echt/werkplaats';
import type { JSX } from 'react';
import { Hand, PAL, SKIN, Move } from '../kit';

export default {
  // "opvegen": to sweep up — seen from the side: a hand brush sweeps crumbs of dirt along the floor into a
  // blue dustpan that lies on the left, its thin lip on the floor and its handle up; crumbs go over the lip.
  // On the intro card the brush sweeps towards the dustpan.
  'w.opvegen': () => (
    <g>
      {blik()}
      <Move kind="from" dx={24}>
        {handveger()}
        <Hand pose="grip" x={106} y={75} rotate={166} scale={0.6} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={70} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
