import type { JSX } from 'react';
import { Arrow, Ground, Move, PAL, Shade, Shine } from '../kit';
import { Vuilnisauto } from '../echt/voertuigen';

/** A wheel of the lorry: black tyre, steel hub. */
const wheel = (cx: number, cy: number, r = 10) => (
  <g key={cx}>
    <circle cx={cx} cy={cy} r={r} fill={PAL.ink} />
    <circle cx={cx} cy={cy} r={r * 0.42} fill={PAL.steel} />
  </g>
);

export default {
  // "achteruitrijden": to reverse — the bin lorry of "de vuilniswagen" (facing left), a little smaller, with
  // its white reversing lights on at the back, and over it a big blue arrow pointing backwards (to the right).
  // On the intro card the lorry rolls backwards into place, once (a manoeuvre with an end, as "parkeren").
  'w.achteruitrijden': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={52} ry={4} />
      <Arrow from={[26, 20]} to={[104, 20]} color={PAL.sky} width={9} head={15} />
      <Move kind="from" dx={-28} once>
        <Vuilnisauto x={60} y={106} s={0.8} spiegel />
        {/* The reversing light, on, with its glow */}
        <circle cx="103" cy="87" r="7" fill={PAL.yellowLight} opacity=".55" />
        <circle cx="103" cy="87" r="3" fill={PAL.white} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
