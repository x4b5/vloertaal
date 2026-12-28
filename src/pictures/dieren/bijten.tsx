import type { JSX } from 'react';
import { Bijten } from '../echt/dieren';
import { Motion, PAL, SKIN } from '../kit';
import { Mouw, Onderarm } from '../onderarm';

export default {
  // "bijten": to bite — the brown dog's head from the side, its jaws open and its teeth closed on a
  // forearm in a blue sleeve that comes in from the right; short red lines where it bites (no blood).
  'w.bijten': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <g transform="translate(-8 8) scale(.9)"><Bijten>{null}</Bijten></g>
        {/* The dog snaps at a hand that is pulled back in time: nothing is in its mouth (28 December 2026, the owner: a whole hand between the jaws was too fierce) */}
        <Onderarm from={[136, 30]} to={[112, 46]} pose="open" scale={0.6} full={1.25} skin={SKIN.bram} />
        <Mouw from={[150, 22]} to={[126, 38]} w={22} cloth={[PAL.blue, PAL.blueShade]} />

      {/* Where it bites: short red lines beside the arm */}
      <Motion x={84} y={74} dir={35} spread={70} n={3} len={6} gap={5} color={PAL.red} width={3} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
