import { Hand, PAL, SKIN } from '../kit';
import { stofzuiger } from '../echt/huiselijk';
import type { JSX } from 'react';

export default {
  // "stofzuigen": to vacuum — an upright vacuum cleaner (handle, a purple body with its dust bag,
  // the wide floor head on the floor) leaning back as it is pushed; in front of its head a few
  // grey dust specks are pulled in (lines towards the mouth). Not "de stofzuiger", the red
  // canister standing still.
  'w.stofzuigen': () => (
    <g>
      {stofzuiger()}
      <Hand pose="grip" x={108} y={16} rotate={-72} scale={0.66} skin={SKIN.amina} sleeve={[PAL.purple, PAL.purpleShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
