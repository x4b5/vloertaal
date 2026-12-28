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
        {/* The forearm from the right, between the jaws: the dog has the hand and wrist in its mouth */}
        <Onderarm from={[120, 60]} to={[70, 63]} pose="open" scale={0.6} full={1.25} skin={SKIN.bram} />
        <Mouw from={[140, 56]} to={[114, 59]} w={22} cloth={[PAL.blue, PAL.blueShade]} />
      </Bijten>
      {/* Where it bites: short red lines beside the arm */}
      <Motion x={104} y={84} dir={45} spread={80} n={3} len={8} gap={6} color={PAL.red} width={3} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
