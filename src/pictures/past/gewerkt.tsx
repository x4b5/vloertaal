import type { JSX } from 'react';
import { Figure } from '../bust';
import { Box, Ground, Hand, PAL, SKIN } from '../kit';
import { HardHat } from '../gear';
import { Kop } from '../leven/kop';

export default {
  // "gewerkt": worked — the end of the shift: Bram stands next to the full pallet he has stacked
  // and wipes his forehead with the back of his hand, his helmet in the other, a sweat drop by his head, content.
  'w.gewerkt': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={62} cy={105} rx={50} ry={4} />
      {/* The pallet with the work done on it */}
      <rect x="58" y="96" width="52" height="4" rx="1" fill={PAL.wood} />
      <rect x="58" y="102" width="52" height="3" rx="1" fill={PAL.woodShade} />
      <path d="M61 100V102M83 100V102M106 100V102" stroke={PAL.woodShade} strokeWidth="3" />
      <Box x={60} y={76} w={22} h={20} depth={7} tape={false} />
      <Box x={82} y={76} w={20} h={20} depth={7} tape={false} />
      <Box x={66} y={56} w={22} h={20} depth={7} tape={false} />
      {/* Bram, wiping his forehead */}
      <Figure who="bram" x={34} y={104} s={0.98} step={0.15} hand={false} near={[[21, -80.500], [13, -91]]} far={[[-14.500, -60], [-10.500, -49]]} head={<Kop who="bram" expr="pleased" bare />}>
        <g transform="translate(-12 -40) rotate(-14)"><HardHat x={0} y={0} s={0.2} worn /></g>
      </Figure>
      <Hand pose="side" x={46.200} y={14.600} rotate={-82} scale={0.24} skin={SKIN.bram} arm={0} />
      {/* A sweat drop */}
      <path transform="translate(4 -9)" d="M14 22Q9.6 29 9.6 31.6A4.4 4.4 0 0 0 18.4 31.6Q18.4 29 14 22Z" fill={PAL.sky} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
