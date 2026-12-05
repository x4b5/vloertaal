import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

export default {
  // "de onderbreking": the break (a time without work between two contracts) — a time line with two blue
  // blocks of work and a clear empty gap between them (a dashed, empty slot); over the gap an orange pause
  // sign.
  'w.onderbreking': () => (
    <g strokeLinejoin="round">
      {/* The time line and its ticks */}
      <path d="M8 98H112" stroke={PAL.line} strokeWidth="3" strokeLinecap="round" />
      <path d={[16, 30, 44, 58, 72, 86, 100].map((x) => `M${x} 94V102`).join('')} stroke={PAL.line} strokeWidth="2.4" strokeLinecap="round" />
      {/* The two blocks of work */}
      <rect x="8" y="66" width="38" height="22" rx="4" fill={PAL.blueShade} transform="translate(0 2.6)" />
      <rect x="8" y="66" width="38" height="22" rx="4" fill={PAL.blue} />
      <rect x="74" y="66" width="38" height="22" rx="4" fill={PAL.blueShade} transform="translate(0 2.6)" />
      <rect x="74" y="66" width="38" height="22" rx="4" fill={PAL.blue} />
      <Shine d="M13 71H30M79 71H96" width={2.4} opacity={0.5} />
      {/* The gap: an empty slot */}
      <rect x="50" y="66" width="20" height="22" rx="4" fill="none" stroke={PAL.line} strokeWidth="2.4" strokeDasharray="4 4" />
      {/* The pause sign over the gap */}
      <circle cx="60" cy="34" r="19" fill={PAL.orangeShade} transform="translate(0 2.6)" />
      <circle cx="60" cy="34" r="19" fill={PAL.orange} />
      <rect x="51" y="24" width="6.6" height="20" rx="2" fill={PAL.white} />
      <rect x="62.4" y="24" width="6.6" height="20" rx="2" fill={PAL.white} />
      <Shine d="M45 30A15 15 0 0 1 53 20" width={2.6} opacity={0.45} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
