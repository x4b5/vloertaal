import type { JSX } from 'react';
import { PAL } from '../kit';

export default {
  // "overslaan": to skip (to leave out for now) — a pick list of three rows, each a box and a line: a
  // sky-blue arrow jumps from the first row over the second, greyed out, to the third.
  'w.overslaan': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <rect x="34" y="10" width="72" height="96" rx="2" fill={PAL.paperShade} transform="translate(2 3)" />
      <rect x="34" y="10" width="72" height="96" rx="2" fill={PAL.white} />
      {[28, 58, 88].map((ry, i) => (
        <g key={ry} opacity={i === 1 ? 0.35 : 1}>
          <rect x="42" y={ry - 8} width="16" height="16" rx="1.5" fill={PAL.card} />
          <rect x="42" y={ry - 8} width="16" height="4" fill={PAL.cardLight} />
          <path d={`M64 ${ry - 3}H96M64 ${ry + 4}H86`} stroke={PAL.line} strokeWidth="2.8" />
        </g>
      ))}
      <path d="M58 58H96" stroke={PAL.slate} strokeWidth="2.4" strokeDasharray="3 4" />
      {/* The jump */}
      <path d="M36 28Q8 34 8 58Q8 80 28 86" fill="none" stroke={PAL.sky} strokeWidth="7" />
      <path d="M38 88L22 96L24 76Z" fill={PAL.sky} stroke={PAL.sky} strokeWidth="2" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
