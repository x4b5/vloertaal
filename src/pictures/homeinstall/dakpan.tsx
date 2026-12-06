import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

/**
 * One pantile (a Dutch "golfpan") lying on the ground, seen from its lower end and a little from above:
 * the face runs away from us, a wide trough on the left and a round roll on the right, so its lower edge is an S, and the
 * thickness of the fired clay shows under that edge.
 */
const FACE = 'M36 50Q50 55 64 51Q74 45 86 49L96 80Q82 70 66 82Q46 96 26 82Z';
const EDGE = 'M26 82Q46 96 66 82Q82 70 96 80V89Q82 79 66 91Q46 105 26 91Z';
const ROLL = 'M64 51Q74 45 86 49L96 80Q82 70 66 82Z';
const Tile = ({ back = false }: { back?: boolean }) => (
  <g>
    <path d={EDGE} fill={back ? PAL.cardDark : PAL.clayShade} />
    <path d={FACE} fill={back ? PAL.clayShade : PAL.clay} />
    <path d={ROLL} fill={back ? PAL.clay : PAL.clayLight} />
    <path d="M36 50L26 82Q30 86 35 88L42 52Z" fill={PAL.clayShade} opacity=".6" />
    {!back && <Shine d="M72 52L78 74" color={PAL.white} width={3} opacity={0.6} />}
  </g>
);

export default {
  // "de dakpan": the roof tile — one orange-red pantile close up, seen from its lower end (a wide trough
  // and a round roll, the S-shaped lower edge showing the thickness of the clay), and beside and behind it
  // two more of the same row.
  'w.dakpan': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={46} ry={4} />
      <g transform="translate(-19 -30)"><Tile back /></g>
      <g transform="translate(23 -30)"><Tile back /></g>
      <g transform="translate(62 72) scale(1.16) translate(-61 -70)"><Tile /></g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
