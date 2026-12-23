import type { JSX } from 'react';
import { Figure } from '../bust';
import { Box, Ground } from '../kit';

export default {
  // "geholpen": helped — Jada and Bram carry one big box together, each holding one end: two
  // colleagues share the load (not "helpen", the two busts lifting).
  'w.geholpen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={52} ry={4} />
      <Box x={40} y={53} w={34} h={20} depth={8} />
      <Figure who="jada" x={26.6} y={105} s={0.84} step={0.35} expr="pleased" near={[[8, -57], [17, -46]]} far={[[12, -58], [14, -47]]} />
      <Figure who="bram" x={93.4} y={105} s={0.84} step={0.35} left expr="pleased" near={[[8, -57], [17, -46]]} far={[[12, -58], [14, -47]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
