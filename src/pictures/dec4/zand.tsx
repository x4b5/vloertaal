import { zandhoop, zandschep } from '../echt/ambacht';
import { ShakeHands } from '../schudden';
import type { JSX } from 'react';

export default {
  // "zand erover" (literally: sand over it): let it rest, it is forgiven (round 8, 5 December 2026) —
  // after a quarrel: Amina and Henk shake hands, both calm and friendly again; above them the small
  // grey cloud of the quarrel is breaking up into a few wisps.
  'w.zand': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The quarrel is under the sand: they shake hands on it */}
      {zandhoop()}
      {zandschep()}
      <ShakeHands left="amina" right="henk" once />
    </g>
  ),
} as Record<string, () => JSX.Element>;
