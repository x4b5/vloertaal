import type { JSX } from 'react';
import { Ground, Motion, PAL, Shade } from '../kit';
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
      <rect x="10" y="62" width="46" height="7" rx="1.4" fill={PAL.steel} />
      <rect x="10" y="67" width="46" height="3" fill={PAL.steelDark} />
      <rect x="14" y="70" width="5" height="36" rx="1" fill={PAL.steelDark} />
      {/* Bram, startled, his left elbow at the end of the table, the hand up */}
      <Bust who="bram" x={82} y={128} scale={0.68} emotion="afraid" bold
        reach={[{ side: 'l', mirror: true, pose: 'open', x: 62, y: 70, rotate: -8, scale: 0.56, elbow: [50, 96] }]} />
      {/* Where his elbow bumped it */}
      <Motion x={46} y={84} dir={-170} spread={60} n={3} len={6} gap={7} color={PAL.line} width={3} />
      {/* The mug knocked off the edge: tipping in the air, the coffee flying out */}
      <g transform="translate(32 96) rotate(-62) scale(-1 1)">
        <Mug x={0} y={0} s={1.05} />
      </g>
      {/* The coffee: a splash out of the mug and three drops, dark brown with a lighter rim, so it
          also reads on the dark card (no hooked strokes: they read as upside-down question marks) */}
      <g fill={PAL.brown} stroke={COFFEE_RIM} strokeWidth="1.8" paintOrder="stroke">
        <path d="M13 80Q9 72 9 63Q12 66 15 62Q17 67 22 66Q20 74 15 80Z" />
        <ellipse cx="12" cy="54" rx="2.6" ry="3.8" transform="rotate(-18 12 54)" />
        <ellipse cx="22" cy="58" rx="2.3" ry="3.4" transform="rotate(20 22 58)" />
        <ellipse cx="18" cy="46" rx="2" ry="3" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
