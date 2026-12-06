import type { JSX } from 'react';
import { Box, Ground, PAL } from '../kit';
import { Pallet } from '../foodintake/parts';

export default {
  // "de laag": the layer (on a pallet: one level of boxes) — a pallet loaded with three levels of boxes;
  // the top level is one layer, marked by a sky-blue frame round it.
  'w.laag': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={62} cy={104} rx={52} ry={4} />
      {[66, 46, 26].map((by) => [14, 42, 70].map((bx) => <Box key={`${bx}-${by}`} x={bx} y={by} w={28} h={20} depth={10} tape={false} />))}
      <Pallet x0={12} y0={88} />
      {/* The frame round the top layer */}
      <path d="M10 48V24L22 14H112V36L100 48Z" fill="none" stroke={PAL.sky} strokeWidth="4" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
