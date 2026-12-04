import type { JSX } from 'react';
import { PAL } from '../kit';

/** The slip: a straight top, a torn zigzag bottom edge. */
const zig = Array.from({ length: 15 }, (_, i) => `L${86 - i * 4} ${i % 2 ? 98 : 102}`).join('');
const SLIP = `M32 12H84Q86 12 86 14V98${zig}L30 98V14Q30 12 32 12Z`;

export default {
  // "het ontvangstbewijs": the receipt for what you handed in — a small paper slip torn off at the
  // bottom: a dark header line, a list of lines each with its small tick, a signature, and a round
  // stamp with a tick.
  'w.ontvangstbewijs': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <g transform="rotate(-4 58 58)">
        <path d={SLIP} fill={PAL.paperShade} transform="translate(0 3.5)" />
        <path d={SLIP} fill={PAL.white} />
        <path d="M76 12H84Q86 12 86 14V98L82 102L78 98L76 100Z" fill={PAL.paperShade} opacity=".55" />
        {/* The header and the list of what was handed in, each line ticked */}
        <path d="M38 22H70" stroke={PAL.steelDark} strokeWidth="3.6" />
        <path d="M38 36H62M38 47H58M38 58H64" stroke={PAL.line} strokeWidth="2.4" />
        <path d="M70 36L72.6 38.6L77.6 33M70 47L72.6 49.6L77.6 44M70 58L72.6 60.6L77.6 55" fill="none" stroke={PAL.blue} strokeWidth="2.4" />
        <path d="M38 68H78" stroke={PAL.mist} strokeWidth="1.6" strokeDasharray="3 4" />
        {/* The signature */}
        <path d="M38 86Q41 77 44 84T50 83Q53 78 55 85" fill="none" stroke={PAL.navy} strokeWidth="2" />
      </g>
      {/* The stamp: an ink ring with a tick, pressed on a little crooked */}
      <g transform="rotate(12 76 82)" opacity=".9">
        <circle cx="76" cy="82" r="15" fill="none" stroke={PAL.blue} strokeWidth="3.2" />
        <circle cx="76" cy="82" r="10.6" fill="none" stroke={PAL.blue} strokeWidth="1.4" />
        <path d="M70 82L74.4 86.4L82.4 77.6" fill="none" stroke={PAL.blue} strokeWidth="3.6" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
