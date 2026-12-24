import type { JSX } from 'react';
import { PAL, Shine } from '../kit';
import { Kruin } from '../echt/groen';

/** The ridge tent of "de tent" (./tent.tsx), front view, in its own 120 box (the ground at y 100). */
function Tent() {
  return (
    <g>
      <path d="M40 60L12 98M80 60L108 98" fill="none" stroke={PAL.line} strokeWidth="2.6" />
      <path d="M60 24Q44 58 16 100H104Q76 58 60 24Z" fill={PAL.orange} />
      <path d="M60 24Q76 58 104 100H60Z" fill={PAL.orangeShade} />
      <path d="M60 46Q54 72 42 100H78Q66 72 60 46Z" fill={PAL.slate} />
      <path d="M60 46Q54 72 42 100H48Q56 74 60 46Z" fill={PAL.orangeLight} />
      <path d="M60 46Q66 72 78 100H72Q64 74 60 46Z" fill={PAL.orange} />
      <rect x="57" y="17" width="6" height="9" rx="1" fill={PAL.steelDark} />
    </g>
  );
}

export default {
  // "de standplaats": the pitch, the spot on a campsite — a square of grass seen from above at an
  // angle, a low hedge round its back and sides, the orange tent on it, and at the front corner the
  // pitch post with a blank plate (no number).
  'w.standplaats': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The pitch: mown grass with a lighter stripe */}
      <path d="M30 50H90L108 100H12Z" fill={PAL.leaf} />
      <path d="M50 50H70L74 100H46Z" fill={PAL.lime} opacity=".45" />
      {/* The hedge round the back and the sides: a row of clipped bushes */}
      <Kruin bollen={[30, 40, 50, 60, 70, 80, 90].map((x): readonly [number, number, number] => [x, 47, 6.4]).concat([26, 23, 20, 17, 14].flatMap((x, i) => [[x, 52 + i * 8.6, 5.4 + i * 0.4] as const, [120 - x, 52 + i * 8.6, 5.4 + i * 0.4] as const]))} />
      {/* The tent on the pitch */}
      <ellipse cx="60" cy="86" rx="28" ry="3" fill="#000" opacity=".16" />
      <g transform="translate(60 86) scale(0.52) translate(-60 -100)">
        <Tent />
      </g>
      {/* The pitch post with its blank plate */}
      <ellipse cx="90" cy="104" rx="8" ry="2.4" fill="#000" opacity=".16" />
      <rect x="87" y="76" width="6" height="28" rx="1" fill={PAL.wood} />
      <rect x="90.6" y="76" width="2.4" height="28" fill={PAL.woodShade} />
      <rect x="80" y="66" width="20" height="14" rx="1.6" fill={PAL.paperShade} transform="translate(0 2.4)" />
      <rect x="80" y="66" width="20" height="14" rx="1.6" fill={PAL.white} />
      <Shine d="M30 46Q36 43.6 44 43.6" color={PAL.lime} width={2.4} opacity={0.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
