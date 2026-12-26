import type { JSX } from 'react';
import { Figure } from '../bust';
import { Box, Ground } from '../kit';
import { Waarschuwing } from '../echt/borden';

export default {
  // "het incident": the incident (something that went wrong) — a stack of boxes has come down on the shop
  // floor; Bram stands by it, startled, a hand up to keep others away; the general warning sign above.
  'w.incident': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={54} ry={5} />
      <Waarschuwing x={34} y={27} s={0.42} />
      <Box x={4} y={82} w={28} h={23} depth={8} />
      <g transform="rotate(-24 34 74)"><Box x={18} y={64} w={26} h={20} depth={8} /></g>
      <g transform="rotate(38 58 96)"><Box x={44} y={84} w={25} h={20} depth={8} /></g>
      <Figure who="bram" x={96} y={106} s={0.88} step={0.1} left expr="neutral" emotion="afraid" near={[[14, -64], [27, -74]]} open />
    </g>
  ),
} as Record<string, () => JSX.Element>;
