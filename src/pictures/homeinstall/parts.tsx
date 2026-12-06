import type { ReactNode } from 'react';
import { PAL, Shade, Shine, r1, type Pt } from '../kit';

/**
 * Shared parts of the pictures of "Bij de klant: verwarming en zonnepanelen" (u.homeinstall, 6 December
 * 2026), so the roof, the solar panels, the sun and the attic are the same drawing in every picture of
 * the unit. The sun is the sun of "de zon" (group47), smaller.
 */

/** The sun of "de zon": a yellow disc with orange rays, centred on (cx, cy), the disc r. */
export function Sun({ cx, cy, r = 12 }: { cx: number; cy: number; r?: number }) {
  const k = r / 27;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${r1(k)}) translate(-60 -60)`}>
      <g stroke={PAL.orange} strokeWidth="8" strokeLinecap="round">
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * 45 * Math.PI) / 180;
          const p = (d: number) => `${Math.round(60 + Math.cos(a) * d)} ${Math.round(60 + Math.sin(a) * d)}`;
          return <path key={i} d={`M${p(36)}L${p(45)}`} />;
        })}
      </g>
      <Shade color={PAL.orange} opacity={0.75} at={[86, 72, 18, 34]}>
        <circle cx="60" cy="60" r="27" fill={PAL.yellow} />
      </Shade>
      <Shine d="M44 54Q46 44 56 41" color={PAL.yellowShine} width={4.5} opacity={0.85} />
    </g>
  );
}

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
const ROOF = 'M24 50H96L112 104H8Z';
export function RoofFace({ children }: { children?: ReactNode }) {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={ROOF} fill={PAL.clay} />
      <path d="M96 50L112 104H100L88 50Z" fill={PAL.clayShade} opacity=".6" />
      <path d={[0.17, 0.34, 0.51, 0.68, 0.85].map((v) => `M${onRoof(0, v).join(' ')}L${onRoof(1, v).join(' ')}`).join('')} stroke={PAL.clayShade} strokeWidth="2" />
      <path d="M22 50H98" stroke={PAL.clayShade} strokeWidth="4" />
      {children}
      {/* The gutter along the foot */}
      <rect x="4" y="102" width="112" height="6" rx="1.6" fill={PAL.steel} />
      <rect x="4" y="102" width="112" height="2" rx="1" fill={PAL.mist} />
    </g>
  );
}

/** One solar panel on the roof face, from (u0, v0) to (u1, v1): dark blue, a silver frame, its cells. */
export function Panel({ u0, v0, u1, v1 }: { u0: number; v0: number; u1: number; v1: number }) {
  const q = (u: number, v: number) => onRoof(u0 + (u1 - u0) * u, v0 + (v1 - v0) * v).join(' ');
  const lines = [1 / 3, 2 / 3].map((u) => `M${q(u, 0)}L${q(u, 1)}`).join('') + [0.25, 0.5, 0.75].map((v) => `M${q(0, v)}L${q(1, v)}`).join('');
  return (
    <g>
      <path d={`M${q(0, 0)}L${q(1, 0)}L${q(1, 1)}L${q(0, 1)}Z`} fill={PAL.navy} stroke={PAL.silver} strokeWidth="1.6" />
      <path d={lines} stroke={PAL.blue} strokeWidth="1.3" />
    </g>
  );
}

/** Six solar panels on the roof face, in two rows of three. */
export function SolarPanels() {
  const us: [number, number][] = [[0.07, 0.35], [0.36, 0.64], [0.65, 0.93]];
  const vs: [number, number][] = [[0.1, 0.43], [0.46, 0.8]];
  return (
    <g>
      {vs.map(([v0, v1]) => us.map(([u0, u1]) => <Panel key={`${u0}${v0}`} u0={u0} v0={v0} u1={u1} v1={v1} />))}
      <Shine d={`M${onRoof(0.1, 0.16).join(' ')}L${onRoof(0.2, 0.16).join(' ')}`} width={2} opacity={0.5} />
    </g>
  );
}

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
