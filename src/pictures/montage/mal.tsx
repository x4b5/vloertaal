import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Ground, Move, PAL, Shine, r1 } from '../kit';

/** The depth axis of the slanted view: one unit of depth goes this far right and up. */
const DX = 0.6;
const DY = -0.8;

/** The base plate: front bottom left corner, width, depth, thickness. */
const OX = 12;
const OY = 101;
const W = 76;
const D = 32;
const T = 13;

type P = [number, number];
const iso = (u: number, v: number, z = 0): P => [r1(OX + u + v * DX), r1(OY - z + v * DY)];
const quad = (...p: P[]) => `M${p.map(([x, y]) => `${x} ${y}`).join('L')}Z`;

/** A box on the plate: u0..u1, v0..v1, z0..z1, with its front, top and right faces. */
const box = (u0: number, u1: number, v0: number, v1: number, z0: number, z1: number, front: string, top: string, side: string) => (
  <g>
    <path d={quad(iso(u1, v0, z0), iso(u1, v1, z0), iso(u1, v1, z1), iso(u1, v0, z1))} fill={side} />
    <path d={quad(iso(u0, v0, z1), iso(u1, v0, z1), iso(u1, v1, z1), iso(u0, v1, z1))} fill={top} />
    <path d={quad(iso(u0, v0, z0), iso(u1, v0, z0), iso(u1, v0, z1), iso(u0, v0, z1))} fill={front} />
  </g>
);

export default {
  // "de mal": the assembly jig (round 8, 5 December 2026) — a dark steel base plate with an L-shaped
  // recess cut into its top; a blue L-shaped part hangs just over it, the same shape, and a big arrow
  // points down into the recess: the part fits in exactly one way. Before, a bracket under two yellow
  // clamps: what a jig does did not show.
  // On the intro card the part drops into the recess, once.
  'w.mal': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={102} rx={48} ry={4.5} />
      {/* The base plate */}
      {box(0, W, 0, D, 0, T, PAL.slate, PAL.steel, PAL.slateDark)}
      {/* The L-shaped recess in its top: dark floor, its far walls lit */}
      <path d={quad(iso(18, 6, T), iso(58, 6, T), iso(58, 16, T), iso(32, 16, T), iso(32, 27, T), iso(18, 27, T))} fill={PAL.slateDark} />
      <path d={`M${iso(18, 27, T).join(' ')}L${iso(32, 27, T).join(' ')}M${iso(32, 16, T).join(' ')}L${iso(58, 16, T).join(' ')}`} stroke={PAL.mist} strokeWidth="1.6" />
      {/* The part, the same L, coming down into it */}
      <Move kind="drop" dy={-22} once>
        <g transform="translate(0 -26)">
          {box(18, 32, 6, 27, T, T + 8, PAL.blue, PAL.blueLight, PAL.blueShade)}
          {box(32, 58, 6, 16, T, T + 8, PAL.blue, PAL.blueLight, PAL.blueShade)}
          <Shine d={`M${iso(20, 6, T + 6).join(' ')}L${iso(56, 6, T + 6).join(' ')}`} width={2.2} opacity={0.6} />
        </g>
      </Move>
      <Arrow from={[98, 14]} to={[98, 62]} color={PAL.sky} width={8} head={14} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
