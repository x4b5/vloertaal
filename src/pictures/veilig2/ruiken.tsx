import type { JSX } from 'react';
import { PAL, SKIN, Shine } from '../kit';

/** A small flame centred on (x, y) at its base, s times its size. */
const flame = (x: number, y: number, s: number) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -34C8 -24 16 -18 16 -6C16 4 9 10 0 10C-9 10 -16 4 -16 -6C-16 -14 -10 -18 -8 -24C-5 -18 -4 -15 -2 -14C-2 -22 -2 -28 0 -34Z" fill={PAL.orange} />
    <path d="M0 -10C5 -5 8 -2 8 3C8 7 4 10 0 10C-4 10 -8 7 -8 3C-8 -1 -4 -5 0 -10Z" fill={PAL.yellow} />
  </g>
);

export default {
  // "ruiken": to smell ("Ik ruik brand.") — a face in profile on the right, looking left, its big nose
  // sniffing; grey wisps of smoke rise from a small flame on the bottom left and curl into the nose.
  // No text. Replaced "de branddriehoek" on 29 November 2026.
  'w.ruiken': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The face in profile: forehead, nose, lips and chin, cut off by the right edge */}
      <path
        d="M112 12H86Q70 14 68 32Q68 38 66 42L52 58Q49 62 53 64L64 65Q63 70 66 72Q62 75 65 79Q66 82 64 86Q64 96 74 100L86 106H112Z"
        fill={SKIN.bram[0]}
      />
      <path d="M112 12H98Q108 40 104 106H112Z" fill={SKIN.bram[1]} opacity=".7" />
      {/* The nostril and the closed eye */}
      <path d="M58 60Q61 58 64 61" fill="none" stroke={SKIN.bram[1]} strokeWidth="3" />
      <path d="M76 36Q80 40 85 36" fill="none" stroke={PAL.ink} strokeWidth="3" />
      {/* The flame and the smoke going to the nose */}
      {flame(22, 100, 0.55)}
      <g fill="none" stroke={PAL.steel} strokeWidth="4.5">
        <path d="M22 80Q14 70 22 62Q30 54 40 60Q46 64 50 62" />
        <path d="M30 86Q32 76 42 74Q48 73 52 68" opacity=".7" />
      </g>
      <Shine d="M74 20Q80 16 88 16" width={3} opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
