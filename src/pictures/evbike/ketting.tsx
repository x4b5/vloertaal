import type { JSX } from 'react';
import { PAL, r1 } from '../kit';

/** A sprocket at (cx, cy): `n` teeth round a disc of radius r. */
const sprocket = (cx: number, cy: number, r: number, n: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i * 2 * Math.PI) / n;
    const [x, y] = [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
    return `M${r1(cx + Math.cos(a) * (r - 4))} ${r1(cy + Math.sin(a) * (r - 4))}L${r1(x)} ${r1(y)}`;
  }).join('');

/** The chain's path round the big ring (left) and the small sprocket (right). */
const CHAIN = 'M38 31.5L92 49.5A12.5 12.5 0 0 1 92 74.5L38 92.5A30.5 30.5 0 0 1 38 31.5Z';

export default {
  // "de ketting": the chain — close up on a bike's drive: the big chainring at the pedals and the small
  // rear sprocket, the dark chain with its links running round both, and a drop of oil falling on it.
  'w.ketting': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The chainring with its spokes and the crank */}
      <circle cx="38" cy="62" r="28" fill={PAL.mist} />
      <path d={sprocket(38, 62, 31, 22)} stroke={PAL.mist} strokeWidth="4" />
      <circle cx="38" cy="62" r="20" fill={PAL.paperShade} />
      <path d="M38 62L38 42M38 62L57 68M38 62L26 78M38 62L19 56M38 62L50 46" stroke={PAL.mist} strokeWidth="6" />
      <circle cx="38" cy="62" r="7" fill={PAL.steel} />
      <path d="M38 62L22 98" stroke={PAL.slate} strokeWidth="7" />
      {/* The rear sprocket */}
      <circle cx="92" cy="62" r="10" fill={PAL.mist} />
      <path d={sprocket(92, 62, 13, 11)} stroke={PAL.mist} strokeWidth="3.4" />
      <circle cx="92" cy="62" r="4" fill={PAL.steel} />
      {/* The chain: dark, with its links */}
      <path d={CHAIN} fill="none" stroke={PAL.steel} strokeWidth="8" />
      <path d={CHAIN} fill="none" stroke={PAL.steelDark} strokeWidth="5.6" />
      <path d={CHAIN} fill="none" stroke={PAL.mist} strokeWidth="2.2" strokeDasharray="3 3.4" strokeLinecap="butt" />
      {/* The drop of oil */}
      <path d="M66 12Q73 22 73 26A7 7 0 0 1 59 26Q59 22 66 12Z" fill={PAL.yellowShade} />
      <path d="M62.6 26Q62.6 23 64.4 20.6" fill="none" stroke={PAL.yellowShine} strokeWidth="2" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
