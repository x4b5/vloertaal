import type { JSX } from 'react';
import { Cross, CurveArrow } from '../kitMeer';
import { Box, Ground, PAL } from '../kit';
import { Koelauto } from '../echt/voertuigen';

export default {
  // "terugsturen": to send back — a box with a red cross (it is not right) goes back on a sky-blue
  // arrow, over to the refrigerated lorry it came with.
  'w.terugsturen': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={52} ry={4} />
      <Koelauto x={36} y={106} s={0.62} />
      <Box x={74} y={78} w={28} h={26} depth={9} />
      <Cross x={95} y={70} r={11} />
      <CurveArrow from={[96, 56]} to={[40, 36]} bend={16} color={PAL.sky} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
