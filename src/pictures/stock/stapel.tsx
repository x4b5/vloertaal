import type { JSX } from 'react';
import { Box, Ground } from '../kit';

export default {
  // "de stapel": the stack (things on top of each other) — four boxes on top of each other, straight
  // up from the floor, each set a little off the one under it.
  'w.stapel': () => (
    <g strokeLinejoin="round">
      <Ground cx={58} cy={106} rx={36} ry={4} />
      <Box x={30} y={82} w={46} h={24} depth={12} />
      <Box x={32} y={58} w={44} h={24} depth={12} />
      <Box x={28} y={34} w={46} h={24} depth={12} />
      <Box x={31} y={12} w={42} h={22} depth={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
