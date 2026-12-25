import type { JSX } from 'react';
import { Figure } from '../bust';
import { Box, Ground } from '../kit';

export default {
  // "geholpen": helped — Jada and Bram carry one big box together, each holding one end: two
  // colleagues share the load (not "helpen", the two busts lifting).
  'w.geholpen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={52} ry={4} />
      <Box x={40} y={50.5} w={34} h={20} depth={8} />
      <Figure who="jada" x={28.6} y={105} s={0.84} step={0.35} expr="pleased" near={[[8, -58], [14, -48]]} far={[[12, -59], [14, -49]]} />
      <Figure who="bram" x={91.4} y={105} s={0.84} step={0.35} left expr="pleased" near={[[8, -58], [14, -48]]} far={[[12, -59], [14, -49]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
