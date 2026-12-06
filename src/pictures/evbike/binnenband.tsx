import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

/** The loop of inner tube pulled out of the tyre, out to the right. */
const LOOP = 'M66 46Q92 30 106 52Q116 74 98 94Q86 104 68 96';

export default {
  // "de binnenband": the inner tube — a bike wheel (dark tyre, silver rim) standing up, and its red rubber
  // inner tube half pulled out of it: a big loop of the tube hangs out of the tyre on the right, with its
  // valve; the rest still shows red between the tyre and the rim.
  'w.binnenband': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={46} ry={4} />
      {/* The wheel: spokes, the rim, the tube still inside it on the left, the tyre */}
      <path d="M46 72L46 46M46 72L68 85M46 72L24 85M46 72L68 59M46 72L24 59M46 72V98" stroke={PAL.mist} strokeWidth="1.4" />
      <circle cx="46" cy="72" r="26" fill="none" stroke={PAL.steel} strokeWidth="3" />
      <circle cx="46" cy="72" r="4" fill={PAL.steel} />
      <path d="M62 49A28.6 28.6 0 1 0 64 94" fill="none" stroke={PAL.red} strokeWidth="3" />
      <circle cx="46" cy="72" r="32" fill="none" stroke={PAL.slate} strokeWidth="7" />
      {/* The loop of tube out of the tyre */}
      <path d={LOOP} fill="none" stroke={PAL.redShade} strokeWidth="10" />
      <path d={LOOP} fill="none" stroke={PAL.red} strokeWidth="7" transform="translate(-0.6 -0.8)" />
      {/* The valve on the loop, pointing out */}
      <rect x="111" y="58" width="5" height="12" rx="1" fill={PAL.steel} transform="rotate(-80 112 64)" />
      <rect x="113" y="53" width="6" height="7" rx="1.4" fill={PAL.slateDark} transform="rotate(-80 112 64)" />
      <Shine d="M80 40Q96 38 104 50" width={2.4} opacity={0.7} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
