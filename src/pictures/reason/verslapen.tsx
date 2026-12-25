import type { JSX } from 'react';
import { Kop } from '../leven/kop';
import { Ground, PAL, Shine } from '../kit';
import { Clock } from '../kitMeer';

export default {
  // "zich verslapen": to oversleep — Jada still asleep in bed, her head on the pillow, the blanket
  // up, while through the window the sun already stands high in a blue sky (not the moon of
  // "slapen"). No alarm clock: that is "de wekker" of the same lesson.
  'w.verslapen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The window: frame, sill, the day sky, the sun high up */}
      <rect x="58" y="10" width="50" height="40" rx="1.6" fill={PAL.steel} />
      <rect x="61.6" y="13.6" width="42.8" height="32.8" rx="1" fill={PAL.ice} />
      <path d="M83 13.6V46.4" stroke={PAL.steel} strokeWidth="2.6" />
      <rect x="55" y="48" width="56" height="4" rx="1" fill={PAL.steelDark} />
      <circle cx="94" cy="26" r="6.6" fill={PAL.yellow} />
      <path d="M94 15.4V17.4M94 34.6V36.6M84.6 26H86.4M101.6 26H103.4M87.4 19.4L88.6 20.6M99.4 31.4L100.6 32.6M87.4 32.6L88.6 31.4M99.4 20.6L100.6 19.4" stroke={PAL.yellowShade} strokeWidth="2.2" />
      {/* The alarm clock rings, long past the time */}
      <Clock cx={29} cy={32} r={15} hour={10} minute={0} bells rim={PAL.red} rimShade={PAL.redShade} />
      <Ground cy={106} rx={52} ry={3.5} />
      {/* The bed: headboard, frame, legs */}
      <rect x="8" y="56" width="7" height="48" rx="1.4" fill={PAL.woodShade} />
      <rect x="10" y="88" width="102" height="10" rx="1.6" fill={PAL.wood} />
      <rect x="10" y="95" width="102" height="3" fill={PAL.woodShade} />
      <rect x="104" y="96" width="6" height="9" rx="1" fill={PAL.woodShade} />
      {/* The pillow */}
      <rect x="15" y="72" width="34" height="17" rx="3" fill={PAL.paperShade} />
      <rect x="15" y="70" width="34" height="16" rx="3" fill={PAL.white} />
      {/* Jada's head on it, eyes closed */}
      <g transform="translate(34 64) rotate(-76) scale(0.44) translate(-60 -62)">
        <Kop who="jada" bare emotion="rest" gaze={[0, 0]} />
      </g>
      {/* The blanket over her, up to her chin: a low hump where she lies */}
      <path d="M44 74Q46 64 56 63Q70 60 84 64Q98 66 108 68Q112 69 112 74V90H44Z" fill={PAL.blueLight} />
      <path d="M44 74Q46 64 56 63H58V90H44Z" fill={PAL.ice} />
      <path d="M94 65.4Q102 66.6 108 68Q112 69 112 74V90H94Z" fill={PAL.blue} opacity=".35" />
      <Shine d="M64 64.6Q72 62.6 80 64" width={2.4} opacity={0.7} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
