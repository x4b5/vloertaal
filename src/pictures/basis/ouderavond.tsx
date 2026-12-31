import { Armen, Plaats } from '../echt/tafelmens';
import { tafelvlak } from '../echt/aantafel';
import type { JSX } from 'react';
import { Bust } from '../bust';
import { PAL, Shade } from '../kit';

export default {
  // "de ouderavond": the parents' evening (at school) — a mother (Amina) and the teacher (Henk) sit
  // across a school table with the child's drawing (a house and a sun) between them; a moon
  // above: it is in the evening.
  'w.ouderavond': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(0 -6)">
      {/* The evening: a crescent moon */}
      <path d="M66 10A13 13 0 1 0 74 34A10 10 0 1 1 66 10Z" fill={PAL.yellow} />
      </g>
      <Plaats who="henk" x={91} k={0.56}>
        <Bust who="henk" x={91} y={84} scale={0.56} expr="pleased" talk flip bold />
      </Plaats>
      <Plaats who="amina" x={29} k={0.56}>
        <Bust who="amina" x={29} y={84} scale={0.56} expr="pleased" bold reach={[{ side: 'r', pose: 'vel', x: 48, y: 74, rotate: 10, scale: 0.44, elbow: [48, 90], keep: true, hold: (
          <g transform="rotate(-4 60 82) translate(5 -20) scale(0.92)">
          <rect x="40" y="66" width="40" height="30" rx="2" fill={PAL.paperShade} transform="translate(0 2.5)" />
          <Shade color={PAL.paperShade} opacity={1} at={[84, 82, 6, 20]}>
            <rect x="40" y="66" width="40" height="30" rx="2" fill={PAL.white} />
          </Shade>
          <circle cx="70" cy="74" r="4.4" fill={PAL.yellow} />
          <path d="M46 92V82L54 75L62 82V92Z" fill={PAL.red} />
          <rect x="52" y="85" width="4" height="7" fill={PAL.white} />
          <path d="M44 93H76" stroke={PAL.leaf} strokeWidth="2.4" />
          </g>
        ) }]} />
      </Plaats>
      {tafelvlak()}
      <Armen who="henk" x={91} k={0.56} />
      <Armen who="amina" x={29} k={0.56} wat="l" sleeve={[PAL.green, PAL.greenShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
