import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

export default {
  // "verboden toegang": no entry — a round sign as in ISO 7010 (P004, no thoroughfare): a thick red
  // ring, white inside, a black walking figure, and the red diagonal bar from the top left to the
  // bottom right over it. No text. (Until 29 November 2026 the same ring with a cigarette was the
  // drawing of "het verbodsbord".)
  'w.verbodentoegang': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The depth edge and the red ring */}
      <circle cx="60" cy="63" r="48" fill={PAL.redShade} />
      <circle cx="60" cy="59" r="48" fill={PAL.red} />
      {/* The white field, a light shade on its right */}
      <circle cx="60" cy="59" r="36" fill={PAL.white} />
      <path d="M86 34A36 36 0 0 1 60 95A40 40 0 0 0 86 34Z" fill={PAL.paperShade} />
      {/* The walking figure, going right */}
      <circle cx="62" cy="32" r="6" fill={PAL.ink} />
      <g stroke={PAL.ink} fill="none">
        <path d="M60 42L56 64" strokeWidth="9" />
        <path d="M59 46L68 56L74 54M59 46L50 52L46 60" strokeWidth="5" />
        <path d="M56 64L66 74L66 86M56 64L50 76L42 80" strokeWidth="6" />
      </g>
      {/* The red bar, top left to bottom right */}
      <path d="M35 34L85 84" stroke={PAL.red} strokeWidth="10" strokeLinecap="butt" />
      <Shine d="M22 44Q30 22 52 14" width={4} opacity={0.55} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
