import { gloeistaaf } from '../echt/tiende';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';

/** A rising heat wave (a wavy line) from (x, y) upwards. */
const wave = (x: number, y: number) => `M${x} ${y}q-5 -5 0 -10t0 -10t0 -10`;

export default {
  // "gloeiend": glowing hot — a bar of steel in the smith's tongs over an anvil, white at its end and
  // through yellow and orange to dark red, with orange heat waves above. On the intro card the heat
  // waves keep rising (the owner, 30 November 2026).
  'w.gloeiend': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The heat waves */}
      <Move kind="rise" dy={14}>
        <path d={`${wave(42, 46)}${wave(60, 42)}${wave(78, 46)}`} fill="none" stroke={PAL.orange} strokeWidth="3.8" />
      </Move>
      {gloeistaaf()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
