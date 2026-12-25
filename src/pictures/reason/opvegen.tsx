import { Move } from '../kit';
import { handveger } from '../echt/werkplaats';
import { blik } from '../echt/werkplaats';
import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "opvegen": to sweep up — seen from the side: a hand brush sweeps crumbs of dirt along the floor into a
  // blue dustpan that lies on the left, its thin lip on the floor and its handle up; crumbs go over the lip.
  'w.opvegen': () => (
    <g>
      {blik()}
      <Move kind="from" dx={8}>
        {handveger()}
        <Hand pose="grip" x={112} y={75.500} rotate={-62} scale={0.6} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={20} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
