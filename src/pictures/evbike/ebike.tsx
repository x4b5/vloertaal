import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';
import { BikeWheel, Bolt } from './parts';

export default {
  // "de e-bike": the e-bike — the bike of "de fiets" in green, with what makes it electric: a big dark
  // battery along the down tube with a yellow lightning bolt on it, and the grey motor round the pedals.
  'w.ebike': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={50} ry={4} />
      <BikeWheel cx={29} cy={80} r={21} />
      <BikeWheel cx={91} cy={80} r={21} />
      {/* Mudguards */}
      <path d="M8 76A21 21 0 0 1 44 64M76 64A21 21 0 0 1 112 76" fill="none" stroke={PAL.greenShade} strokeWidth="3.4" />
      {/* Rack */}
      <path d="M14 54H48M18 54L29 80" stroke={PAL.slate} strokeWidth="3.4" />
      {/* Frame: chain stay, seat stay, seat tube, the down tube, fork */}
      <path d="M29 80L58 82L50 46M29 80L49 52" fill="none" stroke={PAL.green} strokeWidth="5" />
      <path d="M58 82Q66 60 84 50" fill="none" stroke={PAL.green} strokeWidth="6" />
      <path d="M83 44L91 80" stroke={PAL.greenShade} strokeWidth="5" />
      {/* The battery along the down tube */}
      <g transform="rotate(-37 71 62)">
        <rect x="56" y="52" width="32" height="14" rx="3" fill={PAL.slateDark} stroke={PAL.steel} strokeWidth="2" />
        <rect x="56" y="52" width="32" height="5" rx="2" fill={PAL.slate} />
      </g>
      <Bolt x={71} y={61} s={13} />
      {/* The motor round the pedals, and the crank */}
      <circle cx="58" cy="82" r="9" fill={PAL.steelDark} />
      <circle cx="58" cy="82" r="6" fill={PAL.steel} />
      <path d="M58 82L64 93" stroke={PAL.slate} strokeWidth="3" />
      <rect x="60" y="92" width="9" height="3.4" rx="1" fill={PAL.slateDark} />
      {/* Stem, handlebar and grip */}
      <path d="M83 46L80 32Q74 28 66 32" fill="none" stroke={PAL.steel} strokeWidth="4" />
      <path d="M68 31L60 34" stroke={PAL.ink} strokeWidth="6" />
      {/* Saddle and post */}
      <path d="M50 46L49 40" stroke={PAL.steel} strokeWidth="3.4" />
      <path d="M38 38Q46 34 56 37Q56 41 49 41Q42 42 38 38Z" fill={PAL.brown} />
      {/* Front lamp */}
      <rect x="86" y="46" width="9" height="7" rx="2.4" fill={PAL.slate} />
      <circle cx="95" cy="49.5" r="2.6" fill={PAL.yellow} />
      <Shine d="M34 74L46 58" width={2} opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
