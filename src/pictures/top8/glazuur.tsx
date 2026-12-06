import type { JSX } from 'react';
import { Move, PAL, Shade, Sparkle, r1 } from '../kit';

/** The pores of the bare baked clay: small darker specks. */
const PORES: [number, number][] = [[26, 34], [38, 46], [28, 60], [44, 30], [34, 76], [24, 88], [42, 92], [46, 62]];

export default {
  // "het glazuur": the glaze (a shiny, glassy layer on a tile or a cup) — one big square tile of baked clay
  // seen from the front: its left half still bare, dull terracotta with pores; its right half glazed, a
  // glossy blue with a wide white glint across it and a sparkle, the glaze ending in a wavy edge.
  // On the intro card the glint slides across the glaze.
  'w.glazuur': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The tile's thickness, then its face */}
      <rect x="16" y="20" width="88" height="86" rx="4" fill={PAL.clayShade} />
      <rect x="16" y="16" width="88" height="86" rx="4" fill={PAL.clay} />
      {PORES.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill={PAL.clayShade} />)}
      {/* The glaze over the right half, its wavy edge */}
      <Shade color={PAL.skyShade} opacity={1} at={[104, 80, 14, 40]}>
        <path d="M58 16H100Q104 16 104 20V98Q104 102 100 102H58Q54 94 58 86Q62 76 56 66Q52 56 58 46Q62 36 56 26Q55 20 58 16Z" fill={PAL.sky} />
      </Shade>
      <path d="M104 98Q104 102 100 102H58Q57 104 58 106H100Q104 106 104 102Z" fill={PAL.blueShade} />
      {/* The gloss: a wide glint, sliding across */}
      <Move kind="from" dx={-20}>
        <path d={`M${r1(70)} 22L${r1(82)} 22L${r1(68)} 96L${r1(60)} 96Z`} fill={PAL.white} opacity=".55" />
        <path d="M88 22L92 22L78 96L75 96Z" fill={PAL.white} opacity=".55" />
      </Move>
      <Sparkle x={92} y={30} r={6} color={PAL.white} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
