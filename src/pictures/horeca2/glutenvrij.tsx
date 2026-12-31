import { brood } from '../echt/eten';
import type { JSX } from 'react';
import { PAL } from '../kit';

/** One grain of the ear, a drop shape, at (x, y), turned `r` degrees. */
const grain = (x: number, y: number, r: number, fill: string) => (
  <ellipse cx={x} cy={y} rx="4.4" ry="7.4" fill={fill} transform={`rotate(${r} ${x} ${y})`} />
);

export default {
  // "glutenvrij": gluten-free — an ear of wheat struck through in a red ring, and in front a real loaf:
  // this bread has no wheat in it.
  'w.glutenvrij': () => (
    <g strokeLinejoin="round">
      <g transform="translate(29 33) scale(.76)">{brood()}</g>
      {/* The ear of wheat in the ring */}
      <circle cx="42" cy="44" r="30" fill={PAL.white} />
      <path d="M42 70V30" stroke={PAL.yellowShade} strokeWidth="3" strokeLinecap="round" />
      {grain(42, 26, 0, PAL.yellow)}
      {[36, 46, 56].map((y) => (
        <g key={y}>
          {grain(37, y, -28, PAL.yellow)}
          {grain(47, y, 28, PAL.yellowShade)}
        </g>
      ))}
      <circle cx="42" cy="44" r="30" fill="none" stroke={PAL.red} strokeWidth="7" />
      <path d="M21 23L63 65" stroke={PAL.red} strokeWidth="7" strokeLinecap="round" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
