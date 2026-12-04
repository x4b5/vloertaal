import type { JSX } from 'react';
import { Hand, PAL, SKIN, limb } from '../kit';

/** The grey tabby cat of these pictures (./kat.tsx): fur, shade, light, stripes. */
const CAT = { fur: PAL.steel, shade: PAL.steelDark, light: PAL.paper, stripe: PAL.slate };

export default {
  // "krabben": to scratch — the grey tabby cat's foreleg reaches in from the top right, its paw
  // turned towards us with its pink pads and the claws out; under it a bare forearm and hand with three red scratch lines across it.
  'w.krabben': () => {
    const [skin, skinShade] = SKIN.henk;
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* The forearm, from a blue sleeve on the left; three scratches across it */}
        <path d={limb([4, 90], [86, 85], 22, 18)} fill={skin} />
        <path d="M30 98.6L84 94" stroke={skinShade} strokeWidth="3" />
        <Hand pose="open" x={84} y={85.4} rotate={86} scale={0.5} skin={SKIN.henk} />
        <path d={limb([-2, 90.4], [26, 89], 24, 23)} fill={PAL.blue} />
        <path d={limb([24, 89], [28, 88.8], 23.4, 23)} fill={PAL.blueShade} />
        <path d="M52 78L44 96M60 78L52 96M68 77L60 95" stroke={PAL.red} strokeWidth="2.6" />
        {/* The cat's foreleg from the top right, its tabby bands */}
        <path d={limb([120, 2], [82, 42], 20, 17)} fill={CAT.fur} />
        <path d="M100 12L110 22M92 21L102 31" stroke={CAT.stripe} strokeWidth="2.6" />
        {/* The paw seen from below: the pink pads, the claws out (towards the arm) */}
        <g transform="translate(76 50) rotate(-142)">
          <path d="M-10 -10Q-13 -16 -12 -21M-3.4 -13Q-4.6 -19 -3.6 -24M3.4 -13Q4.6 -19 3.6 -24M10 -10Q13 -16 12 -21" fill="none" stroke={PAL.line} strokeWidth="4.4" />
          <path d="M-10 -10Q-13 -16 -12 -21M-3.4 -13Q-4.6 -19 -3.6 -24M3.4 -13Q4.6 -19 3.6 -24M10 -10Q13 -16 12 -21" fill="none" stroke={PAL.paper} strokeWidth="2.4" />
          <path d="M-15 3Q-16 -12 0 -14Q16 -12 15 3Q13 15 0 15Q-13 15 -15 3Z" fill={CAT.fur} />
          <path d="M4 -13.4Q16 -11 15 3Q13 15 0 15Q10 10 10 0Q10 -8 4 -13.4Z" fill={CAT.shade} opacity=".45" />
          <ellipse cx="-9.6" cy="-5.6" rx="3" ry="3.6" fill={PAL.redLight} transform="rotate(-20 -9.6 -5.6)" />
          <ellipse cx="-3.4" cy="-8.6" rx="3" ry="3.8" fill={PAL.redLight} />
          <ellipse cx="3.4" cy="-8.6" rx="3" ry="3.8" fill={PAL.redLight} />
          <ellipse cx="9.6" cy="-5.6" rx="3" ry="3.6" fill={PAL.redLight} transform="rotate(20 9.6 -5.6)" />
          <path d="M-7.6 8Q-8.6 0 0 -1.4Q8.6 0 7.6 8Q4 11 0 9Q-4 11 -7.6 8Z" fill={PAL.redLight} />
        </g>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
