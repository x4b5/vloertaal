import { Armen, Plaats } from '../echt/tafelmens';
import { tafelvlak } from '../echt/aantafel';
import { star } from '../gedeeld';
import type { JSX } from 'react';
import { Bust } from '../bust';
import { PAL } from '../kit';

/** The score sheet Henk holds up: three stars (two yellow) and lines under them. */
const SHEET = (
  <g strokeLinecap="round" strokeLinejoin="round" transform="rotate(-6 58 52)">
    <rect x="40" y="26" width="38" height="46" rx="2" fill={PAL.paperShade} transform="translate(2 2)" />
    <rect x="40" y="26" width="38" height="46" rx="2" fill={PAL.white} />
    <path d={star(48, 39, 6)} fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="1.6" />
    <path d={star(59, 39, 6)} fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="1.6" />
    <path d={star(70, 39, 6)} fill={PAL.mist} stroke={PAL.mist} strokeWidth="1.6" />
    <path d="M46 54H72M46 62H65" stroke={PAL.line} strokeWidth="3" />
  </g>
);

export default {
  // "het beoordelingsgesprek": the appraisal — drawing review 20 December 2026: before, the same table and
  // standing sheet as "het functioneringsgesprek", only the marks on the sheet differed. Now Henk gives his
  // judgement: he holds up the score sheet (stars, two of three yellow) towards Jada, and Jada listens
  // (no bubbles: one person judges, the other hears it). In "het functioneringsgesprek" both talk.
  'w.beoordelingsgesprek': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Plaats who="jada" x={29} k={0.56}>
        <Bust who="jada" x={29} y={84} scale={0.56} expr="neutral" bold />
      </Plaats>
      <Plaats who="henk" x={91} k={0.56}>
        <Bust who="henk" x={91} y={84} scale={0.56} expr="neutral" talk bold flip reach={[
          { side: 'l', pose: 'vel', x: 71, y: 72, rotate: -8, scale: 0.46, mirror: true, elbow: [71, 90], keep: true, hold: <g transform="translate(9 -2) scale(.86)">{SHEET}</g> },
        ]} />
      </Plaats>
      {tafelvlak()}
      <Armen who="jada" x={29} k={0.56} />
      <Armen who="henk" x={91} k={0.56} wat="r" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
