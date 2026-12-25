import { type JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Koe } from '../echt/dieren';

/*
 * The cow of the sector Dieren (4 December 2026), copied from "de koe" (./koe.tsx) so the farm
 * words read as a set: a black-and-white dairy cow, side view, head to the left.
 */

export default {
  // "de stal": the cowshed — the gable end of a stable: a dark roof with its open ridge, the gable
  // in wooden boards, concrete posts, and through the open front the cow of "de koe" standing in
  // the dark inside.
  'w.stal': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={52} ry={3.6} />
      {/* The dark inside and the cow in it */}
      <path d="M18 58H102V104H18Z" fill={PAL.slate} />
      <g transform="translate(28 45.8) scale(0.56)">
        <Koe />
      </g>
      {/* The gable in wooden boards over a beam */}
      <path d="M12 60L60 22L108 60Z" fill={PAL.wood} />
      <path d="M84 41L108 60H84Z" fill={PAL.woodShade} />
      <path d="M28 48V60M40 38.6V60M52 29.2V60M68 29.2V60M80 38.6V60M92 48V60" stroke={PAL.woodShade} strokeWidth="1.6" />
      <rect x="12" y="56" width="96" height="6" rx="1" fill={PAL.woodShade} />
      {/* Concrete posts at the corners */}
      <rect x="12" y="58" width="8" height="46" rx="1" fill={PAL.mist} />
      <rect x="100" y="58" width="8" height="46" rx="1" fill={PAL.steel} />
      {/* The roof, with the open ridge on top */}
      <path d="M6 63L60 18L114 63" fill="none" stroke={PAL.steelDark} strokeWidth="8" strokeLinecap="butt" />
      <path d="M8 60L60 16.6L112 60" fill="none" stroke={PAL.steel} strokeWidth="2.2" />
      <rect x="50" y="11" width="20" height="5" rx="1" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2" paintOrder="stroke" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
