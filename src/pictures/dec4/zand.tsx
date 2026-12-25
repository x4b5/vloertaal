import { zandhoop, zandschep } from '../echt/ambacht';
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
      {zandhoop()}
      {zandschep()}
      <ShakeHands left="amina" right="henk" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
