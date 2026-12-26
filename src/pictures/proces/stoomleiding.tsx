import { stoombuis } from '../echt/tweeentwintigste';
import { Waarschuwing } from '../echt/borden';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';

/** A rising heat wave (a wavy line) from (x, y) upwards. */
const wave = (x: number, y: number) => `M${x} ${y}q-4 -4 0 -8t0 -8t0 -8`;

export default {
  // "de stoomleiding": the steam pipe — a thick pipe in silver insulation (with clamping bands) hung from
  // the ceiling on two dark brackets; no steam to see, but red heat waves rise from it, and a yellow hot-surface
  // warning triangle (wavy lines over a bar) hangs on it. On the intro card the heat waves keep rising
  //: it dissolves as it rises, then comes again (the owner, 30 November 2026).
  'w.stoomleiding': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {stoombuis()}
      {/* The heat waves over the pipe */}
      <Move kind="rise" dy={14}>
        <path d={`${wave(28, 42)}${wave(40, 38)}${wave(80, 38)}${wave(92, 42)}`} fill="none" stroke={PAL.red} strokeWidth="3.4" />
      </Move>
      {/* The hot-surface warning sign */}
      <Waarschuwing x={60} y={65} s={0.45} soort="heet" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
