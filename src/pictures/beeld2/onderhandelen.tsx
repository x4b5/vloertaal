import type { JSX } from 'react';
import { CurveArrow, PAL } from '../kit';
import { Bust, StrangerBust } from '../bust';

export default {
  // "onderhandelen": to negotiate — Bram (for the workers) and the director (the man in the suit of "de
  // ondernemingsraad") across a table with a paper between them; two arrows go back and forth: they talk
  // until both agree.
  'w.onderhandelen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="bram" x={24} y={104} scale={0.56} expr="thinking" talk bold />
      <StrangerBust x={96} y={104} scale={0.58} flip />
      <CurveArrow from={[40, 34]} to={[80, 34]} bend={12} color={PAL.sky} width={6} head={10} />
      <CurveArrow from={[80, 52]} to={[40, 52]} bend={12} color={PAL.orange} width={6} head={10} />
      {/* The table: its top, then its front */}
      <path d="M4 100L10 92H110L116 100Z" fill={PAL.card} />
      <rect x="4" y="100" width="112" height="8" rx="1.6" fill={PAL.cardShade} />
      <path d="M48 98.5L52 93H70L66 98.5Z" fill={PAL.white} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
