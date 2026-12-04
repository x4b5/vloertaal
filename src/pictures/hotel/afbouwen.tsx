import type { JSX } from 'react';
import { CurveArrow, Ground, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "afbouwen": to take down, to dismantle — after the event Bram takes apart the steel frame of a
  // party tent: the canvas is off, he lifts one roof bar off the two legs that still stand, a blue
  // arrow takes it down to the pile, and the bars already taken off lie stacked on the ground.
  'w.afbouwen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={54} ry={3.6} />
      {/* What still stands: two legs and one half of the roof */}
      <path d="M14 104V52M46 104V52" stroke={PAL.steel} strokeWidth="4" />
      <path d="M14 52L30 40" stroke={PAL.steel} strokeWidth="4" />
      <path d="M14 52H46" stroke={PAL.steel} strokeWidth="3" />
      <rect x="11" y="49" width="6" height="6" rx="1" fill={PAL.steelDark} />
      <rect x="43" y="49" width="6" height="6" rx="1" fill={PAL.steelDark} />
      <rect x="27" y="37" width="6" height="6" rx="1" fill={PAL.steelDark} />
      {/* The bars already taken off, stacked on the ground */}
      <path d="M78 102H112M80 97H110M84 92H106" stroke={PAL.steel} strokeWidth="4.4" />
      <path d="M78 102H112M80 97H110M84 92H106" stroke={PAL.mist} strokeWidth="1.2" transform="translate(0 -1.2)" />
      {/* Bram, lifting the roof bar off */}
      <Figure who="bram" x={66} y={104} s={0.8} step={0.3} left expr="neutral" far={[[0, -62], [6, -77]]} near={[[18, -64], [16, -80]]}>
        <path d="M44 -90L-6 -74" stroke={PAL.steel} strokeWidth="5" />
        <path d="M44 -91.4L-6 -75.4" stroke={PAL.mist} strokeWidth="1.4" />
      </Figure>
      {/* It comes down, onto the pile */}
      <CurveArrow from={[88, 30]} to={[100, 80]} bend={10} color={PAL.sky} width={5} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
