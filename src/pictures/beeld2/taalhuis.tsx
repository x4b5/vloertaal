import type { JSX } from 'react';
import { Bubble, Dots, PAL, Shine } from '../kit';
import { Bust } from '../bust';

/** A heart, centred near (x, y), `s` times 1 (as on the tabard of "de vrijwilliger"). */
const heart = (x: number, y: number, s: number) =>
  `M${x} ${y - 4 * s}C${x} ${y - 12 * s} ${x - 14 * s} ${y - 12 * s} ${x - 14 * s} ${y - 2 * s}C${x - 14 * s} ${y + 6 * s} ${x} ${y + 12 * s} ${x} ${y + 14 * s}C${x} ${y + 12 * s} ${x + 14 * s} ${y + 6 * s} ${x + 14 * s} ${y - 2 * s}C${x + 14 * s} ${y - 12 * s} ${x} ${y - 12 * s} ${x} ${y - 4 * s}Z`;

/** The lime tabard of "de vrijwilliger" with its red heart, in the bust's own box. */
const TABARD = (
  <g>
    <path d="M31 134L32 108Q34 97 46 94L54 94L60 112L66 94L74 94Q86 97 88 108L89 134Z" fill={PAL.lime} />
    <path d="M76 95Q86 98 88 108L89 134L78 134Z" fill={PAL.leaf} opacity=".7" />
    <path d={heart(60, 121, 0.62)} fill={PAL.red} />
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
      <Bust who="amina" x={34} y={100} scale={0.52} expr="pleased" talk bold />
      <Bust who="henk" x={88} y={100} scale={0.52} expr="pleased" flip bold wear={TABARD} />
      {/* The table, with the open book */}
      <rect x="6" y="94" width="108" height="8" rx="3" fill={PAL.cardShade} />
      <rect x="6" y="90" width="108" height="7" rx="3" fill={PAL.card} />
      <path d="M8 104V110M112 104V110" stroke={PAL.cardDark} strokeWidth="5" />
      <path d="M44 94L60 90L76 94V97L60 93L44 97Z" fill={PAL.blueShade} />
      <path d="M45 92L60 86V92L45 96Z" fill={PAL.white} />
      <path d="M75 92L60 86V92L75 96Z" fill={PAL.paper} />
      <Shine d="M12 92H26" width={2.4} opacity={0.5} />
      <Bubble x={10} y={6} w={40} h={22} tail="left">
        <Dots cx={30} cy={17} gap={9} r={3.2} />
      </Bubble>
    </g>
  ),
} as Record<string, () => JSX.Element>;
