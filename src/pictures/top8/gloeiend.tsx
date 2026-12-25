import { gloeistaal } from '../echt/gerei';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';

/** A rising heat wave (a wavy line) from (x, y) upwards. */
const wave = (x: number, y: number) => `M${x} ${y}q-5 -5 0 -10t0 -10t0 -10`;

export default {
  // "gloeiend": glowing hot (so hot that it shines red) — a lump of hot glass on a steel table, glowing
  // from red at its edge through orange to a yellow-white heart, a red-orange glow on the steel round it,
  // and orange heat waves above. On the intro card the heat waves keep rising: it dissolves as it rises, then comes again (the owner, 30 November 2026).
  'w.gloeiend': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The heat waves */}
      <Move kind="rise" dy={14}>
        <path d={`${wave(42, 46)}${wave(60, 42)}${wave(78, 46)}`} fill="none" stroke={PAL.orange} strokeWidth="3.8" />
      </Move>
      {gloeistaal()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
