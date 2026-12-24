import type { JSX } from 'react';
import { Ground, Move, PAL, Shade, Shine } from '../kit';
import { vuilniswagen } from '../echt/voertuigen';

/** A wheel of the lorry: black tyre, steel hub. */
const wheel = (cx: number, cy: number, r = 10) => (
  <g key={cx}>
    <circle cx={cx} cy={cy} r={r} fill={PAL.ink} />
    <circle cx={cx} cy={cy} r={r * 0.42} fill={PAL.steel} />
  </g>
);

export default {
  // "de vuilniswagen": the bin lorry, the garbage truck — seen from the side, facing left: a light grey cab
  // with an orange beacon on its roof, a big round green body (the compactor) with a yellow stripe, and the
  // dark slanted loading hopper at the back; three wheels (not the red cab and grey box of "de vrachtwagen").
  // On the intro card the lorry drives in from the right and stops: once, slowly.
  'w.vuilniswagen': vuilniswagen,
} as Record<string, () => JSX.Element>;
