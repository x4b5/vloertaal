import type { JSX } from 'react';
import { Move, PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "bedanken": to thank — Jada, smiling, gives Henk a bunch of flowers at the end of her time there.
  // On the intro card the flowers go from her to him (once).
  'w.bedanken': () => (
    <g>
      <Bust who="jada" x={25} y={123} scale={0.73} expr="pleased" />
      <Bust who="henk" x={99} y={123} scale={0.73} expr="joy" flip />
      <g transform="translate(-18 -30) scale(1.3)">
        {/* The flowers, wrapped in paper */}
        <Move kind="from" dx={-22} once>
          <g transform="translate(3 27) scale(0.82) rotate(-10 60 80)">
            {[[50, 54, PAL.yellow], [62, 50, PAL.red], [72, 58, PAL.purple], [56, 64, PAL.clay], [68, 68, PAL.yellow]].map(([x, y, c]) => (
              <g key={`${x}`}>
                <circle cx={x as number} cy={y as number} r="7" fill={c as string} />
                <circle cx={x as number} cy={y as number} r="2.6" fill={PAL.yellowShade} />
              </g>
            ))}
            <path d="M48 70L74 70L64 104H58Z" fill={PAL.green} />
            <path d="M44 66L78 66L66 104H56Z" fill="#e3f5ff" />
            <path d="M61 66L78 66L66 104Z" fill={PAL.ice} opacity=".7" />
            <path d="M56 86H66" stroke={PAL.red} strokeWidth="4" strokeLinecap="round" />
          </g>
        </Move>
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
