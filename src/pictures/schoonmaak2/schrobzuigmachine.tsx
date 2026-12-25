import { schrobber } from '../echt/slotronde';
import type { JSX } from 'react';
import { Motion, Ground, Move, PAL } from '../kit';

export default {
  // "de schrobzuigmachine": the scrubber-dryer — a yellow walk-behind floor machine from the side, driving to
  // the right: the handle with its grip and control box at the back, a dark tank lid on top, the round
  // brush under the front on a wet blue patch, and the squeegee with a wheel at the back over a dry floor.
  // Three rounds: the machine drives in from the left over the floor (its use).
  'w.schrobzuigmachine': () => (
    <g strokeLinejoin="round">
      {/* The wet floor in front, the dry floor behind */}
      <ellipse cx="88" cy="104" rx="22" ry="4" fill={PAL.ice} />
      <Ground cx={52} cy={105} rx={40} ry={4} />
      <Move kind="from" dx={-26}>
        {schrobber()}
      </Move>
      <Motion x={104} y={94} dir={0} spread={50} n={2} len={6} color={PAL.sky} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
