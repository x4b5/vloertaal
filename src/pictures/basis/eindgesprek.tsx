import { Armen, Plaats } from '../echt/tafelmens';
import { tafelvlak } from '../echt/aantafel';
import type { JSX } from 'react';
import { PAL } from '../kit';

/** A five-pointed star centred on (x, y), outer radius r. */
const star = (x: number, y: number, r: number) =>
  `M${Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const q = i % 2 ? r * 0.45 : r;
    return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`;
  }).join('L')}Z`;
import { Bust } from '../bust';

export default {
  // "het eindgesprek": the final talk (at the end of the placement) — Henk and Jada face each other over a table
  // with the evaluation sheet between them: lines and a row of three yellow stars; Henk is talking.
  'w.eindgesprek': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Plaats who="jada" x={91} k={0.56}>
        <Bust who="jada" x={91} y={84} scale={0.56} expr="pleased" flip />
      </Plaats>
      <Plaats who="henk" x={29} k={0.56}>
        <Bust who="henk" x={29} y={84} scale={0.56} talk expr="pleased" reach={[{ side: 'r', pose: 'vel', x: 48, y: 68, rotate: 4, scale: 0.46, elbow: [49, 90], keep: true, hold: (
          <g transform="translate(13 4) scale(0.76) rotate(-4 60 60)">
        <rect x="38" y="36" width="44" height="48" rx="3" fill={PAL.paperShade} transform="translate(2 2)" />
        <rect x="38" y="36" width="44" height="48" rx="3" fill={PAL.paper} />
        {[48, 60, 72].map((x, i) => <path key={x} d={star(x, 49, 6.4)} fill={i < 3 ? PAL.yellow : PAL.mist} />)}
        <path d="M45 64H75M45 73H69" stroke={PAL.line} strokeWidth="2.8" strokeLinecap="round" />
          </g>
        ) }]} />
      </Plaats>
      {tafelvlak()}
      <Armen who="jada" x={91} k={0.56} />
      <Armen who="henk" x={29} k={0.56} wat="l" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
