import { dweilemmer, schoneVloer } from '../echt/restjes';
import type { JSX } from 'react';
import { Sparkle, PAL } from '../kit';

export default {
  // "schoongemaakt": cleaned — a tiled floor that shines (light streaks, sparkles), with the mop
  // standing in its yellow bucket at the back: the work is done (not "de dweil", where the mop wipes).
  'w.schoongemaakt': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {schoneVloer()}
      {dweilemmer()}
      <Sparkle x={24} y={46} r={8} />
      <Sparkle x={58} y={88} r={6} color={PAL.white} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
