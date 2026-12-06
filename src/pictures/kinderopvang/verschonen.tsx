import type { JSX } from 'react';
import { Hand, Move, PAL, SKIN, Sparkle } from '../kit';
import { Child } from '../child';

const TINT = '#e3f5ff';

/** A clean nappy held open, seen from the side: the back half with its tape, the front half folding up. */
const NAPPY = 'M58 44Q58 36 66 36H90Q96 36 96 42V48Q90 56 78 56Q64 56 58 50Z';

export default {
  // "verschonen": to change (a nappy) — round 8, 5 December 2026: seen from the side, a baby lies on
  // its back on a padded green changing mat, head on the left, legs up a little; a hand brings a
  // clean white nappy down to it, a sparkle on it. Before, only the mat and the nappies: the
  // perspective was strange and nobody was being changed.
  // On the intro card the hand brings the clean nappy down (once: one change).
  'w.verschonen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The changing mat from the side: padded, with raised ends */}
      <path d="M4 82Q4 72 12 72Q18 72 18 80H102Q102 72 108 72Q116 72 116 82V94Q116 98 112 98H8Q4 98 4 94Z" fill={PAL.green} />
      <path d="M4 90H116V94Q116 98 112 98H8Q4 98 4 94Z" fill={PAL.greenShade} />
      <rect x="10" y="98" width="100" height="8" rx="1.6" fill={PAL.wood} />
      {/* The baby on its back, head to the left */}
      <g transform="rotate(-90 96 80)">
        <Child x={96} y={80} s={1.24} age="toddler" skin={SKIN.bram} hair="short" tone="blond" expr="joy" top={[PAL.yellow, PAL.yellowShade]} legs={[PAL.white, PAL.paperShade]} sleeves="short" />
      </g>
      {/* The clean nappy and the hand bringing it */}
      <Move kind="from" dy={-26} once>
        <path d={NAPPY} fill={PAL.paperShade} transform="translate(0 3)" />
        <path d={NAPPY} fill={TINT} />
        <path d="M90 37L98 34L99 42L92 43Z" fill={PAL.sky} />
        <Hand pose="pinch" x={112} y={12} rotate={-130} scale={0.62} skin={SKIN.henk} sleeve={[PAL.purple, PAL.purpleShade]} arm={24} />
        <Sparkle x={66} y={26} r={6} color={PAL.yellow} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
