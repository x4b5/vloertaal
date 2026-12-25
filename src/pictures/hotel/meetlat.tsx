import { paalLaag } from '../echt/handdingen';
import type { JSX } from 'react';
import { Ground } from '../kit';
import { LostBoy } from '../child';

export default {
  // "de meetlat": the height board at a ride — a tall board in coloured bands (no digits) on a foot,
  // with a red bar sticking out at the minimum height, and the boy in the red coat and blue cap
  // standing under it: the top of his cap just reaches the bar.
  'w.meetlat': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={40} ry={3.6} />
      {paalLaag()}
      {/* The boy under the bar */}
      <LostBoy x={48} y={104} s={1.04} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
