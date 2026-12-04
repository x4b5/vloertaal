import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "de kantjes ervan aflopen" (literally: to walk the little edges off it): to do as little as you
  // can — a big square floor plate seen from above; the dashed way goes round along its edges,
  // never across it, and a small worker walks that way on the front edge.
  'w.kantjes': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={100} rx={52} ry={4} />
      {/* The square: its top, its front and its right side */}
      <path d="M8 92H80V98H8Z" fill={PAL.steel} />
      <path d="M80 92L112 44V50L80 98Z" fill={PAL.steelDark} />
      <path d="M8 92L40 44H112L80 92Z" fill={PAL.mist} />
      {/* The way round, along the edges, with an arrow head on the right edge */}
      <path d="M36 86H76L102 49H44L18 86H22" fill="none" stroke={PAL.sky} strokeWidth="3.4" strokeDasharray="6 6" />
      <path d="M93 61.6L90.8 76.8L79.4 68.8Z" fill={PAL.sky} />
      {/* The worker on the front edge */}
      <Figure who="bram" x={30} y={90} s={0.5} step={0.8} expr="neutral" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
