import { PAL } from './kit';

// Sitting (24 December 2026, the owner on "de baas": he sits, but it does not look like it).

/**
 * The closed front of a desk or a table with people behind it, from `y` (just under the top) to the floor.
 * With open legs you looked under the table and saw nobody there: a chest on a table top. Draw it before the
 * top and after the people.
 */
export function Voorkant({ x0, x1, y, floor = 109 }: { x0: number; x1: number; y: number; floor?: number }) {
  return (
    <g>
      <rect x={x0} y={y} width={x1 - x0} height={floor - y} rx="1.4" fill={PAL.woodShade} />
      <path d={`M${x1 - 12} ${y}H${x1}V${floor - 1.4}Q${x1} ${floor} ${x1 - 1.4} ${floor}H${x1 - 12}Z`} fill={PAL.cardDark} opacity=".55" />
    </g>
  );
}

/** A plain chair seen from the side, for a `Pose` whose hip is at (x, y) at scale `s`; the floor is 28.4 × s lower. */
export function Zijstoel({ x, y, s = 1, left = false }: { x: number; y: number; s?: number; left?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${left ? -s : s} ${s})`} strokeLinecap="round" strokeLinejoin="round">
      <path d="M-9 7L-11 27M13 7L15 27" stroke={PAL.steelDark} strokeWidth="2.8" fill="none" />
      <path d="M-14.6 -25Q-14.4 -27.4 -12 -27.2Q-10 -27 -9.8 -25L-7.4 4.4H-12Z" fill={PAL.blueShade} />
      <rect x="-12.4" y="3.6" width="28" height="5" rx="1.8" fill={PAL.blueLight} />
      <path d="M-12.4 6.6H15.6Q15.4 8.6 13.8 8.6H-10.6Q-12.2 8.6 -12.4 6.6Z" fill={PAL.blueShade} />
    </g>
  );
}
