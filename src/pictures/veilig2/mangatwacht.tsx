import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "de mangatwacht": the hole watch — Bram in his orange hi-vis vest stands next to an open manhole on
  // the right (a steel ring, dark inside, the top of a ladder sticking out of it), his head turned to it, a
  // black radio in his raised hand on the left.
  'w.mangatwacht': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* Bram */}
      {/* The radio in his hand (a lighter rim under the black radio, for the dark card), his fingers
          round it (pose "hold"), his arm from the shoulder, the elbow down and out (6 December 2026) */}
      <Bust who="bram" x={44} y={124} scale={0.74} expr="neutral" tilt={10} reach={[{ side: 'l', pose: 'hold', x: 21, y: 86, rotate: -4, scale: 0.6, mirror: true, elbow: [14, 120], hold: <>
        <rect x="20" y="36" width="4" height="12" rx="1.5" fill={PAL.slateDark} stroke={PAL.steelDark} strokeWidth="2.4" paintOrder="stroke" />
        <rect x="14" y="44" width="14" height="32" rx="3" fill={PAL.ink} stroke={PAL.steelDark} strokeWidth="2.4" paintOrder="stroke" />
        <rect x="17" y="48" width="8" height="6" rx="1" fill={PAL.ok} />
        <path d="M18 59H24M18 63H24" stroke={PAL.slate} strokeWidth="1.6" />
      </> }]} />
      {/* The manhole and the ladder sticking out of it */}
      <ellipse cx="88" cy="96" rx="24" ry="10" fill={PAL.steel} />
      <ellipse cx="88" cy="96" rx="18" ry="6.5" fill="#141a1f" />
      <path d="M82 98V76M94 98V76" stroke={PAL.mist} strokeWidth="3" />
      <path d="M82 82H94M82 90H94" stroke={PAL.mist} strokeWidth="2.4" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
