import { doosplank } from '../echt/figspul3';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Box, PAL, r1 } from '../kit';
import { DateLabel } from './parts';
import { Film } from '../film';
import { zacht } from '../gang';

export default {
  // "FIFO": first in, first out (what came in first, goes out first) — a row of three boxes on a
  // shelf, each with its date label: the oldest (red label) at the front on the left, the newest
  // (green label) at the back on the right. A green arrow brings the new box in at the right; a sky-blue
  // arrow takes the oldest out at the left.
  'w.fifo': () => (
    <Film ms={4200} draw={(t) => {
      // The oldest goes out in front, the others move up, the newest comes in behind it
      const [weg, op, neer] = [zacht(t, 0.04, 0.34), zacht(t, 0.34, 0.58), zacht(t, 0.58, 0.94)];
      return (
        <g strokeLinejoin="round">
          {/* The shelf */}
          {doosplank()}
          {/* The three boxes, oldest on the left */}
          {[[12 - 26 * weg, 52 - 62 * weg], [42 - 30 * op, 52], [72 - 30 * op, 52], [72 + 34 * (1 - neer), 52 - 80 * (1 - neer)]].map(([bx, by], i) => (i ? t > 0.56 || i < 3 : t < 0.34) && (
            <g key={i} transform={`translate(${r1(bx)} ${r1(by - 52)})`}>
              <Box x={0} y={52} w={28} h={32} depth={6} tape={false} />
              <DateLabel x={3} y={60} w={22} h={15} band={[PAL.orange, PAL.red, PAL.yellow, PAL.green][i]} />
            </g>
          ))}
          {/* In at the back, out at the front */}
          <Arrow from={[110, 14]} to={[92, 42]} color={PAL.green} width={7} head={12} />
          <Arrow from={[28, 42]} to={[10, 14]} color={PAL.sky} width={7} head={12} />
        </g>
      );
    }} />
  ),
} as Record<string, () => JSX.Element>;
