import type { JSX } from 'react';
import { Box, Ground, PAL } from '../kit';

export default {
  // "net zo ... als": just as ... as ("net zo groot als": just as big as) — the template of
  // "groter" and "kleiner", but the two boxes are the same size: a dashed line runs level across
  // both tops (as the dashed line of "langer"), and both stand in a soft glow, as neither is the
  // bigger one. A memory picture ('hook').
  'w.netzo': () => (
    <g>
      <Ground cx={60} cy={105} rx={52} ry={3.6} />
      <Box x={6} y={58} w={32} h={46} depth={10} />
      <Box x={74} y={58} w={32} h={46} depth={10} />
      {/* The same: an equals sign between the two */}
      <path d="M53.5 80H67.5M53.5 90H67.5" stroke={PAL.okShade} strokeWidth="6" strokeLinecap="round" transform="translate(0 1.5)" />
      <path d="M53.5 80H67.5M53.5 90H67.5" stroke={PAL.ok} strokeWidth="6" strokeLinecap="round" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
