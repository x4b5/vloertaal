import type { JSX } from 'react';
import { Box, Ground } from '../kit';
import { Clock } from '../kitMeer';

export default {
  // "de levertijd": the delivery time — a taped parcel with its shipping label, and a clock beside
  // it: how long until it comes.
  'w.levertijd': () => (
    <g>
      <Ground cx={52} cy={104} rx={44} ry={4.5} />
      <Box x={12} y={56} w={56} h={46} depth={18} label />
      <Clock cx={86} cy={36} r={23} hour={3} minute={0} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
