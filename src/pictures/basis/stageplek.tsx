import { fabriek } from '../echt/plekken';
import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

export default {
  // "de stageplek": the placement (the company where you do your placement) — a company building
  // (a workshop with a sawtooth roof and a big door) with a large purple map pin over it: this is
  // the place. Purple, as the backpack of "de stage".
  'w.stageplek': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={50} ry={4} />
      <g transform="translate(0 0)">{fabriek()}</g>
      {/* The map pin over the building */}
      <Shade color={PAL.purpleShade} opacity={1} at={[84, 24, 10, 26]}>
        <path d="M70 52Q54 34 54 22A16 16 0 0 1 86 22Q86 34 70 52Z" fill={PAL.purple} />
      </Shade>
      <circle cx="70" cy="22" r="6.4" fill={PAL.white} />
      <Shine d="M59 18Q61 11 67 9" width={2.6} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
