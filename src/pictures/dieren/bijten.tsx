import type { JSX } from 'react';
import { Bijten } from '../echt/dieren';
import { Motion, PAL, SKIN } from '../kit';
import { Mouw, Onderarm } from '../onderarm';

export default {
  // "bijten": to bite — the brown dog's head from the side, its jaws open and its teeth closed on a
  // forearm in a blue sleeve that comes in from the right; short red lines where it bites (no blood).
  'w.bijten': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Bijten>
        {/* The arm from above, straight through between the jaws; the hand under them, its fingers spread */}
        <Onderarm from={[80, 26]} to={[78, 88]} pose="open" scale={0.6} full={1.25} skin={SKIN.bram} />
        <Mouw from={[84, -6]} to={[80, 34]} w={24} cloth={[PAL.blue, PAL.blueShade]} />
      </Bijten>
      {/* Where it bites: short red lines beside the arm */}
      <Motion x={106} y={64} dir={0} spread={80} n={3} len={8} gap={6} color={PAL.red} width={3} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
