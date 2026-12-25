import { doosplank } from '../echt/figspul3';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Box, PAL } from '../kit';
import { DateLabel } from './parts';

export default {
  // "FIFO": first in, first out (what came in first, goes out first) — a row of three boxes on a
  // shelf, each with its date label: the oldest (red label) at the front on the left, the newest
  // (green label) at the back on the right. A green arrow brings the new box in at the right; a sky-blue
  // arrow takes the oldest out at the left.
  'w.fifo': () => (
    <g strokeLinejoin="round">
      {/* The shelf */}
      {doosplank()}
      {/* The three boxes, oldest on the left */}
      {[12, 42, 72].map((bx, i) => (
        <g key={bx}>
          <Box x={bx} y={52} w={28} h={32} depth={6} tape={false} />
          <DateLabel x={bx + 3} y={60} w={22} h={15} band={[PAL.red, PAL.yellow, PAL.green][i]} />
        </g>
      ))}
      {/* In at the back, out at the front */}
      <Arrow from={[110, 14]} to={[92, 42]} color={PAL.green} width={7} head={12} />
      <Arrow from={[28, 42]} to={[10, 14]} color={PAL.sky} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
