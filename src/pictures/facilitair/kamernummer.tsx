import { kamergang } from '../echt/zeventiende';
import type { JSX } from 'react';
import { PAL } from '../kit';

/** The strokes of 1 and 2, as on the house-number plate (basis/huisnummer.tsx), copied so this picture does not pull in that group. */
const DIGIT = ['M-5 -8L2 -13V13', 'M-8 -6Q-8 -13 0 -13Q8 -13 8 -6Q8 0 0 5L-9 13H9'];

/** The room's plate: blue enamel with a white rim and the number 12 in white strokes, as the house-number plate (the owner's choice, 5 December 2026: one bar read as a blank sign, two as a wall socket). */
function Plate({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const k = h / 26;
  return (
    <g>
      <rect x={x} y={y + 2.6 * k} width={w} height={h} rx={2 * k} fill={PAL.navyShade} />
      <rect x={x} y={y} width={w} height={h} rx={2 * k} fill={PAL.blue} />
      <rect x={x + 2.8 * k} y={y + 2.8 * k} width={w - 5.6 * k} height={h - 5.6 * k} rx={1.4 * k} fill="none" stroke={PAL.white} strokeWidth={1.8 * k} />
      {DIGIT.map((d, i) => (
        <path key={d} d={d} transform={`translate(${x + w / 2 + (i ? 6.2 : -6.2) * k} ${y + h / 2}) scale(${0.6 * k})`} fill="none" stroke={PAL.white} strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </g>
  );
}

export default {
  // "het kamernummer": the room number (round 7, 5 December 2026) — a closed office door in its frame
  // with the room's blue enamel plate beside it at eye level (white rim, as the house number). The number is 12 in white strokes, like the house number:
  // the owner allowed digits here too (docs/tekenstijl.md). Before: a navy sign with three dots, which read as "typing".
  'w.kamernummer': () => (
    <g strokeLinejoin="round">
      {kamergang()}
      {/* The room's plate beside the door */}
      <Plate x={74} y={38} w={38} h={27.4} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
