import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

export default {
  // "de bungalow": the holiday cottage — a small wooden cottage with a pitched tiled roof, seen
  // from the front: a gable with a round window, and under a lower porch roof on two posts the front
  // door, a window and a wooden deck with a step.
  'w.bungalow': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={52} ry={3.6} />
      {/* The walls in horizontal boards, the right side in shade */}
      <path d="M22 50L60 24L98 50V98H22Z" fill={PAL.wood} />
      <path d="M80 37.6L98 50V98H80Z" fill={PAL.woodShade} />
      <path d="M40 40H80M30 48H90" stroke={PAL.woodShade} strokeWidth="1.4" />
      <circle cx="60" cy="40" r="5" fill={PAL.slate} />
      {/* The tiled roof */}
      <path d="M12 54L60 18L108 54" fill="none" stroke={PAL.clay} strokeWidth="9" />
      <path d="M60 18L108 54" fill="none" stroke={PAL.clayShade} strokeWidth="9" />
      {/* Under the porch: the door, the window */}
      <rect x="22" y="62" width="76" height="36" fill={PAL.woodShade} />
      <rect x="30" y="66" width="18" height="32" rx="1" fill={PAL.green} />
      <rect x="43" y="66" width="5" height="32" fill={PAL.greenShade} />
      <rect x="43" y="82" width="3" height="4" rx=".8" fill={PAL.brass} />
      <rect x="58" y="68" width="30" height="18" rx="1" fill={PAL.white} />
      <rect x="60" y="70" width="12" height="14" fill={PAL.sky} />
      <rect x="74" y="70" width="12" height="14" fill={PAL.skyShade} />
      {/* The porch roof on its two posts */}
      <path d="M14 66L18 56H102L106 66Z" fill={PAL.clayShade} />
      <path d="M18 56H102L103 59H17Z" fill={PAL.clay} />
      <rect x="20" y="66" width="5" height="32" rx="1" fill={PAL.cardLight} />
      <rect x="95" y="66" width="5" height="32" rx="1" fill={PAL.card} />
      {/* The deck and the step */}
      <rect x="14" y="96" width="92" height="5" rx="1" fill={PAL.card} />
      <rect x="32" y="101" width="22" height="4" rx="1" fill={PAL.cardShade} />
      <Shine d="M20 46.6L40 31.6" color={PAL.clayLight} width={2.4} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
