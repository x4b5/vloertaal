import { Bus } from '../echt/voertuigen';
import { halWit } from '../echt/panden';
import type { JSX } from 'react';
import { Box } from '../kit';

export default {
  // "de leverancier": the supplier (the company that sends the goods) — the van of the supplier has come to the
  // hall, the boxes it brought stand beside it.
  'w.leverancier': () => (
    <g strokeLinejoin="round">
      <g transform="translate(30 -10) scale(.78)">{halWit()}</g>
      <Bus kleur="#2f78b4" x={44} y={106} s={0.72} />
      <Box x={90} y={84} w={20} h={18} depth={7} />
      <Box x={92} y={68} w={17} h={16} depth={6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
