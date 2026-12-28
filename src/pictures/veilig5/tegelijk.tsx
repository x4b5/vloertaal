import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Box, Ground, PAL, type Pt, r1 } from '../kit';
import { Figure } from '../bust';
import { Film } from '../film';
import { zacht } from '../gang';

export default {
  // "tegelijk": at the same time — Jada and Bram lift one long box together, one at each end, in
  // the same pose; two equal up arrows over the two ends: both lift at once.
  'w.tegelijk': () => (
    <Film ms={3000} draw={(t) => {
      // Both straighten their arms' bend at the same moment: the box goes up level
      const laag = 10 * (1 - zacht(t, 0.2, 0.8));
      const d = laag / 0.84;
      const [near, far]: [Pt, Pt][] = [[[8 - d * 0.25, -58 + d * 0.3], [12.4, -46.8 + d]], [[12 - d * 0.2, -59 + d * 0.35], [12, -48.4 + d]]];
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <Ground cx={60} cy={106} rx={52} ry={4} />
          <Box x={30} y={r1(53.4 + laag)} w={56} h={14} depth={7} />
          <Figure who="jada" x={23.8} y={105} s={0.84} step={0.35} expr="pleased" near={near} far={far} />
          <Figure who="bram" x={96.2} y={105} s={0.84} step={0.35} left expr="pleased" near={near} far={far} />
          {/* Up, both at once */}
          <Arrow from={[42, 50]} to={[42, 26]} color={PAL.sky} width={5.4} head={10} />
          <Arrow from={[76, 50]} to={[76, 26]} color={PAL.sky} width={5.4} head={10} />
        </g>
      );
    }} />
  ),
} as Record<string, () => JSX.Element>;
