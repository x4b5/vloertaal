import { schaafwond } from '../echt/plaatsen';
import type { JSX } from 'react';
import { Motion, PAL, SKIN } from '../kit';
import { Mouw, Onderarm } from '../onderarm';

const SK = SKIN.henk;

export default {
  // "de wond": the wound — a bare forearm lying across the card (blue sleeve on the left, the hand on the
  // right), with one red, sore patch in a pink rim on it and short red pain lines above; no blood.
  'w.wond': () => (
    <g>
      {/* The bare forearm out of its sleeve, the wound on it */}
      <Onderarm from={[14, 66]} to={[78, 70]} scale={1.05} skin={SK}>
        {schaafwond()}
      </Onderarm>
      <Mouw from={[-4, 65]} to={[25, 66.5]} w={31} cloth={[PAL.blue, PAL.blueShade]} />
      {/* It hurts */}
      <Motion x={50} y={44} dir={-90} spread={70} n={3} len={8} gap={8} color={PAL.red} width={3.4} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
