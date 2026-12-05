import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

export default {
  // "de kip": the chicken — a brown hen, side view, head to the left: the red comb and wattle, the
  // yellow beak, a round body with a folded wing and the tail feathers up at the back, yellow legs
  // with three toes.
  'w.kip': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={38} ry={4} />
      {/* Legs and toes */}
      <path d="M52 84V100M68 84V100" stroke={PAL.yellowShade} strokeWidth="3.4" />
      <path d="M52 100L44 103M52 100L56 103.6M52 100L50 104M68 100L60 103M68 100L72 103.6M68 100L66 104" stroke={PAL.yellowShade} strokeWidth="2.4" />
      {/* Tail feathers, the far ones darker */}
      <path d="M84 58L94 26Q98 22 102 26L104 56Z" fill={PAL.clayShade} />
      <path d="M80 60L102 34Q106 32 108 36L100 66Z" fill={PAL.brown} />
      {/* Body */}
      <Shade color={PAL.brown} opacity={0.3} at={[80, 94, 44, 22]}>
        <path d="M38 38Q24 46 24 62Q26 84 50 88H70Q92 86 100 66Q102 58 94 52Q86 56 76 56Q60 54 52 40Z" fill={PAL.clay} />
      </Shade>
      {/* The wing */}
      <path d="M50 62Q66 54 84 62Q82 76 66 78Q52 76 50 62Z" fill={PAL.clayShade} />
      <path d="M58 66Q68 64 78 66M60 72Q68 71 76 71" fill="none" stroke={PAL.brown} strokeWidth="1.6" opacity=".7" />
      {/* Head, comb, beak, wattle, eye */}
      <path d="M30 24Q30 18 34 18Q36 13 41 15Q45 13 47 18Q50 20 48 26Z" fill={PAL.red} />
      <circle cx="38" cy="32" r="11" fill={PAL.clay} />
      <path d="M28 29L17 33L28 37Z" fill={PAL.yellow} />
      <path d="M28 33L17 33L28 37Z" fill={PAL.yellowShade} />
      <path d="M27 38Q24 44 27 47Q31 48 31 42Z" fill={PAL.red} />
      <circle cx="35" cy="30" r="2.2" fill={PAL.ink} />
      <circle cx="34.3" cy="29.3" r=".7" fill={PAL.white} />
      <Shine d="M30 56Q30 48 36 44" width={3} opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
