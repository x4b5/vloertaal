import type { JSX } from 'react';
import { Hand, Move, PAL, SKIN, Shine } from '../kit';

/** A diamond around (x, y), 28 wide. */
const ruit = (x: number, y: number) => `M${x} ${y - 13}L${x + 14} ${y}L${x} ${y + 13}L${x - 14} ${y}Z`;

export default {
  // "de puzzel": the puzzle — a wooden toddler puzzle: a board with four shapes in their holes (a red
  // circle, a yellow triangle, a blue square, a green diamond), each with a little knob; a hand puts the
  // green diamond in by its knob.
  // On the intro card the heart comes down into its hole, once (the last piece goes in).
  'w.puzzel': () => (
    <g strokeLinejoin="round">
      {/* The board: depth edge, then the face */}
      <rect x="12" y="34" width="96" height="74" rx="8" fill={PAL.cardDark} />
      <rect x="12" y="30" width="96" height="74" rx="8" fill={PAL.card} />
      <Shine d="M18 38H40" width={3} opacity={0.55} />
      {/* The holes */}
      <circle cx="36" cy="52" r="13" fill={PAL.cardShade} />
      <path d="M84 39L98 63H70Z" fill={PAL.cardShade} />
      <rect x="23" y="72" width="26" height="24" rx="3" fill={PAL.cardShade} />
      <path d={ruit(84, 85)} fill={PAL.cardShade} />
      {/* The pieces in their holes, each with a knob */}
      <circle cx="36" cy="51" r="12" fill={PAL.red} />
      <circle cx="36" cy="51" r="3.6" fill={PAL.redShade} />
      <path d="M84 39.5L97 62H71Z" fill={PAL.yellow} />
      <circle cx="84" cy="54" r="3.4" fill={PAL.yellowShade} />
      <rect x="24" y="71" width="24" height="23" rx="3" fill={PAL.sky} />
      <circle cx="36" cy="82.5" r="3.6" fill={PAL.skyShade} />
      {/* The green diamond in the hand, going into its hole */}
      <Move kind="from" dy={-26} dx={6} once>
        <path d={ruit(84, 83)} fill={PAL.green} />
        <circle cx="84" cy="79" r="3.6" fill={PAL.greenShade} />
        {/* The knob between thumb and index finger (the pinch pose of 5 December 2026) */}
        <Hand pose="pinch" x={101.9} y={60.3} rotate={-150} scale={0.66} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={73} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
