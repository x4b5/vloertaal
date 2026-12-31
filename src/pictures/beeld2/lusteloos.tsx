import { volleBak } from '../echt/achtste';
import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { LigHond } from '../echt/dieren';

export default {
  // "lusteloos": listless (tired, no energy) — the brown dog of the lesson lies flat on the floor, its chin on
  // its paws and its eyes heavy (open, not asleep), a full bowl of food untouched before it; above it the nearly
  // empty battery of "moe". A memory picture ('hook'), a pair with "de eetlust" (the same dog eating eagerly).
  'w.lusteloos': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={58} cy={104} rx={50} ry={4} />
      <LigHond x={40} y={104} s={0.82} />
      {volleBak()}
      {/* The battery, nearly empty */}
      <g transform="translate(44 12)">
        <rect x="7" y="0" width="10" height="6" rx="2" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.6" paintOrder="stroke" />
        <rect x="0" y="4" width="24" height="44" rx="4" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.6" paintOrder="stroke" />
        <rect x="4" y="8" width="16" height="36" rx="2" fill={PAL.paper} />
        <rect x="4" y="35" width="16" height="9" rx="2" fill={PAL.red} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
