import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

/** P004, no thoroughfare for people: a walking man behind the red bar. In the 120 box. */
export const verbodenBord = () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The depth edge and the red ring */}
      <circle cx="60" cy="63" r="48" fill={PAL.redShade} />
      <circle cx="60" cy="59" r="48" fill={PAL.red} />
      {/* The white field, a light shade on its right */}
      <circle cx="60" cy="59" r="36" fill={PAL.white} />
      {/* The walking figure, going right */}
      <circle cx="60.5" cy="32" r="5.6" fill={PAL.ink} />
      <path d="M55 41Q61 38 66 42L70 50L78 58" fill="none" stroke={PAL.ink} strokeWidth="4.6" />
      <path d="M54 40H66L67 64L56 65Z" fill={PAL.ink} stroke={PAL.ink} strokeWidth="3" />
      <path d="M55 42L45 48L41 58M58 64L53 76L44 87M64 63L70 74L74 86" fill="none" stroke={PAL.ink} strokeWidth="5.4" />
      {/* The red bar, top left to bottom right */}
      <path d="M35 34L85 84" stroke={PAL.red} strokeWidth="10" strokeLinecap="butt" />
      <Shine d="M22 44Q30 22 52 14" width={4} opacity={0.55} />
    </g>
);

export default {
  // "verboden toegang": no entry — a round sign as in ISO 7010 (P004, no thoroughfare): a thick red
  // ring, white inside, a black walking figure, and the red diagonal bar from the top left to the
  // bottom right over it. No text. (Until 29 November 2026 the same ring with a cigarette was the
  // drawing of "het verbodsbord".)
  'w.verbodentoegang': verbodenBord,
} as Record<string, () => JSX.Element>;
