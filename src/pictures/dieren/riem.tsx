import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

/** A piece of the strap: its darker underside a little lower, the strap itself on top. */
const strap = (d: string, key: string) => (
  <g key={key} fill="none">
    <path d={d} stroke={PAL.redShade} strokeWidth="6.4" transform="translate(0 1.6)" />
    <path d={d} stroke={PAL.red} strokeWidth="5.6" />
  </g>
);

export default {
  // "de riem": the lead — a red dog lead lying in loose loops: the hand loop at the top left, the
  // strap coiled round twice, and at the other end the metal snap hook that clips onto the collar.
  'w.riem': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The coil: the back halves of the loops first, then the front halves over them */}
      {strap('M30 60Q30 38 58 38Q88 38 90 58', 'b1')}
      {strap('M36 66Q34 48 60 46Q84 46 86 64', 'b2')}
      {strap('M90 58Q90 84 60 86Q30 86 30 60', 'f1')}
      {strap('M86 64Q86 80 62 80Q36 80 36 66', 'f2')}
      {/* The hand loop: the strap folded back and stitched */}
      {strap('M34 46Q20 36 16 24Q12 12 24 14Q34 16 34 30Q34 40 30 50', 'loop')}
      <rect x="27" y="40" width="10" height="7" rx="1.2" fill={PAL.redShade} transform="rotate(20 32 44)" />
      {/* The free end from the coil to the snap hook */}
      {strap('M78 80Q82 88 87 88.6', 'end')}
      {/* The snap hook: the swivel eye, the shank, the hook and its spring gate */}
      <circle cx="91.6" cy="88.6" r="4.4" fill="none" stroke={PAL.steelDark} strokeWidth="2.8" />
      <rect x="89.6" y="92.6" width="4.4" height="6" rx="1" fill={PAL.steelDark} />
      <path d="M91.8 98.6V106.6Q91.8 111.8 97.4 111.8Q103 111.8 103 106.6V101" fill="none" stroke={PAL.steel} strokeWidth="4" />
      <path d="M103 101L93.6 99.4" stroke={PAL.steelDark} strokeWidth="2.2" />
      <Shine d="M24 18Q19 19 20 25" width={2} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
