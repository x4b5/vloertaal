import type { JSX } from 'react';
import { Box, Ground, PAL } from '../kit';

export default {
  // "groter": bigger (from groot: big) — the template of "zwaarder" and "langer" (two of the same
  // thing side by side, the one difference is the word): a small box and a clearly bigger box on
  // the floor, the bigger one in the yellow glow of "who or what is meant". A memory picture ('hook').
  'w.groter': () => (
    <g>
      <ellipse cx={82} cy={68} rx={34} ry={46} fill={PAL.yellowLight} opacity=".85" />
      <Ground cx={60} cy={105} rx={52} ry={3.6} />
      <Box x={12} y={74} w={28} h={30} depth={8} />
      <Box x={56} y={40} w={46} h={64} depth={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
