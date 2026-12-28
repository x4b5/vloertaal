import { bosje } from '../echt/zorgding';
import type { JSX } from 'react';
import { Bust } from '../bust';

export default {
  // "bedanken": to thank — Jada, smiling, gives Henk a bunch of flowers at the end of her time there.
  // On the intro card the flowers go from her to him (once).
  'w.bedanken': () => (
    <g>
      <Bust who="henk" x={100} y={122} scale={0.62} expr="joy" flip />
      {/* She gives him the flowers, her hand round the paper, her arm bent from her shoulder */}
      <Bust who="jada" x={21} y={122} scale={0.62} expr="pleased" reach={[{ side: 'r', pose: 'grip', x: 59, y: 101, rotate: 24, scale: 0.5, elbow: [49, 117.5], keep: true, move: { kind: 'from', dx: -8, once: true }, hold: (
        <g transform="translate(21 15) scale(.66) rotate(4 60 100)">{bosje()}</g>
      ) }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
