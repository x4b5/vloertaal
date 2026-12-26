import { peilglans, peiltank } from '../echt/tweeentwintigste';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Move, PAL } from '../kit';

export default {
  // "het niveau": the level — a tall steel tank with a see-through sight glass down its front; the blue
  // liquid in it stands half-way, and an orange arrow points at the line where it stops.
  // On the intro card the liquid rises in the glass to its level (once: the tank fills).
  'w.niveau': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {peiltank()}
      <Move kind="sag" grow={0.25} once>
        <rect x="48.5" y="64" width="11" height="27.500" rx="1.200" fill={PAL.sky} />
        <path d="M49 64.5H59" stroke={PAL.skyShade} strokeWidth="2.4" strokeLinecap="butt" />
      </Move>
      {peilglans()}
      {/* The arrow at the level */}
      <Arrow from={[110, 64]} to={[68, 64]} color={PAL.orange} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
