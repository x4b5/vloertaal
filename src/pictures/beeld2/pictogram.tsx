import type { JSX } from 'react';
import { Hand, PAL, SKIN, Shine } from '../kit';

export default {
  // "het pictogram": the pictogram — a plain square plate, white with a dark rim, with only a simple
  // stick figure on it, and a hand pointing at it: a simple picture that says something without
  // words. On purpose none of the colours and shapes of the lesson's signs (the red ring of
  // "verboden toegang", the blue disc, the yellow triangle, the green exit sign). A memory picture ('hook').
  'w.pictogram': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The plate */}
      <rect x="16" y="13" width="66" height="66" rx="4" fill={PAL.steelDark} />
      <rect x="13" y="10" width="66" height="66" rx="4" fill={PAL.slate} />
      <rect x="18" y="15" width="56" height="56" rx="2.4" fill={PAL.white} />
      {/* The stick figure */}
      <circle cx="46" cy="27" r="6" fill={PAL.slate} />
      <path d="M46 36V52M46 39L35 47M46 39L57 47M46 52L39 65M46 52L53 65" fill="none" stroke={PAL.slate} strokeWidth="5" />
      <Shine d="M17 22V40" color={PAL.steel} width={2.4} opacity={0.6} />
      {/* The hand points at it */}
      <Hand pose="point" x={92} y={118} rotate={-28} scale={1.05} skin={SKIN.henk} sleeve={[PAL.green, PAL.greenShade]} arm={20} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
