import type { JSX } from 'react';
import { Motion, Ground, PAL } from '../kit';
import { Hond } from '../echt/dieren';

export default {
  // "mank": lame, walking badly — the brown dog holds up one front paw, its head and tail hang;
  // short red lines at the lifted paw: it hurts there.
  'w.mank': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={52} cy={103} rx={38} ry={4} />
      <Hond x={50} y={103} s={0.94} mank />
      <Motion x={70} y={92} dir={25} spread={90} n={3} len={7} gap={6} color={PAL.red} width={3} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
