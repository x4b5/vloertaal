import type { JSX } from 'react';
import { Box, Ground, PAL } from '../kit';

export default {
  // "net zo ... als": just as ... as ("net zo groot als": just as big as) — the template of
  // "groter" and "kleiner", but the two boxes are the same size: a dashed line runs level across
  // both tops (as the dashed line of "langer"), and both stand in a soft glow, as neither is the
  // bigger one. A memory picture ('hook').
  'w.netzo': () => (
    <g>
      <ellipse cx={30} cy={74} rx={25} ry={38} fill={PAL.yellowLight} opacity=".6" />
      <ellipse cx={90} cy={74} rx={25} ry={38} fill={PAL.yellowLight} opacity=".6" />
      <Ground cx={60} cy={105} rx={52} ry={3.6} />
      <Box x={12} y={52} w={32} h={52} depth={10} />
      <Box x={72} y={52} w={32} h={52} depth={10} />
      <path d="M6 46H116" stroke={PAL.steel} strokeWidth="3" strokeDasharray="5 3.6" strokeLinecap="round" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
