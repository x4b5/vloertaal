import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';

export default {
  // "de muts": the hat (a warm hat) — a thick knitted beanie for the freezer: navy with ribs of knitting
  // up its crown, a wide turned-up cuff, and a silver reflective band round the cuff; its navy edge has
  // the lighter rim so it reads on the dark card.
  'w.muts': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The crown */}
      <Shade color={PAL.navyShade} opacity={1} at={[106, 60, 18, 50]}>
        <path d="M16 78Q14 22 60 18Q106 22 104 78Z" fill={PAL.navy} stroke={PAL.navyRim} strokeWidth="2.6" paintOrder="stroke" />
      </Shade>
      <path d="M32 76Q30 42 46 26M46 77Q46 40 54 20M60 77V19M74 77Q74 40 66 20M88 76Q90 42 74 26" fill="none" stroke={PAL.navyLight} strokeWidth="2" />
      <Shine d="M26 54Q28 38 40 30" width={3.4} opacity={0.35} />
      {/* The cuff with the reflective band */}
      <rect x="10" y="72" width="100" height="30" rx="3" fill={PAL.navyLight} stroke={PAL.navyRim} strokeWidth="2.6" paintOrder="stroke" />
      <path d="M18 74V100M26 74V100M34 74V100M86 74V100M94 74V100M102 74V100" stroke={PAL.navy} strokeWidth="2" />
      <rect x="10" y="81" width="100" height="10" fill={PAL.silver} />
      <rect x="10" y="88" width="100" height="3" fill={PAL.silverShade} />
      <rect x="96" y="72" width="14" height="30" rx="3" fill={PAL.navy} opacity=".5" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
