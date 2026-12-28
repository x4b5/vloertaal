import type { JSX } from 'react';
import { Figure } from '../bust';
import { Box, Ground, type Pt, r1 } from '../kit';
import { Film } from '../film';
import { zacht } from '../gang';

export default {
  // "geholpen": helped — Jada and Bram carry one big box together, each holding one end: two
  // colleagues share the load (not "helpen", the two busts lifting).
  'w.geholpen': () => (
    <Film ms={3000} draw={(t) => {
      // Together they bring the box up from their hanging arms
      const laag = 10 * (1 - zacht(t, 0.2, 0.8));
      const d = laag / 0.84;
      const [near, far]: [Pt, Pt][] = [[[8 - d * 0.25, -58 + d * 0.3], [14, -48 + d]], [[12 - d * 0.2, -59 + d * 0.35], [14, -49 + d]]];
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <Ground cx={60} cy={106} rx={52} ry={4} />
          <Box x={40} y={r1(50.5 + laag)} w={34} h={20} depth={8} />
          <Figure who="jada" x={28.6} y={105} s={0.84} step={0.35} expr="pleased" near={near} far={far} />
          <Figure who="bram" x={91.4} y={105} s={0.84} step={0.35} left expr="pleased" near={near} far={far} />
        </g>
      );
    }} />
  ),
} as Record<string, () => JSX.Element>;
