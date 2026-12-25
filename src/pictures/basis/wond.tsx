import type { JSX } from 'react';
import { Motion, PAL, SKIN } from '../kit';
import { Mouw, Onderarm } from '../onderarm';

const SK = SKIN.henk;

export default {
  // "de wond": the wound — a bare forearm lying across the card (blue sleeve on the left, the hand on the
  // right), with one red, sore patch in a pink rim on it and short red pain lines above; no blood.
  'w.wond': () => (
    <g>
      {/* The bare forearm out of its sleeve, the wound on it */}
      <Onderarm from={[14, 66]} to={[78, 70]} scale={1.05} skin={SK}>
        <ellipse cx="50" cy="66.5" rx="15.5" ry="8.6" fill="#e98a78" opacity=".75" />
        <path d="M38 66Q40 60 48 61.5Q55 58.6 61 62.6Q65 66 60 70Q53 74 45 71.6Q38 71 38 66Z" fill="#b5231c" />
        <path d="M43 66.5Q47 63.6 53 64.6Q58 64.4 57 67.6Q52 70.4 47 69Q43 69 43 66.5Z" fill="#7a120e" />
        <path d="M44 63.6Q49 62.4 53 63" fill="none" stroke="#f0a093" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M54 72Q55.6 78 54.6 81.6" fill="none" stroke="#b5231c" strokeWidth="2.2" strokeLinecap="round" />
      </Onderarm>
      <Mouw from={[-4, 65]} to={[25, 66.5]} w={31} cloth={[PAL.blue, PAL.blueShade]} />
      {/* It hurts */}
      <Motion x={50} y={44} dir={-90} spread={70} n={3} len={8} gap={8} color={PAL.red} width={3.4} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
