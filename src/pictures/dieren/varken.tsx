import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine, limb } from '../kit';

/** Pig pink: PAL.redLight, its shade side and snout a step darker. */
const PINK = PAL.redLight;
const PINK_SHADE = '#d99a90';
const SNOUT = '#c97f74';

export default {
  // "het varken": the pig — a pink pig, side view, head to the left: a long round body on short
  // legs with dark hooves, the flat snout with its nostrils, a floppy ear over a small eye, the
  // curly tail.
  'w.varken': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={46} ry={4} />
      {/* Far legs */}
      <path d={limb([40, 78], [42, 100], 9, 7)} fill={PINK_SHADE} />
      <path d={limb([86, 76], [88, 100], 10, 7)} fill={PINK_SHADE} />
      {/* The curly tail */}
      <path d="M102 56Q110 52 108 46Q106 42 102 46Q100 50 106 50Q112 48 112 42" fill="none" stroke={PINK_SHADE} strokeWidth="2.6" />
      {/* Body and head in one */}
      <Shade color={PAL.clay} opacity={0.22} at={[78, 96, 52, 20]}>
        <path d="M30 46Q38 34 62 34H84Q104 34 104 60Q104 84 84 84H46Q30 84 24 72L16 70Q12 68 12 63V54Q12 50 16 49Z" fill={PINK} />
      </Shade>
      {/* The snout */}
      <path d="M10 50Q10 48 12 48H16Q18 48 18 50V68Q18 70 16 70H12Q10 70 10 68Z" fill={SNOUT} />
      <path d="M13.4 55V58M13.4 61V64" stroke={PAL.clayShade} strokeWidth="2.2" />
      {/* Mouth, eye, the ear folded forward over it */}
      <path d="M19 70Q24 72 28 69" fill="none" stroke={PINK_SHADE} strokeWidth="1.6" />
      <circle cx="30" cy="52" r="2.2" fill={PAL.ink} />
      <path d="M36 40Q42 34 48 38L42 54Q34 54 30 48Z" fill={PINK_SHADE} />
      <path d="M36 40Q30 44 28 50" fill="none" stroke={PAL.clayLight} strokeWidth="1.4" opacity=".6" />
      {/* Near legs and hooves */}
      <path d={limb([50, 78], [50, 100], 10, 7.4)} fill={PINK} />
      <path d={limb([94, 76], [96, 100], 11, 7.4)} fill={PINK} />
      <path d="M45.6 99H54.4L55 104H45Z M91.6 99H100.4L101 104H91Z" fill={PAL.clayShade} />
      <path d="M37.6 99H46.4L47 104H37Z M83.6 99H92.4L93 104H83Z" fill={PAL.brown} />
      <Shine d="M54 39Q64 37 74 37.6" width={3} opacity={0.7} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
