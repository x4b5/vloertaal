import { Armen, Plaats } from '../echt/tafelmens';
import { tafelvlak } from '../echt/aantafel';
import type { JSX } from 'react';
import { Dots } from '../kitMeer';
import { PAL } from '../kit';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

/** The lime tabard of "de vrijwilliger" with its white band, in the bust's own box. */
const TABARD = (
  <g>
    <path d="M31 134L32 108Q34 97 46 94L54 94L60 112L66 94L74 94Q86 97 88 108L89 134Z" fill={PAL.lime} />
    <path d="M76 95Q86 98 88 108L89 134L78 134Z" fill={PAL.leaf} opacity=".7" />
    <path d="M33 119H89V126H33Z" fill={PAL.white} />
  </g>
);

/** Book spines on one shelf: [x, width, height, colour]. */
const SPINES: [number, number, number, string][][] = [
  [[12, 5, 15, PAL.blue], [17, 4, 13, PAL.red], [21, 6, 16, PAL.green], [27, 4, 12, PAL.yellow], [31, 5, 15, PAL.purple], [36, 4, 14, PAL.sky],
    [78, 5, 14, PAL.clay], [83, 4, 16, PAL.navyLight], [87, 6, 13, PAL.green], [93, 4, 15, PAL.red], [97, 5, 12, PAL.yellow], [102, 5, 16, PAL.blue]],
  [[12, 4, 14, PAL.clay], [16, 6, 16, PAL.sky], [22, 4, 13, PAL.purple], [26, 5, 15, PAL.red], [31, 4, 12, PAL.leaf], [35, 5, 16, PAL.blue],
    [78, 6, 15, PAL.yellow], [84, 4, 13, PAL.purple], [88, 5, 16, PAL.blue], [93, 4, 14, PAL.green], [97, 6, 15, PAL.clay], [103, 4, 12, PAL.sky]],
];

export default {
  // "het Taalhuis": free help with Dutch (in the library) — the library: book shelves behind a table;
  // Amina reads from an open book and talks, and the volunteer (Henk, in the lime tabard of "de
  // vrijwilliger") listens and helps. Not "de praattafel" (be-taalhuis.tsx: two at a table with
  // coffee, two bubbles): here the books and the volunteer. A memory picture ('hook').
  'w.taalhuis': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The book case: two shelves of books */}
      <rect x="8" y="12" width="104" height="72" rx="2" fill={PAL.woodShade} />
      {[0, 1].map((row) => {
        const base = 34 + row * 24;
        return (
          <g key={row}>
            <rect x="11" y={base - 18} width="98" height="18" fill={PAL.cardDark} />
            {SPINES[row].map(([x, w, h, c]) => <rect key={x} x={x} y={base - h} width={w - 0.8} height={h} fill={c} />)}
            <rect x="9" y={base} width="102" height="4" fill={PAL.wood} />
          </g>
        );
      })}
      <rect x="11" y="62" width="98" height="20" fill={PAL.cardDark} />
      <Plaats who="amina" x={31} k={0.56}>
        <Bust who="amina" x={31} y={84} scale={0.56} expr="pleased" talk bold />
      </Plaats>
      <Plaats who="henk" x={89} k={0.56}>
        <Bust who="henk" x={89} y={84} scale={0.56} expr="pleased" flip bold wear={TABARD} />
      </Plaats>
      {tafelvlak()}
      <g transform="translate(0 13)">
      <path d="M44 94L60 90L76 94V97L60 93L44 97Z" fill={PAL.blueShade} />
      <path d="M45 92L60 86V92L45 96Z" fill={PAL.white} />
      <path d="M75 92L60 86V92L75 96Z" fill={PAL.paper} />
      </g>
      <Armen who="amina" x={31} k={0.56} sleeve={[PAL.green, PAL.greenShade]} />
      <Armen who="henk" x={89} k={0.56} />
      <Bubble x={42} y={2} w={34} h={20} naar={[43.500, 52, 51]}>
        <Dots cx={59} cy={12} gap={8} r={2.8} />
      </Bubble>
    </g>
  ),
} as Record<string, () => JSX.Element>;
