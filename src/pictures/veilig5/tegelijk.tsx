import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Box, Ground, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "tegelijk": at the same time — Jada and Bram lift one long box together, one at each end, in
  // the same pose; two equal up arrows over the two ends: both lift at once.
  'w.tegelijk': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={52} ry={4} />
      <Box x={30} y={53.4} w={56} h={14} depth={7} />
      <Figure who="jada" x={23.8} y={105} s={0.84} step={0.35} expr="pleased" near={[[8, -58], [12.4, -46.8]]} far={[[12, -59], [12, -48.4]]} />
      <Figure who="bram" x={96.2} y={105} s={0.84} step={0.35} left expr="pleased" near={[[8, -58], [12.4, -46.8]]} far={[[12, -59], [12, -48.4]]} />
      {/* Up, both at once */}
      <Arrow from={[42, 50]} to={[42, 26]} color={PAL.sky} width={5.4} head={10} />
      <Arrow from={[76, 50]} to={[76, 26]} color={PAL.sky} width={5.4} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
