import type { JSX } from 'react';
import { CurveArrow, Ground, PAL } from '../kit';
import { Figure } from '../bust';

/** A steel bar of the tent frame as a thick stroke with a light top edge. */
const bar = (d: string, w = 4.4) => (
  <g>
    <path d={d} stroke={PAL.steel} strokeWidth={w} fill="none" />
    <path d={d} stroke={PAL.mist} strokeWidth="1.2" fill="none" transform="translate(-.6 -1)" />
  </g>
);

export default {
  // "afbouwen": to take down, to dismantle — after the event Bram takes apart the steel frame of a
  // party tent. On the left what still stands: one leg and one half of the roof; dashed lines show
  // the bars that are already gone. Bram walks away from it to the right, a bar low in his hands, to
  // the neat pile of bars on the ground; a big arrow goes from the frame over him down to the pile.
  'w.afbouwen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={54} ry={3.4} />
      {/* The bars already gone: dashed where they stood */}
      <path d="M42 102V58L28 46" fill="none" stroke={PAL.steel} strokeWidth="2.6" strokeDasharray="4 4" />
      {/* What still stands: one leg and the left half of the roof, with its joints */}
      {bar('M14 103V58')}
      {bar('M14 58L28 46')}
      <rect x="10.5" y="54.5" width="7" height="7" rx="1" fill={PAL.steelDark} />
      <rect x="24.5" y="42.5" width="7" height="7" rx="1" fill={PAL.steelDark} />
      <rect x="9" y="101" width="10" height="3" rx="1" fill={PAL.steelDark} />
      <rect x="37" y="101" width="10" height="3" rx="1" fill={PAL.steelDark} />
      {/* The pile of bars already taken off, neat on the ground */}
      {bar('M80 101.6H112', 4.6)}
      {bar('M82 96.4H110', 4.6)}
      {bar('M86 91.2H106', 4.6)}
      {/* Bram walking away from the frame with a bar low in both hands */}
      <Figure who="bram" x={62} y={104} s={0.68} step={0.65} expr="neutral" far={[[-8, -56], [6, -50]]} near={[[16, -58], [22, -50]]}>
        <path d="M-14 -48H40" stroke={PAL.steel} strokeWidth="5.4" />
        <path d="M-14 -49.6H40" stroke={PAL.mist} strokeWidth="1.5" />
      </Figure>
      {/* From the frame, over him, down to the pile */}
      <CurveArrow from={[30, 30]} to={[98, 84]} bend={50} color={PAL.sky} width={5.4} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
