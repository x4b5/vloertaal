import type { JSX } from 'react';
import { PAL } from '../kit';
import { pompwagenStil } from '../echt/heffen';

/** The pallet truck of "de pompwagen", standing still, scaled by `s`: its left edge at x, its floor at y. */
const PalletTruck = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y - 106 * s}) scale(${s})`}>{pompwagenStil()}</g>
);

export default {
  // "sneller": faster (from snel: fast) — the template of "zwaarder" and "langer" (two of the same
  // thing, one difference): two pallet trucks of "de pompwagen" in two lanes. The top one stands
  // back; the bottom one is further on, with the speed lines of "snel" behind it, in the yellow
  // glow of "what is meant". A memory picture ('hook').
  'w.sneller': () => (
    <g>
      <ellipse cx={84} cy={82} rx={34} ry={28} fill={PAL.yellowLight} opacity=".85" />
      <PalletTruck x={8} y={52} s={0.5} />
      <path d="M18 74H44M10 84H40M20 94H46" stroke={PAL.line} strokeWidth="4.4" strokeLinecap="round" />
      <PalletTruck x={60} y={106} s={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
