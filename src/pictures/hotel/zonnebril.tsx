import type { JSX } from 'react';
import { PAL } from '../kit';

/** One dark lens of the sunglasses, its outer corner at x0 (mirror with k = -1). */
const lens = (cx: number, k: number) =>
  `M${cx - 22 * k} 46H${cx + 20 * k}Q${cx + 22 * k} 46 ${cx + 21 * k} 50L${cx + 18 * k} 70Q${cx + 16 * k} 80 ${cx + 6 * k} 80H${cx - 10 * k}Q${cx - 20 * k} 80 ${cx - 22 * k} 70L${cx - 24 * k} 50Q${cx - 24 * k} 46 ${cx - 22 * k} 46Z`;

export default {
  // "de zonnebril": the sunglasses — front view: two big dark lenses in a black frame with a straight
  // brow line, a bridge, the temples going back at both sides; the sky reflected low in the lenses and a glare.
  // The frame has a light grey rim, so the dark glasses stand out on a dark card too (5 December 2026).
  // Not "de (veiligheids)bril": clear lenses under a yellow brow bar.
  'w.zonnebril': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The temples, going back */}
      <path d="M12 50L18 34M108 50L102 34" stroke={PAL.slate} strokeWidth="5" />
      <path d="M12 50L18 34M108 50L102 34" stroke={PAL.steelDark} strokeWidth="1.6" opacity=".9" />
      {/* The frame: both rims and the bridge, with a lighter rim for the dark card */}
      <g fill={PAL.ink} stroke={PAL.steel} strokeWidth="3.4" paintOrder="stroke">
        <path d={lens(36, 1)} transform="translate(0 0) scale(1.12 1.12) translate(-3.9 -5.6)" />
        <path d={lens(84, -1)} transform="scale(1.12 1.12) translate(-9 -5.6)" />
        <path d="M52 50Q60 44 68 50V55Q60 50 52 55Z" />
      </g>
      {/* The lenses: dark, the sky reflected low in them, and a glare */}
      <path d={lens(36, 1)} fill={PAL.slateDark} />
      <path d={lens(84, -1)} fill={PAL.slateDark} />
      <path d="M16 66Q36 60 56 66L54 72Q52 80 42 80H26Q18 80 16 72Z" fill={PAL.skyShade} opacity=".45" />
      <path d="M64 66Q84 60 104 66L102 72Q100 80 92 80H76Q66 80 64 72Z" fill={PAL.skyShade} opacity=".45" />
      <path d="M22 70L32 52M28 72L35 60M70 70L80 52M76 72L83 60" stroke={PAL.white} strokeWidth="2.6" opacity=".55" />
      {/* The straight brow line, with the same lighter rim */}
      <path d="M12 46H108" stroke={PAL.steel} strokeWidth="8" />
      <path d="M12 46H108" stroke={PAL.ink} strokeWidth="5" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
