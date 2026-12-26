import type { JSX } from 'react';
import { Hand, PAL, SKIN, limb } from '../kit';

export default {
  // "het polsbandje": the wristband of a festival — a raised arm, hand open, seen from the front,
  // and round the wrist a woven purple band with a yellow zigzag, closed with a silver slider; its
  // two loose ends hang down at the side.
  'w.polsbandje': () => {
    const [s, sh] = SKIN.henk;
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* The forearm from the bottom, and the hand */}
        <path d={limb([62, 124], [60, 74], 27, 21)} fill={s} />
        <path d="M68 120L66 80L71 76L76 124Z" fill={sh} opacity=".7" />
        <Hand pose="open" x={60} y={76} scale={1.06} skin={SKIN.henk} />
        <g transform="translate(8.400 0) scale(.86 1)">
        {/* The loose ends of the band */}
        <path d="M68 92L71 109M70 92L77 107" stroke={PAL.purple} strokeWidth="3.4" />
        {/* The band round the wrist */}
        <path d="M46 80Q60 87 76 80Q77 87 76 94Q60 102 45.500 94Q45 87 46 80Z" fill={PAL.purple} />
        <path d="M69 83Q73 82 76 80Q77 87 76 94Q73 96 69 97.600Z" fill={PAL.purpleShade} />
        <path d="M47 89.6L51 86.6L55 90.6L59 87.6L63 91.6L67 88.6L71 92" fill="none" stroke={PAL.yellow} strokeWidth="1.8" />
        <path d="M46.500 81.800Q60 88.400 75.500 81.800" fill="none" stroke={PAL.purpleLight} strokeWidth="1.4" />
        {/* The slider that closes it */}
        <rect x="64" y="83" width="9.4" height="13" rx="1.6" transform="rotate(-9 68 90)" fill={PAL.silver} stroke={PAL.steel} strokeWidth="1.6" />
        </g>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
