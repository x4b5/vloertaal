import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "bedanken": to thank — Jada, smiling, gives Henk a bunch of flowers at the end of her time there.
  // On the intro card the flowers go from her to him (once).
  'w.bedanken': () => (
    <g>
      <Bust who="henk" x={97} y={123} scale={0.7} expr="joy" flip />
      {/* She gives him the flowers, her hand round the paper, her arm from her shoulder */}
      <Bust who="jada" x={26} y={123} scale={0.7} expr="pleased" reach={[{ side: 'r', pose: 'grip', x: 61, y: 108, rotate: 14, scale: 0.52, elbow: [55, 126], keep: true, move: { kind: 'from', dx: -8, once: true }, hold: (
        <g transform="translate(-9 6) scale(1.07) rotate(-4 60 80)">
          {[[50, 54, PAL.yellow], [62, 50, PAL.red], [72, 58, PAL.purple], [56, 64, PAL.clay], [68, 68, PAL.yellow]].map(([x, y, c]) => (
            <g key={`${x}`}>
              <circle cx={x as number} cy={y as number} r="7" fill={c as string} />
              <circle cx={x as number} cy={y as number} r="2.6" fill={PAL.yellowShade} />
            </g>
          ))}
          <path d="M48 70L74 70L64 104H58Z" fill={PAL.green} />
          <path d="M44 66L78 66L66 104H56Z" fill="#e3f5ff" />
          <path d="M61 66L78 66L66 104Z" fill={PAL.ice} opacity=".7" />
        </g>
      ) }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
