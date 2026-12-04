import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "de kantjes ervan aflopen" (literally: to walk the little edges off it): to do as little as you
  // can — a big square floor plate seen from above; the dashed way goes round along its edges,
  // never across it, and a small worker walks that way on the front edge.
  'w.kantjes': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={96} rx={52} ry={4} />
      {/* The square: its top, its front and its right side */}
      <path d="M10 88H82V94H10Z" fill={PAL.steel} />
      <path d="M82 88L108 56V62L82 94Z" fill={PAL.steelDark} />
      <path d="M10 88L36 56H108L82 88Z" fill={PAL.mist} />
      {/* The way round, along the edges, with its arrow head on the right */}
      <path d="M44 82H78L98 60H42L22 82H30" fill="none" stroke={PAL.sky} strokeWidth="3.4" strokeDasharray="6 6" />
      <path d="M86 75L97 61.4L82 67Z" fill={PAL.sky} />
      {/* The worker on the front edge */}
      <Figure who="bram" x={44} y={86} s={0.56} step={0.8} expr="neutral" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
