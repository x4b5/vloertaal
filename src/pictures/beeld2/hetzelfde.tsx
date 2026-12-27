import { koffiemok } from '../echt/zevenentwintigste';
import type { JSX } from 'react';
import { Ground, PAL } from '../kit';

export default {
  // "hetzelfde": the same ("het is mij hetzelfde": it is all the same to me) — two identical blue
  // mugs side by side, both in the same soft glow (neither is the one meant), and a small dashed
  // link between them: this one or that one, it is the same. A memory picture ('hook').
  'w.hetzelfde': () => (
    <g>
      <ellipse cx={30} cy={80} rx={26} ry={32} fill={PAL.yellowLight} opacity=".6" />
      <ellipse cx={90} cy={80} rx={26} ry={32} fill={PAL.yellowLight} opacity=".6" />
      <Ground cx={60} cy={104} rx={54} ry={3.6} />
      {koffiemok()}
      <g transform="translate(60 0)">{koffiemok()}</g>
      <path d="M26 48Q56 16 86 48" fill="none" stroke={PAL.steel} strokeWidth="3" strokeDasharray="5 3.6" strokeLinecap="round" />
      <circle cx={26} cy={48} r={3.6} fill={PAL.steel} />
      <circle cx={86} cy={48} r={3.6} fill={PAL.steel} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
