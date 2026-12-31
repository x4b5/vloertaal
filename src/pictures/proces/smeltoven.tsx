import { smeltovenLijf } from '../echt/werktuig';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';

/** A rising heat wave (a wavy line) from (x, y) upwards. */
const wave = (x: number, y: number) => `M${x} ${y}q-5 -5 0 -10t0 -10t0 -10`;

export default {
  // "de smeltoven": the furnace — a big dark furnace block with a hood and a chimney, a wide arched opening
  // in its front glowing orange and yellow (the melt inside), and orange heat waves rising above it.
  // On the intro card the heat waves keep rising: it dissolves as it rises, then comes again (the owner, 30 November 2026).
  'w.smeltoven': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The heat waves */}
      <Move kind="rise" dy={14}>
        <path d={`${wave(30, 40)}${wave(46, 36)}${wave(62, 40)}`} fill="none" stroke={PAL.orange} strokeWidth="2.2" opacity=".75" />
      </Move>
      {smeltovenLijf()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
