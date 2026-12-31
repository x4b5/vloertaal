import { Rook } from '../echt/rook';
import type { JSX } from 'react';
import { Ground, PAL } from '../kit';

export default {
  // "de rook": the smoke — grey smoke rising from a small brick chimney, the puffs growing bigger as
  // they go up into a big cloud. Still (after 'w.rook', group48, without its Move).
  'w.kl.rook': () => (
    <g>
      <Ground cx={34} cy={105} rx={20} ry={3.5} />
      {/* The plume over the chimney */}
      <Rook x={35} y={76} h={74} />
      {/* The chimney: bricks, its cap, the opening */}
      <rect x="22" y="76" width="24" height="29" rx="1" fill={PAL.clay} />
      <rect x="38" y="76" width="8" height="29" fill={PAL.clayShade} />
      <path d="M22 86H46M22 96H46M32 76V86M28 86V96M38 96V105" stroke={PAL.clayShade} strokeWidth="1.6" />
      <rect x="19" y="70" width="30" height="7" rx="1.5" fill={PAL.slate} stroke={PAL.steel} strokeWidth="2" paintOrder="stroke" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
