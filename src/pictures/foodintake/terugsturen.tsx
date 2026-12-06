import type { JSX } from 'react';
import { Box, Cross, CurveArrow, Ground, PAL } from '../kit';
import { ReeferTruck } from './parts';

export default {
  // "terugsturen": to send back — a box with a red cross (it is not right) goes back on a sky-blue
  // arrow, over to the refrigerated lorry it came with.
  'w.terugsturen': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={52} ry={4} />
      <g transform="translate(4 48) scale(0.56)">
        <ReeferTruck />
      </g>
      <Box x={74} y={78} w={28} h={26} depth={9} />
      <Cross x={95} y={70} r={11} />
      <CurveArrow from={[82, 62]} to={[38, 40]} bend={18} color={PAL.sky} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
