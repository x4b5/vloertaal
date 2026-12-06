import type { JSX } from 'react';
import { Box, Ground, Motion, PAL } from '../kit';

export default {
  // "uit de hand lopen" (literally: to walk out of the hand): to get out of control (round 8,
  // 5 December 2026) — a tall stack of cardboard boxes topples over: the bottom box still stands, each
  // box above it slides and tilts further, the top one already flies off, with motion lines.
  'w.uitdehand': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={46} cy={105} rx={40} ry={4} />
      <Box x={14} y={80} w={40} h={24} depth={10} />
      <g transform="rotate(10 50 80)">
        <Box x={22} y={56} w={40} h={24} depth={10} />
      </g>
      <g transform="rotate(24 66 58)">
        <Box x={34} y={32} w={40} h={24} depth={10} />
      </g>
      <g transform="rotate(44 88 30)">
        <Box x={60} y={6} w={36} h={22} depth={9} />
      </g>
      <Motion x={92} y={56} dir={150} spread={50} n={3} len={10} gap={5} color={PAL.line} width={3.2} />
      <Motion x={30} y={34} dir={210} spread={40} n={2} len={8} gap={5} color={PAL.line} width={3.2} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
