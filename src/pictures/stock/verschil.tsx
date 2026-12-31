import type { JSX } from 'react';
import { ExclaimMark } from '../kitMeer';
import { Box, Ground, PAL } from '../kit';

export default {
  // "het verschil": the difference — two stacks side by side that should be the same: the left one has
  // three boxes, the right one only two, and where its third box should be a red dashed outline and a
  // red exclamation mark: there is a difference.
  'w.verschil': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={52} ry={4} />
      {[78, 54, 30].map((by) => <Box key={`l${by}`} x={10} y={by} w={30} h={24} depth={8} tape={false} />)}
      {[78, 54].map((by) => <Box key={`r${by}`} x={64} y={by} w={30} h={24} depth={8} tape={false} />)}
      {/* The missing box */}
      <path d="M64 30H94V54H64ZM64 30L72 25H102L94 30M102 25V49L94 54" fill="none" stroke={PAL.red} strokeWidth="2.4" strokeDasharray="4 3.4" />
      <ExclaimMark x={84} y={14} size={18} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
