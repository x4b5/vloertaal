import { ShakeHands } from '../samen';
import type { JSX } from 'react';
import { PAL } from '../kit';

export default {
  // "zand erover" (literally: sand over it): let it rest, it is forgiven (round 8, 5 December 2026) —
  // after a quarrel: Amina and Henk shake hands, both calm and friendly again; above them the small
  // grey cloud of the quarrel is breaking up into a few wisps.
  'w.zand': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The quarrel goes under the sand */}
      <path d="M67 40L57 57H64L60 70L74 52H67L73 42Z" fill={PAL.red} />
      <path d="M30 92Q48 86 54 72Q61 60 68 71Q76 86 92 92Z" fill={PAL.yellow} />
      <path d="M68 71Q76 86 92 92H70Q74 84 68 71Z" fill={PAL.yellowShade} />
      <path d="M55 22L56 60M49 24L49 62" stroke={PAL.yellow} strokeWidth="4" strokeDasharray="1 7" />
      <path d="M116 5L76 13" stroke={PAL.wood} strokeWidth="5" />
      <path d="M52 21Q50 14 58 11L77 7L80 18L60 24Q54 25 52 21Z" fill={PAL.steel} />
      <path d="M50 18Q54 8 62 9L72 8Q70 15 60 18Z" fill={PAL.yellow} />
      <ShakeHands left="amina" right="henk" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
