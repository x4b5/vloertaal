import { halWit } from '../echt/panden';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Box, PAL } from '../kit';

export default {
  // "de leverancier": the supplier (the company that sends the goods) — the supplier's building, a
  // factory hall with a saw-tooth roof and a loading door, and a box going out of it on a sky-blue arrow:
  // the company that sends.
  'w.leverancier': () => (
    <g strokeLinejoin="round">
      <g transform="translate(-2 8) scale(.9)">{halWit()}</g>
      {/* A box goes out */}
      <Box x={84} y={80} w={22} h={20} depth={7} />
      <Arrow from={[80, 60]} to={[112, 60]} color={PAL.sky} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
