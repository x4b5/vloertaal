import { Munt, MuntStapel } from '../echt/vast';
import type { JSX } from 'react';
import { Ground, PAL } from '../kit';

export default {
  // "de prijs": the price — a white paper price tag on its string, with a big coin on it; a short
  // stack of coins below (not "het prijskaartje", the yellow tag on its own).
  'w.prijs': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={86} cy={104} rx={22} ry={3.4} />
      {/* The string, from the tag's hole up and away */}
      <path d="M33 33Q22 18 12 14" fill="none" stroke={PAL.steelDark} strokeWidth="2.4" />
      {/* The tag: a depth edge, the paper, the hole with its ring */}
      <g transform="rotate(24 60 50)">
        <path d="M26 41L40 27H96Q99 27 99 30V76Q99 79 96 79H40L26 65Z" fill={PAL.paperShade} transform="translate(0 4)" />
        <path d="M26 41L40 27H96Q99 27 99 30V76Q99 79 96 79H40L26 65Z" fill={PAL.white} />
        <circle cx="36" cy="53" r="5" fill={PAL.mist} />
        <circle cx="36" cy="53" r="2.8" fill={PAL.white} stroke={PAL.line} strokeWidth="1.4" />
        <Munt cx={70} cy={53} r={17} />
      </g>
      {/* A short stack of coins on the ground */}
      <MuntStapel cx={88} base={107} n={4} rx={13} step={6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
