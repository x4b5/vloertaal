import { straal } from '../echt/twaalfde';
import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';
import { Valt } from '../stroomt';

const SK = SKIN.jada;
const drop = (x: number, y: number, r = 3.4) =>
  `M${x} ${y - r * 1.8}Q${x + r * 1.2} ${y} ${x + r} ${y + r * 0.7}A${r} ${r} 0 0 1 ${x - r} ${y + r * 0.7}Q${x - r * 1.2} ${y} ${x} ${y - r * 1.8}Z`;

export default {
  // "koelen": to cool (with cold water) — a tap at the top left runs a cold stream onto the back of a hand with a
  // red burn mark; the water splashes off. On the intro card the water keeps running (three rounds).
  'w.koelen': () => (
    <g>
      {/* The hand seen from the side (5 December 2026), back up, under the stream; the arm comes in
          from the right */}
      <Hand pose="side" x={87.2} y={78.3} rotate={-102} scale={1.28} skin={SK} sleeve={[PAL.green, PAL.greenShade]} mirror />
      {/* The burn on the back of the hand */}
      <ellipse cx="66" cy="75.6" rx="9.4" ry="4.4" fill={PAL.red} opacity=".9" transform="rotate(-12 66 75.6)" />
      <g transform="translate(16 0)">
        {/* The tap: wall plate, pipe and spout bending down */}
        <rect x="-2" y="14" width="10" height="24" rx="3" fill={PAL.steel} />
        <path d="M6 22H40Q48 22 48 30V34" stroke={PAL.steel} strokeWidth="11" fill="none" strokeLinecap="round" />
        <path d="M6 20H40Q46 20 46 26" stroke={PAL.mist} strokeWidth="4" fill="none" strokeLinecap="round" />
        <rect x="40" y="33" width="14" height="6" rx="2" fill={PAL.slate} />
        <rect x="22" y="9" width="12" height="6" rx="2.4" fill={PAL.sky} />
        <path d="M28 15V20" stroke={PAL.steel} strokeWidth="3" />
        {/* The stream (still), onto the back of the hand, where it spreads */}
        <g transform="translate(-16 0)">{straal()}</g>
        {/* Running water drops */}
        <Valt h={24} n={7} vak={[30, 38, 40, 32]}>
          <path d={drop(46, 52)} fill={PAL.sky} />
          <path d={drop(54, 58, 3)} fill={PAL.sky} />
        </Valt>
      </g>
      {/* Splashes off the hand */}
      <path d={drop(46, 70, 3)} fill={PAL.sky} />
      <path d={drop(86, 66, 3)} fill={PAL.sky} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
