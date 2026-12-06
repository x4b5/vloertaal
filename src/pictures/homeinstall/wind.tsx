import type { JSX } from 'react';
import { Ground, PAL, Shade } from '../kit';

/** A leaf blowing along, at (x, y), turned `a` degrees. */
const Leaf = ({ x, y, a }: { x: number; y: number; a: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d="M-5 0Q0 -4.4 5 0Q0 4.4 -5 0Z" fill={PAL.leaf} />
    <path d="M-5 0H4" stroke={PAL.leafShade} strokeWidth="1.2" />
  </g>
);

export default {
  // "de wind": the wind — curling wind lines blow from the left over a flag on its pole (stretched out
  // and waving) and a small tree bent over to the right, leaves flying off it.
  'w.wind': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={64} cy={105} rx={46} ry={4} />
      {/* The flag on its pole */}
      <rect x="18" y="12" width="4" height="94" rx="1" fill={PAL.steel} />
      <path d="M22 16Q34 10 44 16Q54 22 64 16V40Q54 46 44 40Q34 34 22 40Z" fill={PAL.orange} />
      <path d="M44 16Q54 22 64 16V40Q54 46 44 40Z" fill={PAL.orangeShade} />
      {/* The tree, bent over to the right */}
      <path d="M82 106Q84 86 96 72L101 75Q92 88 92 106Z" fill={PAL.wood} />
      <Shade color={PAL.greenShade} opacity={1} at={[118, 64, 14, 24]}>
        <g fill={PAL.green}>
          <ellipse cx="104" cy="62" rx="12" ry="16" transform="rotate(28 104 62)" />
          <circle cx="94" cy="66" r="10" />
          <circle cx="108" cy="74" r="8" />
        </g>
      </Shade>
      {/* The wind lines */}
      <g fill="none" stroke={PAL.sky} strokeWidth="3.4">
        <path d="M8 56H48Q58 56 58 48Q58 42 52 42" />
        <path d="M28 70H70" />
        <path d="M10 84H58Q68 84 68 92Q68 98 62 98" />
      </g>
      <Leaf x={80} y={50} a={30} />
      <Leaf x={74} y={80} a={-20} />
      <Leaf x={112} y={92} a={60} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
