import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

export default {
  // "het materiaal": the materials (what you need for the work) — a pallet with what the job uses up:
  // a stack of planks, bricks, a bucket of paint and a coil of cable. Not tools (that is
  // "klaarleggen", the tools on the bench): the stuff itself. A memory picture ('hook').
  'w.materiaal': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={107} rx={52} ry={4} />
      {/* The pallet */}
      <rect x="8" y="92" width="104" height="6" rx="1" fill={PAL.wood} />
      <rect x="10" y="98" width="12" height="8" rx="1" fill={PAL.woodShade} />
      <rect x="54" y="98" width="12" height="8" rx="1" fill={PAL.woodShade} />
      <rect x="98" y="98" width="12" height="8" rx="1" fill={PAL.woodShade} />
      {/* A stack of long planks, their ends to the left */}
      {[0, 1, 2, 3, 4].map((r) => (
        <g key={r}>
          <rect x={10 + (r % 2) * 3} y={86 - r * 7} width="40" height="6" rx="1" fill={r % 2 ? PAL.cardLight : PAL.wood} />
          <rect x={10 + (r % 2) * 3} y={86 - r * 7} width="5" height="6" rx="1" fill={r % 2 ? PAL.card : PAL.woodShade} />
        </g>
      ))}
      {/* Bricks */}
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <rect x={r % 2 ? 56 : 52} y={82 - r * 10} width="14" height="9" rx="1" fill={PAL.clay} />
          <rect x={r % 2 ? 71 : 67} y={82 - r * 10} width="9" height="9" rx="1" fill={PAL.clayShade} />
        </g>
      ))}
      {/* The paint bucket */}
      <path d="M84 58H108L106 91H86Z" fill={PAL.sky} />
      <path d="M100 58H108L106 91H99Z" fill={PAL.skyShade} />
      <rect x="82" y="54" width="28" height="6" rx="1.4" fill={PAL.steel} />
      <path d="M85 56Q96 38 107 56" fill="none" stroke={PAL.steelDark} strokeWidth="2.4" />
      <rect x="88" y="68" width="14" height="12" rx="1" fill={PAL.white} />
      <Shine d="M88 63V86" width={2.6} opacity={0.55} />
      {/* A coil of cable on the planks */}
      <circle cx="30" cy="40" r="14" fill="none" stroke={PAL.red} strokeWidth="7" />
      <circle cx="30" cy="40" r="14" fill="none" stroke={PAL.redShade} strokeWidth="2" strokeDasharray="4 6" />
      <path d="M42 47Q47 52 46 56" fill="none" stroke={PAL.red} strokeWidth="4" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
