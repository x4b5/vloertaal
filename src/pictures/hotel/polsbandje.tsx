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
        <path d="M74 89L82 104M76 87L86 100" stroke={PAL.purple} strokeWidth="3.4" />
        {/* The band round the wrist */}
        <path d="M45 81Q60 85 76 81V95Q60 99 45 95Z" fill={PAL.purple} />
        <path d="M69 82.6Q73 82 76 81V95Q73 96 69 96.6Z" fill={PAL.purpleShade} />
        <path d="M47 89.6L51 86.6L55 90.6L59 87.6L63 91.6L67 88.6L71 92" fill="none" stroke={PAL.yellow} strokeWidth="1.8" />
        <path d="M45 82.4Q60 86.4 76 82.4" fill="none" stroke={PAL.purpleLight} strokeWidth="1.4" />
        {/* The slider that closes it */}
        <rect x="70" y="82.4" width="9.4" height="13" rx="1.6" fill={PAL.silver} stroke={PAL.steel} strokeWidth="1.6" />
        </g>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
