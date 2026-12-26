import { Magnifier } from '../gedeeld';
import type { JSX } from 'react';
import { Box, Ground } from '../kit';
import { Bust } from '../bust';

export default {
  // "nakijken": to check (look at the work again) — the work is done (a packed box), and Henk looks
  // it over once more through a magnifying glass. A memory picture ('hook').
  'w.nakijken': () => (
    <g>
      <Ground cx={36} cy={106} rx={30} ry={4} />
      <Box x={10} y={62} w={44} h={42} depth={12} label />
      <Bust who="henk" x={88} y={128} scale={0.6} bold expr="thinking" flip reach={[{ side: 'l', mirror: true, pose: 'hold', x: 65.5, y: 76, rotate: -45, scale: 0.46, elbow: [74, 106], keep: true, hold: <Magnifier cx={40} cy={52} r={16} /> }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
