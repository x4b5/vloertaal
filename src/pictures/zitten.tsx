import { PAL } from './kit';

// Sitting (24 December 2026, the owner on "de baas": he sits, but it does not look like it).

/**
 * The closed front of a desk or a table with people behind it, from `y` (just under the top) to the floor.
 * With open legs you looked under the table and saw nobody there: a chest on a table top. Draw it before the
 * top and after the people.
 */
export function Voorkant({ x0, x1, y, floor = 109 }: { x0: number; x1: number; y: number; floor?: number }) {
  const b = floor - y;
  return (
    <g>
      {/* The panel set back between the two side legs, dark under the top */}
      <rect x={x0 + 4} y={y} width={x1 - x0 - 8} height={b - 2.4} fill={PAL.woodShade} />
      <path d={`M${x0 + 4} ${y}H${x1 - 4}V${y + Math.min(4.6, b * 0.4)}L${x0 + 8} ${y + Math.min(3, b * 0.25)}H${x0 + 4}Z`} fill={PAL.cardDark} opacity=".5" />
      <path d={`M${x0 + 4} ${y}H${x0 + 5.6}V${floor - 2.4}H${x0 + 4}Z`} fill={PAL.cardDark} opacity=".6" />
      {[x0, x1 - 6].map((x) => (
        <g key={x}>
          <path d={`M${x} ${y}H${x + 6}V${floor}H${x}Z`} fill={PAL.wood} />
          <path d={`M${x + 4.8} ${y}H${x + 6}V${floor}H${x + 4.8}Z`} fill={PAL.cardDark} opacity=".45" />
          <path d={`M${x} ${y}H${x + 6}V${y + 1.6}H${x}Z`} fill={PAL.cardDark} opacity=".45" />
        </g>
      ))}
    </g>
  );
}

/** The top of a table or a counter, a little from above: what stands on it stands at `y`. `h` is the thickness of the edge. */
export function Blad({ x0, x1, y, h = 4.6, top = PAL.cardLight, edge = PAL.wood }: { x0: number; x1: number; y: number; h?: number; top?: string; edge?: string }) {
  const v = y + 3.4;
  return (
    <g>
      <path d={`M${x0 + 5} ${y - 3.4}H${x1 - 5}L${x1} ${v}H${x0}Z`} fill={top} />
      <path d={`M${x0} ${v}H${x1}V${v + h - 1}Q${x1} ${v + h} ${x1 - 1} ${v + h}H${x0 + 1}Q${x0} ${v + h} ${x0} ${v + h - 1}Z`} fill={edge} />
      <path d={`M${x0 + 0.6} ${v + 0.3}H${x1 - 0.6}`} stroke={PAL.white} strokeWidth=".6" opacity=".55" />
      <path d={`M${x0 + 1} ${v + h - 0.4}H${x1 - 1}`} stroke={PAL.cardDark} strokeWidth=".8" opacity=".6" />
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
