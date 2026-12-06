import type { JSX } from 'react';
import { PAL, Shine } from '../kit';
import { Tiles } from './parts';

export default {
  // "het ankerpunt": the anchor point — on a tiled roof, a steel anchor bolted to the roof: a base plate,
  // a short post and a big round eye on top. The orange carabiner of a red safety line is clipped
  // through the eye, and the line runs up and away to the worker.
  'w.ankerpunt': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Tiles y0={30} />
      {/* The base plate and its bolts */}
      <path d="M26 96H74L82 104H18Z" fill={PAL.steelDark} />
      <path d="M26 92H74L80 100H20Z" fill={PAL.steel} />
      <circle cx="30" cy="96" r="2" fill={PAL.steelDark} />
      <circle cx="70" cy="96" r="2" fill={PAL.steelDark} />
      {/* The post and the eye */}
      <rect x="45" y="60" width="10" height="34" fill={PAL.steel} />
      <rect x="51" y="60" width="4" height="34" fill={PAL.steelDark} opacity=".5" />
      <circle cx="50" cy="48" r="13" fill="none" stroke={PAL.steelDark} strokeWidth="8" />
      <circle cx="50" cy="47" r="13" fill="none" stroke={PAL.mist} strokeWidth="6" />
      {/* The carabiner through the eye */}
      <g transform="rotate(30 64 36)">
        <rect x="56" y="18" width="16" height="34" rx="8" fill="none" stroke={PAL.orangeShade} strokeWidth="6" />
        <rect x="56" y="17" width="16" height="34" rx="8" fill="none" stroke={PAL.orange} strokeWidth="4.4" />
        <path d="M72 26V40" stroke={PAL.slate} strokeWidth="3.4" />
      </g>
      {/* The safety line, up and away */}
      <path d="M72 18Q84 6 116 4" fill="none" stroke={PAL.redShade} strokeWidth="7" />
      <path d="M72 18Q84 6 116 4" fill="none" stroke={PAL.red} strokeWidth="4.4" />
      <Shine d="M40 42Q42 36 48 35" width={2.4} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
