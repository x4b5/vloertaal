import type { JSX } from 'react';
import { Motion, PAL } from '../kit';
import { Terminal } from './parts';

export default {
  // "de foutmelding": the error message — the yellow handheld scanner, its screen showing the error: a
  // red bar along the top and a big red circle with a white cross; it beeps (sound lines).
  'w.foutmelding': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Terminal x={30} y={14} s={1.25} screen={
        <g>
          <rect x="7" y="10" width="34" height="5" rx="1" fill={PAL.red} />
          <circle cx="24" cy="25" r="8" fill={PAL.red} />
          <path d="M20.6 21.6L27.4 28.4M27.4 21.6L20.6 28.4" stroke={PAL.white} strokeWidth="2.6" />
        </g>
      } />
      <Motion x={98} y={24} dir={-30} spread={70} n={3} len={8} gap={5} color={PAL.red} />
      <Motion x={22} y={24} dir={-150} spread={70} n={3} len={8} gap={5} color={PAL.red} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
