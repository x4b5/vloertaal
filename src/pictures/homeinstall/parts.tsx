import { pannendak, zonnedak } from '../echt/restjes';
export { Zon as Sun } from '../echt/vast';
import type { ReactNode } from 'react';
import { PAL, r1, type Pt } from '../kit';

/**
 * Shared parts of the pictures of "Bij de klant: verwarming en zonnepanelen" (u.homeinstall, 6 December
 * 2026), so the roof, the solar panels, the sun and the attic are the same drawing in every picture of
 * the unit. The sun is the sun of "de zon" (group47), smaller.
 */

/**
 * A roof face seen from the front and a little from below, so it recedes upwards: a trapezoid of red
 * tiles in rows, the gutter along its foot. Its corners: bottom (8, 104)-(112, 104), top (24, 50)-(96, 50).
 * A point on it at u (0 left .. 1 right) and v (0 top .. 1 bottom): `onRoof`.
 */
export const onRoof = (u: number, v: number): Pt => {
  const l = 24 - 16 * v;
  const r = 96 + 16 * v;
  return [r1(l + (r - l) * u), r1(50 + 54 * v)];
};

export function RoofFace({ children }: { children?: ReactNode }) {
  return <g strokeLinejoin="round" strokeLinecap="round">{pannendak()}{children}</g>;
}

/** Six solar panels on the roof face, in two rows of three. */
export const SolarPanels = () => zonnedak();

/** The attic wall behind a box on the wall: light boards and one sloping roof beam across the top left. */
export function AtticWall() {
  return (
    <g>
      <rect x="4" y="8" width="112" height="100" rx="2" fill={PAL.cardLight} />
      <path d="M4 34H116M4 60H116M4 86H116" stroke={PAL.card} strokeWidth="1.6" />
      <path d="M4 40L52 8H70L4 52Z" fill={PAL.wood} />
      <path d="M4 48L64 8H70L4 52Z" fill={PAL.woodShade} />
    </g>
  );
}

/** A tiled roof slope as a background: red tiles in rows from (x0, y0) down to the bottom of the card. */
export function Tiles({ y0 = 40 }: { y0?: number }) {
  const rows = Array.from({ length: Math.ceil((120 - y0) / 12) }, (_, i) => y0 + 12 + i * 12);
  return (
    <g>
      <rect x="0" y={y0} width="120" height={120 - y0} fill={PAL.clay} />
      <path d={rows.map((y) => `M0 ${y}H120`).join('')} stroke={PAL.clayShade} strokeWidth="3" />
      <path d={rows.map((y, i) => Array.from({ length: 6 }, (_, k) => `M${(k * 24 + (i % 2) * 12) % 132} ${y - 12}V${y}`).join('')).join('')} stroke={PAL.clayShade} strokeWidth="1.4" opacity=".7" />
    </g>
  );
}
