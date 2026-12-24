import type { JSX } from 'react';
import { Ground, PAL, Shade } from '../kit';
import { Bust } from '../bust';

/** A coffee mug seen from the side, the handle on the right, its bottom centred on (x, y), turned by `rotate`. */
function Mug({ x, y, rotate = 0, s = 1 }: { x: number; y: number; rotate?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      <path d="M9 -17Q17 -17 16 -10Q15 -4 8 -5" fill="none" stroke={PAL.redShade} strokeWidth="3.6" strokeLinecap="round" />
      <Shade color={PAL.redShade} opacity={1} at={[12, -10, 5, 22]}>
        <path d="M-10 -22H10V-3Q10 0 7 0H-7Q-10 0 -10 -3Z" fill={PAL.red} />
      </Shade>
      <ellipse cx="0" cy="-22" rx="10" ry="2.6" fill={PAL.brown} />
    </g>
  );
}

/** One clear step lighter than the coffee brown, in its own hue (the rim rule of dark shapes). */
const COFFEE_RIM = '#9a6a4a';

export default {
  // "per ongeluk": by accident (not on purpose) — Bram turns round at the work table and his elbow
  // knocks his mug off the edge: the mug tips over in the air, the coffee flies out, and Bram, startled,
  // lifts his hand ("oops"). A memory picture ('hook'): the gloss says "not on purpose".
  'w.perongeluk': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={34} cy={106} rx={30} ry={3.6} />
      {/* The table on the left: its top and one leg */}
      <rect x="0" y="56" width="40" height="7" rx="1.4" fill={PAL.steel} />
      <rect x="0" y="61" width="40" height="3" fill={PAL.steelDark} />
      <rect x="6" y="64" width="5" height="42" rx="1" fill={PAL.steelDark} />
      {/* The mug falls off its edge, the coffee flies out above it */}
      <g transform="translate(43 88) rotate(58)">
        <Mug x={0} y={0} s={0.9} />
      </g>
      <g fill={PAL.brown} stroke={COFFEE_RIM} strokeWidth="1.8" paintOrder="stroke">
        <path d="M62 90Q70 92 74 99Q69 98 67 102Q63 98 57 98Q56 93 62 90Z" />
        <ellipse cx="58" cy="66" rx="2.4" ry="3.6" transform="rotate(16 58 66)" />
        <ellipse cx="66" cy="76" rx="2" ry="3" transform="rotate(30 66 76)" />
      </g>
      <path d="M30 70V78M38 68V72" stroke={PAL.line} strokeWidth="3" />
      {/* Bram, startled, a hand to his cheek */}
      <Bust who="bram" x={88} y={124} scale={0.62} emotion="afraid" bold arms="raised" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
