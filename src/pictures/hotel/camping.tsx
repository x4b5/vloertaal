import type { JSX } from 'react';
import { PAL } from '../kit';
import { caravan3d } from '../echt/elfde';
import { Kruin } from '../echt/groen';

/*
 * The tent of "de tent" (./tent.tsx) and the caravan of "de caravan" (../echt/elfde.tsx), here
 * small, so the campsite reads as the place of those two words.
 */

/** The ridge tent of "de tent", front view, in its own 120 box (the ground at y 100); `color` = [lit, shade, light]. */
function Tent({ color }: { color: [string, string, string] }) {
  const [lit, shade, light] = color;
  return (
    <g>
      <path d="M40 60L12 98M80 60L108 98" fill="none" stroke={PAL.line} strokeWidth="2.4" />
      <path d="M60 24Q44 58 16 100H104Q76 58 60 24Z" fill={lit} />
      <path d="M60 24Q76 58 104 100H60Z" fill={shade} />
      <path d="M60 46Q54 72 42 100H78Q66 72 60 46Z" fill={PAL.slate} />
      <path d="M60 46Q54 72 42 100H48Q56 74 60 46Z" fill={light} />
      <path d="M60 46Q66 72 78 100H72Q64 74 60 46Z" fill={lit} />
      <rect x="57" y="17" width="6" height="9" rx="1" fill={PAL.steelDark} />
    </g>
  );
}

export default {
  // "de camping": the campsite — a grassy field with an orange and a blue tent (the tent of "de
  // tent") on the left and the white caravan of "de caravan" under a tree on the right.
  'w.camping': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The field */}
      <path d="M6 84Q60 76 114 84V104Q114 108 110 108H10Q6 108 6 104Z" fill={PAL.leaf} />
      <path d="M6 96Q60 90 114 96V104Q114 108 110 108H10Q6 108 6 104Z" fill={PAL.leafShade} opacity=".45" />
      {/* The tree at the back, behind the caravan */}
      <path d="M92 78V48" stroke={PAL.woodShade} strokeWidth="5" />
      <Kruin bollen={[[83, 34, 12], [101, 34, 12], [92, 23, 12], [82, 45, 9], [92, 40, 11], [102, 46, 9]]} />
      {/* The blue tent at the back, the caravan, the orange tent in front */}
      <ellipse cx="46" cy="84" rx="15" ry="2" fill="#000" opacity=".14" />
      <g transform="translate(46 84) scale(0.32) translate(-60 -100)">
        <Tent color={[PAL.sky, PAL.skyShade, PAL.ice]} />
      </g>
      {/* The caravan */}
      <g transform="translate(83 99) scale(0.52) translate(-60 -104)">{caravan3d()}</g>
      <ellipse cx="32" cy="102" rx="22" ry="2.6" fill="#000" opacity=".16" />
      <g transform="translate(32 102) scale(0.46) translate(-60 -100)">
        <Tent color={[PAL.orange, PAL.orangeShade, PAL.orangeLight]} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
