import type { JSX } from 'react';
import { PAL, SKIN } from '../kit';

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
      {/* The whole head in profile, on its neck in a shirt: the nose up to the smoke */}
      <path d="M72 120Q74 104 88 101L108 98Q118 102 120 112V120Z" fill={PAL.blue} />
      <path d="M80 84L83 104Q96 110 108 100L106 68Z" fill={SKIN.bram[1]} />
      <path d="M90 14Q68 13 64 32Q63 38 61 42L47 56Q44 60 48 62.4L58 64Q57 68 60 70Q56 73 59 77Q60 80 58 84Q60 92 70 93Q82 93 92 84L110 66Q114 24 90 14Z" fill={SKIN.bram[0]} />
      <path d="M64 30Q62 8 88 7Q114 7 115 38Q115 58 108 72L102 72Q104 62 99 54Q93 52 95 44Q88 36 88 26Q76 31 64 30Z" fill={PAL.brown} />
      <path d="M90 50Q90 42 97 42Q104 44 102 53Q99 61 93 59Z" fill={SKIN.bram[0]} />
      <path d="M94 47Q99 46 98 52" fill="none" stroke={SKIN.bram[1]} strokeWidth="2.2" />
      <path d="M67 34Q73 30 80 33" fill="none" stroke={PAL.brown} strokeWidth="3" />
      <path d="M69 41Q73 45 79 41" fill="none" stroke={PAL.ink} strokeWidth="2.8" />
      <path d="M53 58Q56 56 59 59M60 74.6Q66 76 70 72" fill="none" stroke={SKIN.bram[1]} strokeWidth="2.6" />
      {/* The flame, and its smoke that drifts to the nose and stops short of it */}
      {flame(20, 108, 0.62)}
      <g fill="none" stroke={PAL.steel} strokeWidth="4" opacity=".75">
        <path d="M12 78Q6 70 12 62Q18 54 12 46" />
        <path d="M22 76Q16 68 23 61Q30 55 38 60" />
        <path d="M31 82Q28 74 35 71Q42 68 47 71" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
