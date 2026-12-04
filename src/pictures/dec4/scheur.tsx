import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

/** The crack: a jagged line from the top left to the bottom right, wide in the middle. */
const CRACK = 'M24 16L34 30L30 38L44 50L41 58L56 66L54 74L70 84L68 90L84 104L72 88L74 82L58 72L60 64L45 56L48 48L34 36L38 29Z';
/** A smaller crack branching off it. */
const BRANCH = 'M56 66L66 62L74 54L80 52';

export default {
  // "de scheur": the crack — a wall of four large grey tiles with a jagged crack running across
  // them, from the top left down to the bottom right, a branch off it and a chipped bit.
  'w.scheur': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The tiles: a depth edge, then the four tiles with the grout between them */}
      <rect x="12" y="14" width="96" height="92" rx="1.6" fill={PAL.steel} transform="translate(0 3.5)" />
      <rect x="12" y="14" width="96" height="92" rx="1.6" fill={PAL.steel} />
      {[[13.4, 15.4], [61, 15.4], [13.4, 61], [61, 61]].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="45.6" height="43.6" rx="1.2" fill={PAL.mist} />
      ))}
      <path d="M86 15.4H106.6V104.6H86Z" fill={PAL.paperShade} opacity=".0" />
      <Shine d="M18 24V48" width={2.4} opacity={0.7} />
      <Shine d="M66 24V48" width={2.4} opacity={0.7} />
      {/* The crack, its light lower edge, the branch and a chip */}
      <path d={CRACK} fill={PAL.slate} />
      <path d="M34 36L48 48L45 56L60 64L58 72L74 82L72 88" fill="none" stroke={PAL.white} strokeWidth="1.4" opacity=".7" transform="translate(1.6 1.4)" />
      <path d={BRANCH} fill="none" stroke={PAL.slate} strokeWidth="2.6" />
      <path d="M86 52L92 50L90 56Z" fill={PAL.slate} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
