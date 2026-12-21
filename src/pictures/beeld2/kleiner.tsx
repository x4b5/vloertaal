import type { JSX } from 'react';
import { Box, Ground, PAL } from '../kit';

export default {
  // "kleiner": smaller (from klein: small) — the same two boxes as "groter" (a small one and a big
  // one side by side), but now the small one is in the yellow glow: it is the one meant. Only the
  // glow moved, as in the Wie family. A memory picture ('hook').
  'w.kleiner': () => (
    <g>
      <ellipse cx={30} cy={86} rx={24} ry={28} fill={PAL.yellowLight} opacity=".85" />
      <Ground cx={60} cy={105} rx={52} ry={3.6} />
      <Box x={12} y={74} w={28} h={30} depth={8} />
      <Box x={56} y={40} w={46} h={64} depth={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
