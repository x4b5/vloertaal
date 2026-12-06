import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "de tilband": the sling — round 8, 5 December 2026: Henk, the client, sits in the purple padded
  // sling, which hangs by its coloured loops on the hooks of the hoist's spreader bar; the hoist's boom
  // comes over from its mast on the right. Before, the sling laid out flat: unreadable without a client
  // and a hoist.
  'w.tilband': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={70} cy={106} rx={46} ry={4} />
      {/* The hoist: base, mast, boom, the strap down to the spreader bar */}
      <path d="M70 104H118" stroke={PAL.steel} strokeWidth="6" />
      <path d="M110 104V12H56" fill="none" stroke={PAL.sky} strokeWidth="8" />
      <path d="M58 12V22" stroke={PAL.slate} strokeWidth="3" />
      <rect x="32" y="22" width="52" height="6" rx="1.6" fill={PAL.steelDark} />
      <path d="M34 28V33M82 28V33" stroke={PAL.steelDark} strokeWidth="3" />
      {/* The loops from the sling up to the hooks */}
      <path d="M36 74L34 34M80 74L82 34" stroke={PAL.orange} strokeWidth="4" />
      {/* Henk sitting in the sling */}
      <Bust who="henk" x={58} y={108} scale={0.5} expr="pleased" />
      <path d="M30 70Q28 110 58 112Q88 110 86 70L80 72Q80 104 58 104Q36 104 36 72Z" fill={PAL.purple} stroke={PAL.purpleShade} strokeWidth="2" paintOrder="stroke" />
      <path d="M36 88Q58 96 80 88" fill="none" stroke={PAL.purpleLight} strokeWidth="2" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
