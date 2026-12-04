import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

/** Kibble: small round brown chunks [x, y, r, colour]. */
const KIBBLE: [number, number, number, string][] = [
  [38, 60, 4, PAL.cardShade], [47, 55, 4.2, PAL.card], [57, 52, 4.4, PAL.cardShade], [67, 53, 4.2, PAL.card],
  [77, 57, 4, PAL.cardDark], [84, 62, 3.6, PAL.card], [43, 63, 3.8, PAL.cardDark], [53, 60, 4.2, PAL.cardDark],
  [63, 60, 4.4, PAL.cardShade], [73, 62, 4, PAL.card], [33, 64, 3.4, PAL.card], [62, 45, 3.8, PAL.cardDark], [52, 47, 3.6, PAL.card],
];

export default {
  // "de voerbak": the food bowl — a low red pet bowl with a wide, flared base that does not tip over,
  // a bone on its side, heaped with brown kibble; two chunks have dropped on the floor.
  'w.voerbak': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={102} rx={50} ry={4.4} />
      {/* The bowl: the flared body, its shade side, the dark inside of the rim */}
      <path d="M12 96L27 66H93L108 96Q109 102 103 102H17Q11 102 12 96Z" fill={PAL.red} />
      <path d="M84 66H93L108 96Q109 102 103 102H96Z" fill={PAL.redShade} />
      <path d="M14 94H106" stroke={PAL.redShade} strokeWidth="1.6" />
      <ellipse cx="60" cy="66" rx="33" ry="7.6" fill={PAL.redShade} />
      {/* The heap of kibble */}
      <path d="M30 66Q32 50 60 46Q88 50 90 66Z" fill={PAL.cardDark} />
      {KIBBLE.map(([x, y, r, c]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={c} />)}
      {/* The rim in front of the heap */}
      <path d="M27 66Q60 80 93 66" fill="none" stroke={PAL.red} strokeWidth="4.4" />
      <Shine d="M30 70Q34 72 40 73.4" color={PAL.redLight} width={2.4} opacity={0.9} />
      {/* A bone on the side */}
      <g fill={PAL.redLight}>
        <rect x="50" y="83.6" width="20" height="4.8" rx="1" />
        <circle cx="49" cy="83.6" r="3" /><circle cx="49" cy="88.4" r="3" />
        <circle cx="71" cy="83.6" r="3" /><circle cx="71" cy="88.4" r="3" />
      </g>
      {/* Two chunks on the floor in front */}
      <circle cx="24" cy="107" r="3.4" fill={PAL.cardShade} />
      <circle cx="33" cy="108.4" r="3" fill={PAL.cardDark} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
