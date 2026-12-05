import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "de kantjes ervan aflopen" (literally: to walk the little edges off it): to do as little as you
  // can (round 8, 5 December 2026) — Bram leans on the handle of his push broom with both hands, his
  // weight on one leg, and looks on without a hurry; the floor at his feet is swept only a little
  // (a clean strip behind the broom), the rest is still full of crumbs and bits of paper.
  'w.kantjes': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={54} ry={4} />
      {/* The dirty floor: crumbs and paper scraps on the right, a little clean strip on the left */}
      <g fill={PAL.steel}>
        <circle cx="74" cy="102" r="2.2" />
        <circle cx="84" cy="99" r="1.8" />
        <circle cx="96" cy="103" r="2.4" />
        <circle cx="106" cy="99" r="1.8" />
        <circle cx="90" cy="105" r="1.6" />
      </g>
      <path d="M78 98l5 -3 4 2 -1 5 -6 1z" fill={PAL.cardShade} />
      <path d="M98 94q4 -4 8 -1q1 5 -4 6q-5 0 -4 -5z" fill={PAL.white} stroke={PAL.line} strokeWidth="1.4" />
      {/* The push broom standing on its head, the handle up to his hands */}
      <path d="M58 104L52 40" stroke={PAL.wood} strokeWidth="4.6" />
      <rect x="40" y="96" width="36" height="7" rx="1.6" fill={PAL.red} />
      <path d="M41 103H75L76 107H40Z" fill={PAL.slate} />
      {/* Bram leaning on it, both hands on the top of the handle */}
        <Figure who="bram" x={30} y={104} s={0.96} step={0.25} expr="neutral" gaze={[1, 0]}
          near={[[19, -58], [21, -64]]} far={[[8, -58], [19, -66]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
