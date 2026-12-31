import { Armen, Plaats } from '../echt/tafelmens';
import { tafelvlak } from '../echt/aantafel';
import type { JSX } from 'react';
import { Bust } from '../bust';
import { PAL } from '../kit';

export default {
  // "het functioneringsgesprek": the performance review — Jada (the worker) and Henk (her supervisor)
  // sit across a table. Drawing review 20 December 2026: before, this was the same table and sheet as
  // "het beoordelingsgesprek", told apart only by small marks on the sheet, and its green tick read as a
  // judgement. Now BOTH talk (both mouths open: a talk in two directions, how it goes and what she wants to
  // learn), and between them lies a sheet with a stepped line going up and a little seedling: growing,
  // not a mark. No tick. ("het beoordelingsgesprek": Henk holds up a sheet with stars, Jada listens.)
  'w.functioneringsgesprek': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Plaats who="henk" x={91} k={0.56}>
        <Bust who="henk" x={91} y={84} scale={0.56} expr="pleased" talk bold flip />
      </Plaats>
      <Plaats who="jada" x={29} k={0.56}>
        <Bust who="jada" x={29} y={84} scale={0.56} expr="pleased" talk bold reach={[{ side: 'r', pose: 'vel', x: 49, y: 69, rotate: 4, scale: 0.44, elbow: [49, 90], keep: true, hold: (
      <g transform="translate(8 -9) scale(.92) rotate(-3 60 66)">
        <rect x="43" y="46" width="34" height="44" rx="2" fill={PAL.paperShade} />
        <rect x="41" y="44" width="34" height="44" rx="2" fill={PAL.white} />
        <path d="M46 78H52V70H58V62H64V54" fill="none" stroke={PAL.blue} strokeWidth="3.2" />
        <path d="M61 52.4L66.4 51.2L65.4 56.6Z" fill={PAL.blue} stroke={PAL.blue} strokeWidth="2" />
        {/* The seedling in its little pot */}
        <path d="M66 82H74L73 86H67Z" fill={PAL.brown} />
        <path d="M70 82V75" stroke={PAL.green} strokeWidth="1.8" />
        <path d="M70 77Q66 76 65.4 72.6Q69 72.6 70 76ZM70 75.4Q71 72 74.6 71.6Q74.4 75 70 75.4Z" fill={PAL.green} />
      </g>
        ) }]} />
      </Plaats>
      {tafelvlak()}
      <Armen who="henk" x={91} k={0.56} />
      <Armen who="jada" x={29} k={0.56} wat="l" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
