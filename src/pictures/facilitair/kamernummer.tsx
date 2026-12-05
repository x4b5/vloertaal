import type { JSX } from 'react';
import { Box, PAL, Shine } from '../kit';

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
  // with the room's blue enamel plate beside it at eye level (white rim, as the house number), and on
  // the floor a moving box with the same blue plate on its front ("Schrijf het kamernummer op elke
  // doos": the box goes to this room). The number is 12 in white strokes, like the house number:
  // the owner allowed digits here too (docs/tekenstijl.md). Before: a navy sign with three dots, which read as "typing".
  'w.kamernummer': () => (
    <g strokeLinejoin="round">
      <ellipse cx="44" cy="106" rx="34" ry="4" fill="#000" opacity=".14" />
      {/* The door frame and door */}
      <rect x="10" y="12" width="60" height="94" rx="2" fill={PAL.mist} />
      <rect x="16" y="18" width="48" height="88" rx="1.5" fill={PAL.card} />
      <rect x="55" y="18" width="9" height="88" fill={PAL.cardShade} />
      <rect x="44" y="62" width="10" height="4" rx="1.5" fill={PAL.steelDark} />
      <circle cx="51" cy="64" r="3.4" fill={PAL.steel} />
      <Shine d="M21 24V46" color={PAL.cardLight} width={3} opacity={0.9} />
      {/* The room's plate beside the door */}
      <Plate x={75} y={22} w={36} h={26} />
      {/* The box for this room, with the same plate */}
      <ellipse cx="91" cy="106" rx="20" ry="3.4" fill="#000" opacity=".14" />
      <Box x={72} y={76} w={30} h={28} depth={9} tape={false} />
      <Plate x={77} y={83} w={20} h={14.4} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
