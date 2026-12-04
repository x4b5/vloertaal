import type { JSX } from 'react';
import { Ground, PAL } from '../kit';

/** Hay: green-yellow (a step between PAL.lime and PAL.yellowLight), its shade a step darker. */
const HAY = '#d8d77a';
const HAY_SHADE = '#b3b257';

export default {
  // "het hooi": the hay — a loose heap of green-yellow dried grass with stalks sticking out of it,
  // and a pitchfork leaning against it with its three tines up.
  'w.hooi': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={58} cy={104} rx={50} ry={4} />
      {/* The heap */}
      <path d="M10 102Q12 82 26 72Q34 56 50 52Q62 44 74 52Q90 58 96 74Q104 86 104 102Z" fill={HAY} />
      <path d="M78 54Q90 60 96 74Q104 86 104 102H80Q90 80 78 54Z" fill={HAY_SHADE} />
      {/* Stalks: in the heap and sticking out of its edge */}
      <path d="M22 86Q32 76 44 74M34 94Q44 84 58 84M50 66Q60 60 70 64M60 76Q70 70 80 76M20 98Q28 92 36 92M66 92Q74 86 86 90" fill="none" stroke={PAL.leafShade} strokeWidth="1.6" opacity=".75" />
      <path d="M28 80Q36 70 48 68M44 88Q54 80 66 80M40 60Q50 56 58 58" fill="none" stroke={PAL.yellowShine} strokeWidth="1.6" opacity=".9" />
      <path d="M48 53Q44 46 38 44M56 50Q58 42 54 36M66 49Q70 42 76 40M26 72Q18 68 14 70M92 66Q98 60 104 62M14 88Q8 86 6 88" fill="none" stroke={HAY_SHADE} strokeWidth="1.8" />
      {/* The pitchfork: a wooden handle, a steel head with three long tines, hay on them */}
      <path d="M102 103L84 46" stroke={PAL.wood} strokeWidth="5" />
      <path d="M103 103L86 49" stroke={PAL.woodShade} strokeWidth="1.6" />
      <path d="M84 46L82 40" stroke={PAL.steelDark} strokeWidth="5" />
      <path d="M71 40Q81 34 92 36" fill="none" stroke={PAL.steelDark} strokeWidth="3.4" />
      <path d="M71 40L64 14M81.6 37.4L76 12M92 36L88 10" fill="none" stroke={PAL.steel} strokeWidth="3" />
      <path d="M66 26Q76 20 88 22" fill="none" stroke={HAY} strokeWidth="4" />
      <path d="M68 24Q72 18 80 18M78 24Q86 20 92 26" fill="none" stroke={HAY_SHADE} strokeWidth="1.6" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
