import type { JSX } from 'react';
import { ExclaimMark } from '../kitMeer';
import { PAL } from '../kit';

export default {
  // "verdacht": suspicious — an e-mail envelope on a fishing hook (the fishing of "de oplichter":
  // someone is fishing for your data), with a small orange warning triangle at its corner: this
  // mail is not to be trusted. A memory picture ('hook').
  'w.verdacht': () => (
    <g strokeLinejoin="round">
      {/* The fishing line from above, down to the hook's eye */}
      <path d="M62 2V22" stroke={PAL.line} strokeWidth="2" strokeLinecap="round" />
      {/* The envelope, a little tilted, hanging on the hook */}
      <g transform="rotate(-6 58 68)">
        <rect x="14" y="40" width="88" height="60" rx="5" fill={PAL.paperShade} transform="translate(0 4)" />
        <rect x="14" y="40" width="88" height="60" rx="5" fill={PAL.white} />
        <path d="M17 44L58 74L99 44" fill="none" stroke={PAL.mist} strokeWidth="4" strokeLinecap="round" />
        <path d="M17 97L46 66M99 97L70 66" fill="none" stroke={PAL.paperShade} strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* The hook: the eye, the shank down over the flap, the bend and the barbed point through the paper */}
      <circle cx="62" cy="25" r="3.6" fill="none" stroke={PAL.steelDark} strokeWidth="2.6" />
      <path d="M62 29V58Q62 68 53 68Q45 68 45 59V55" fill="none" stroke={PAL.steelDark} strokeWidth="4" strokeLinecap="round" />
      <path d="M45 53L42 60L48 58Z" fill={PAL.steelDark} stroke={PAL.steelDark} strokeWidth="1.6" />
      <path d="M63.6 33V50" stroke={PAL.mist} strokeWidth="1.3" strokeLinecap="round" opacity=".8" />
      {/* The warning: a small orange triangle at the corner */}
      <path d="M94 74L111 104H77Z" fill={PAL.orangeShade} transform="translate(0 2.4)" stroke={PAL.orangeShade} strokeWidth="5" />
      <path d="M94 74L111 104H77Z" fill={PAL.orange} stroke={PAL.orange} strokeWidth="5" />
      <ExclaimMark x={94} y={92} size={19} color={PAL.white} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
