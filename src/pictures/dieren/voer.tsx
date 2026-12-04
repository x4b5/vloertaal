import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

/** A feed pellet: a short brown stick with round ends, a darker and a lighter kind. */
const pellets = (list: [number, number, number][], color: string) =>
  list.map(([x, y, a], i) => (
    <path key={i} d={`M${x} ${y}l${(4.4 * Math.cos((a * Math.PI) / 180)).toFixed(1)} ${(4.4 * Math.sin((a * Math.PI) / 180)).toFixed(1)}`} stroke={color} strokeWidth="3.4" />
  ));

export default {
  // "het voer": the feed — a metal grain scoop, open at the front (to the left) like a shovel, heaped with brown feed pellets
  // (short sticks with round ends), a few pellets spilled on the floor in front of it.
  'w.voer': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={62} cy={104} rx={48} ry={4} />
      {/* The handle out of the back of the scoop */}
      <path d="M88 72H102" stroke={PAL.steelDark} strokeWidth="5" />
      <path d="M98 72H109" stroke={PAL.slate} strokeWidth="8" />
      {/* The heap of pellets, above the rim */}
      <path d="M12 62Q20 46 36 42Q50 30 66 36Q84 40 90 60Z" fill={PAL.card} />
      <path d="M70 37Q84 42 90 60L70 62Q76 50 70 37Z" fill={PAL.cardShade} />
      {pellets([[26, 52, -30], [36, 46, 10], [48, 40, -60], [58, 42, 20], [66, 40, -20], [42, 54, 30], [54, 50, -10], [70, 48, 60], [78, 52, -40], [30, 58, 0], [62, 56, 15]], PAL.cardDark)}
      {pellets([[30, 48, 40], [44, 46, -20], [54, 36, 30], [60, 48, 80], [74, 44, -10], [48, 58, -45], [20, 58, 20]], PAL.cardLight)}
      {/* The scoop: a metal grain scoop seen from the side, open at the front like a shovel, the
          back closed and round, the handle out of the back */}
      <path d="M8 62H90V90Q90 100 80 100H40Q20 100 8 62Z" fill={PAL.silver} />
      <path d="M74 62H90V90Q90 100 80 100H74Z" fill={PAL.silverShade} />
      <path d="M8 62H90" stroke={PAL.steel} strokeWidth="3" />
      <path d="M26 88Q32 94 42 94H72" fill="none" stroke={PAL.silverShade} strokeWidth="1.8" />
      <Shine d="M22 68H58" width={3} opacity={0.8} />
      {/* Pellets spilled on the floor */}
      {pellets([[14, 101, 10], [24, 104, -15], [96, 103, 20], [104, 100.6, -30]], PAL.cardDark)}
    </g>
  ),
} as Record<string, () => JSX.Element>;
