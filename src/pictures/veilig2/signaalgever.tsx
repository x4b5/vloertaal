import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

/** A crane hook on its block, hanging from a cable at x from the top. */
const hook = (x: number, y: number) => (
  <g>
    <path d={`M${x} 6V${y}`} stroke={PAL.slate} strokeWidth="2.4" />
    <rect x={x - 7} y={y} width="14" height="12" rx="3" fill={PAL.yellow} />
    <rect x={x + 1} y={y} width="6" height="12" rx="2" fill={PAL.yellowShade} />
    <path d={`M${x} ${y + 12}V${y + 16}A7 7 0 0 1 ${x - 14} ${y + 16}`} fill="none" stroke={PAL.steel} strokeWidth="4.5" strokeLinecap="round" />
  </g>
);

export default {
  // "de signaalgever": the banksman — Bram in his orange hi-vis vest, his right arm straight up with the
  // palm open (the hand signal to the crane driver), and the crane's hook hanging at the top right.
  // His arm goes up into the signal (three rounds: he keeps signalling).
  'w.signaalgever': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {hook(94, 20)}
      {/* His raised arm from the shoulder, the elbow out, the open hand (6 December 2026); it swings up
          about the shoulder */}
      <Bust who="bram" x={52} y={124} scale={0.8} expr="neutral" reach={[{ side: 'l', mirror: true, x: 26, y: 58, rotate: 10, scale: 0.7, elbow: [11, 84], move: { kind: 'turn', turn: -60 } }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
