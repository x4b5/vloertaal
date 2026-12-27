import { bosje } from '../echt/zorgding';
import type { JSX } from 'react';
import { Bust } from '../bust';

export default {
  // "bedanken": to thank — Jada, smiling, gives Henk a bunch of flowers at the end of her time there.
  // On the intro card the flowers go from her to him (once).
  'w.bedanken': () => (
    <g>
      <Bust who="henk" x={97} y={123} scale={0.7} expr="joy" flip />
      {/* She gives him the flowers, her hand round the paper, her arm from her shoulder */}
      <Bust who="jada" x={26} y={123} scale={0.7} expr="pleased" reach={[{ side: 'r', pose: 'grip', x: 61, y: 108, rotate: 14, scale: 0.52, elbow: [52, 119.5], keep: true, move: { kind: 'from', dx: -8, once: true }, hold: (
        <g transform="translate(22 26) scale(.66) rotate(4 60 100)">{bosje()}</g>
      ) }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
