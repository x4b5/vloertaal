import type { JSX } from 'react';
import { Ground, Move, PAL, Shine, r1 } from '../kit';

/** The dipstick lies along a line falling to the bottom right: from under the handle to the tip. */
const A: [number, number] = [32, 22];
const B: [number, number] = [104, 70];
const LEN = Math.hypot(B[0] - A[0], B[1] - A[1]);
const UX = (B[0] - A[0]) / LEN;
const UY = (B[1] - A[1]) / LEN;
/** A point t along the stick, s across it (to the lower left). */
const at = (t: number, s = 0): string => `${r1(A[0] + UX * t - UY * s)} ${r1(A[1] + UY * t + UX * s)}`;
/** The min and max marks on the flat tip, and the oil film between them. */
const MIN = LEN - 7;
const MAX = LEN - 30;

export default {
  // "de oliepeilstok": the dipstick — just pulled out of the car's engine (the dark engine block at the
  // bottom left, with its ribbed cover and the dipstick's tube): a long thin steel dipstick, a yellow
  // ring handle with a dark stopper at the top left; the flat tip at the right has two dark min-max
  // notches with a golden oil film between them, and a drop of oil falls from it.
  'w.oliepeilstok': () => (
    <g strokeLinecap="round">
      <Ground cx={56} cy={105} rx={48} ry={3.6} />
      {/* The engine block, its ribbed cover and the dipstick's tube (where the stick came out) */}
      <rect x="10" y="78" width="60" height="26" rx="2" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.4" paintOrder="stroke" />
      <rect x="52" y="78" width="18" height="26" rx="2" fill={PAL.slateDark} />
      <rect x="14" y="68" width="52" height="12" rx="2" fill={PAL.steel} />
      <path d="M22 70V78M30 70V78M38 70V78M46 70V78M54 70V78" stroke={PAL.steelDark} strokeWidth="1.8" />
      <path d="M18 68L14 50" stroke={PAL.steelDark} strokeWidth="5" />
      <path d="M11 50H18" stroke={PAL.yellowShade} strokeWidth="4" />
      {/* On the intro card the stick slides out along its axis (to the top left), then the drop falls */}
      <Move kind="from" dx={r1(UX * 22)} dy={r1(UY * 22)}>
        {/* The thin rod, then the wider flat tip */}
        <path d={`M${at(4)}L${at(LEN - 34)}`} stroke={PAL.steel} strokeWidth="5" />
        <path d={`M${at(LEN - 36)}L${at(LEN)}`} stroke={PAL.mist} strokeWidth="10" />
        <path d={`M${at(LEN - 36, 2.6)}L${at(LEN, 2.6)}`} stroke={PAL.steel} strokeWidth="3.6" />
        {/* The golden oil film between the marks, and the two marks */}
        <path d={`M${at(MAX)}L${at(MIN + 2)}`} stroke={PAL.yellowShade} strokeWidth="11" />
        <path d={`M${at(MAX - 0.5, -6)}L${at(MAX - 0.5, 6)}`} stroke={PAL.slateDark} strokeWidth="3" />
        <path d={`M${at(MIN, -6)}L${at(MIN, 6)}`} stroke={PAL.slateDark} strokeWidth="3" />
        <Shine d={`M${at(MAX + 4, -3)}L${at(MAX + 12, -3)}`} color={PAL.yellowShine} width={2} opacity={0.9} />
        {/* The dark rubber stopper and the yellow ring handle */}
        <path d={`M${at(3)}L${at(13)}`} stroke={PAL.slateDark} strokeWidth="11" />
        <circle cx="24" cy="15" r="11" fill="none" stroke={PAL.yellow} strokeWidth="8" />
        <path d="M33.6 10A11 11 0 0 1 29.6 24.6" fill="none" stroke={PAL.yellowShade} strokeWidth="8" strokeLinecap="butt" />
        <Shine d="M15.6 11Q17.6 6.4 22 5" color={PAL.yellowShine} width={2.4} opacity={0.9} />
      </Move>
      {/* The drop falling from the tip */}
      <Move kind="show">
        <path d="M106 76Q111 82 111 84.5A5 5 0 0 1 101 84.5Q101 82 106 76Z" fill={PAL.yellowShade} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
