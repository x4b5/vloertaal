import { Bust } from '../bust';
import type { JSX } from 'react';
import { PAL } from '../kit';

/** A small flame centred on (x, y) at its base, s times its size. */
const flame = (x: number, y: number, s: number) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -34C8 -24 16 -18 16 -6C16 4 9 10 0 10C-9 10 -16 4 -16 -6C-16 -14 -10 -18 -8 -24C-5 -18 -4 -15 -2 -14C-2 -22 -2 -28 0 -34Z" fill={PAL.orange} />
    <path d="M0 -10C5 -5 8 -2 8 3C8 7 4 10 0 10C-4 10 -8 7 -8 3C-8 -1 -4 -5 0 -10Z" fill={PAL.yellow} />
  </g>
);

export default {
  // "ruiken": to smell ("Ik ruik brand.") — Bram on the right, his face turned to the left, eyes closed,
  // sniffing; grey wisps of smoke rise from a small flame on the bottom left and drift to his nose.
  // No text. Replaced "de branddriehoek" on 29 November 2026.
  'w.ruiken': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="bram" x={76} y={122} scale={0.86} look="l" emotion="rest" tilt={-6} bold bare trui={[PAL.blue, PAL.blueShade]} />
      {/* The flame, and its smoke that drifts to the nose and stops short of it */}
      {flame(20, 108, 0.62)}
      <g fill="none" stroke={PAL.steel} strokeWidth="4" opacity=".8">
        <path d="M12 80Q6 72 12 64Q18 56 12 47" />
        <path d="M22 78Q15 69 23 61Q32 54 46 60" />
        <path d="M31 84Q28 76 36 72Q43 69 49 68" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
