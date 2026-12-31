import { personeelsdeur } from '../echt/handdingen';
import type { JSX } from 'react';
import { Bust } from '../bust';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "alleen voor personeel": staff only — a closed door with a sign on it: a worker in a hard hat and
  // a hi-vis vest (no text). Next to it the card reader: a hand holds the work pass to it and the
  // light goes green. Only people who work here may go in. A memory picture ('hook').
  'w.alleenpersoneel': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {personeelsdeur()}
      {/* The sign: a white plate with a worker on it */}
      <rect x="21" y="25.6" width="40" height="35" rx="1.6" fill={PAL.navyShade} opacity=".4" />
      <rect x="20" y="24" width="40" height="35" rx="1.6" fill={PAL.white} />
      <rect x="21.6" y="25.6" width="36.8" height="31.8" rx=".8" fill="none" stroke={PAL.sky} strokeWidth="1.2" />
      <g transform="translate(0 1)"><Bust who="bram" x={40} y={56.4} scale={0.28} expr="neutral" /></g>
      {/* The pass held to the reader */}
      <Hand pose="pinch" x={103} y={84} rotate={-10} scale={0.56} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} arm={86} />
      <g transform="rotate(-8 94 58)">
        <rect x="82" y="49" width="24" height="17" rx="2.4" fill={PAL.skyShade} transform="translate(1.4 2)" />
        <rect x="82" y="49" width="24" height="17" rx="2.4" fill={PAL.sky} />
        <rect x="86" y="53" width="7" height="8" rx="1.4" fill={PAL.ice} />
        <path d="M96 55H102M96 60H101" stroke={PAL.ice} strokeWidth="2" />
      </g>
      <Hand pose="knijp" x={103} y={84} rotate={-10} scale={0.56} skin={SKIN.jada} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
