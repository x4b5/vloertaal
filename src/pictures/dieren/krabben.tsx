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
        {/* The forearm, from a blue sleeve on the left, tapering to the wrist, and the flat hand seen
            from the side (5 December 2026: a hand in proportion to the arm); three scratches across it */}
        <path d={limb([6, 88.6], [70, 87], 19, 11.4)} fill={skin} />
        <path d="M28 96.4L68 92" stroke={skinShade} strokeWidth="2.6" />
        <Hand pose="side" x={69} y={87} rotate={88} scale={0.74} skin={SKIN.henk} />
        <path d={limb([-2, 89], [24, 88.6], 23, 22)} fill={PAL.blue} />
        <path d={limb([20, 88.6], [26, 88.5], 22.4, 22)} fill={PAL.blueShade} />
        <path d="M46 78.6L39 96M54 78.2L47 95.4M62 78.4L55 94.6" stroke={PAL.red} strokeWidth="2.6" />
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
