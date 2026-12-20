import type { JSX } from 'react';
import { Bust } from '../bust';
import { Bubble, Dots, PAL } from '../kit';

export default {
  // "het functioneringsgesprek": the performance review — Jada (the worker) and Henk (her supervisor)
  // sit across a table. Drawing review 20 December 2026: before, this was the same table and sheet as
  // "het beoordelingsgesprek", told apart only by small marks on the sheet, and its green tick read as a
  // judgement. Now BOTH talk (two bubbles: a talk in two directions, how it goes and what she wants to
  // learn), and between them lies a sheet with a stepped line going up and a little seedling: growing,
  // not a mark. No tick. ("het beoordelingsgesprek": Henk holds up a sheet with stars, Jada listens.)
  'w.functioneringsgesprek': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Bust who="jada" x={31} y={100} scale={0.5} expr="pleased" talk bold />
      <Bust who="henk" x={89} y={100} scale={0.5} expr="pleased" talk bold flip />
      {/* Both talk */}
      <Bubble x={20} y={4} w={34} h={22} tail="left" fill="#fff3d6" depth={PAL.yellowLight}>
        <Dots cx={37} cy={15} gap={8.4} r={3} color={PAL.yellowShade} />
      </Bubble>
      <Bubble x={66} y={4} w={34} h={22} tail="right">
        <Dots cx={83} cy={15} gap={8.4} r={3} color={PAL.skyShade} />
      </Bubble>
      {/* The table */}
      <rect x="14" y="96" width="7" height="12" rx="2" fill={PAL.cardDark} />
      <rect x="99" y="96" width="7" height="12" rx="2" fill={PAL.cardDark} />
      <rect x="6" y="90" width="108" height="9" rx="3" fill={PAL.wood} />
      <rect x="6" y="90" width="108" height="3.5" rx="1.75" fill={PAL.card} />
      {/* The sheet, standing up between them: a stepped line going up, and a seedling */}
      <g transform="rotate(-3 60 66)">
        <rect x="43" y="46" width="34" height="44" rx="2" fill={PAL.paperShade} />
        <rect x="41" y="44" width="34" height="44" rx="2" fill={PAL.white} />
        <path d="M46 78H52V70H58V62H64V54" fill="none" stroke={PAL.blue} strokeWidth="3.2" />
        <path d="M61 52.4L66.4 51.2L65.4 56.6Z" fill={PAL.blue} stroke={PAL.blue} strokeWidth="2" />
        {/* The seedling in its little pot */}
        <path d="M66 82H74L73 86H67Z" fill={PAL.brown} />
        <path d="M70 82V75" stroke={PAL.green} strokeWidth="1.8" />
        <path d="M70 77Q66 76 65.4 72.6Q69 72.6 70 76ZM70 75.4Q71 72 74.6 71.6Q74.4 75 70 75.4Z" fill={PAL.green} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
