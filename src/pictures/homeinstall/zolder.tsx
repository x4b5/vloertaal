import { zolder } from '../echt/werktuig';
import type { JSX } from 'react';
import { Box } from '../kit';

export default {
  // "de zolder": the attic — the room under the roof seen across: the two sloping roof sides of wooden
  // beams meeting at the top, light boarding between them, a small roof window in the left slope, the
  // plank floor and two moving boxes standing on it.
  'w.zolder': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {zolder()}
      {/* Two boxes */}
      <Box x={56} y={80} w={24} h={20} depth={8} />
      <Box x={76} y={70} w={20} h={30} depth={8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
