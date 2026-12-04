import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';

/*
 * The tent of "de tent" (./tent.tsx) and the caravan of "de caravan" (./caravan.tsx), copied here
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

/** The caravan of "de caravan", side view, towing end on the left, in its own 120 box (the ground at y 104). */
function Caravan() {
  return (
    <g>
      <path d="M30 86L13 92" stroke={PAL.steelDark} strokeWidth="4" />
      <rect x="8" y="88.6" width="9" height="6" rx="1.6" fill={PAL.slate} />
      <path d="M19 90V100" stroke={PAL.steel} strokeWidth="3" />
      <path d="M102 90L104 104" stroke={PAL.steelDark} strokeWidth="3" />
      <Shade color={PAL.paperShade} opacity={1} at={[118, 64, 12, 40]}>
        <path d="M24 60Q26 40 40 38H102Q108 38 108 44V88Q108 92 104 92H28Q24 92 24 88Z" fill={PAL.paper} />
      </Shade>
      <path d="M24 78H108V88Q108 92 104 92H28Q24 92 24 88Z" fill={PAL.mist} />
      <path d="M38 38.6H102Q106.6 38.6 107.4 43" fill="none" stroke={PAL.steel} strokeWidth="3" />
      <path d="M24.6 70H108V76H24.4Z" fill={PAL.sky} />
      <path d="M28 60Q29.6 48 38 47H50V62H28Z" fill={PAL.slate} />
      <rect x="84" y="48" width="17" height="14" rx="1.6" fill={PAL.slate} />
      <rect x="58" y="46" width="18" height="44" rx="1.6" fill={PAL.paperShade} />
      <path d="M58 70H76V76H58Z" fill={PAL.skyShade} />
      <rect x="62" y="50" width="10" height="10" rx="1.4" fill={PAL.slate} />
      <path d="M36 92A13 13 0 0 1 62 92Z" fill={PAL.slate} />
      <circle cx="49" cy="95" r="9" fill={PAL.tyre} />
      <circle cx="49" cy="95" r="4" fill={PAL.steel} />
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
      <g fill={PAL.greenShade}>
        <circle cx="84" cy="34" r="12" />
        <circle cx="100" cy="34" r="12" />
        <circle cx="92" cy="24" r="12" />
      </g>
      <Shade color={PAL.greenShade} opacity={1} at={[108, 46, 10, 20]}>
        <g fill={PAL.green}>
          <circle cx="82" cy="44" r="9" />
          <circle cx="92" cy="38" r="11" />
          <circle cx="102" cy="45" r="8" />
        </g>
      </Shade>
      <Shine d="M83 31Q86 23 92 21" color={PAL.lime} width={2.6} opacity={0.7} />
      {/* The caravan */}
      <ellipse cx="84" cy="96" rx="24" ry="2.4" fill="#000" opacity=".16" />
      <g transform="translate(82 96) scale(0.46) translate(-60 -104)">
        <Caravan />
      </g>
      {/* The blue tent at the back, the orange tent in front */}
      <ellipse cx="46" cy="84" rx="15" ry="2" fill="#000" opacity=".14" />
      <g transform="translate(46 84) scale(0.32) translate(-60 -100)">
        <Tent color={[PAL.sky, PAL.skyShade, PAL.ice]} />
      </g>
      <ellipse cx="32" cy="102" rx="22" ry="2.6" fill="#000" opacity=".16" />
      <g transform="translate(32 102) scale(0.46) translate(-60 -100)">
        <Tent color={[PAL.orange, PAL.orangeShade, PAL.orangeLight]} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
