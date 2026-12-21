import type { JSX } from 'react';
import { PAL, Shade } from '../kit';

export default {
  // "anoniem": without your name (anonymous) — a report form: the message is written (grey lines),
  // but at the top the place for who sent it is a dashed outline of a person and the name field is
  // dashed and empty (the dashed outline: not there). Calm, no hidden face. A memory picture ('hook').
  'w.anoniem': () => (
    <g strokeLinejoin="round">
      {/* The sheet */}
      <rect x="20" y="12" width="80" height="96" rx="5" fill={PAL.mist} transform="translate(0 4)" />
      <Shade color={PAL.paperShade} opacity={1} at={[106, 60, 12, 96]}>
        <rect x="20" y="12" width="80" height="96" rx="5" fill={PAL.paper} />
      </Shade>
      {/* Who: a dashed person in a dashed frame, and a dashed empty name field */}
      <rect x="28" y="20" width="26" height="28" rx="3" fill={PAL.white} stroke={PAL.line} strokeWidth="2.4" strokeDasharray="4.4 3.4" />
      <circle cx="41" cy="30" r="5.6" fill="none" stroke={PAL.steel} strokeWidth="2.6" strokeDasharray="3.6 2.8" />
      <path d="M31.4 46Q32 38 41 38Q50 38 50.6 46" fill="none" stroke={PAL.steel} strokeWidth="2.6" strokeDasharray="3.6 2.8" strokeLinecap="round" />
      <rect x="58" y="28" width="34" height="12" rx="2.4" fill={PAL.white} stroke={PAL.line} strokeWidth="2.4" strokeDasharray="4.4 3.4" />
      {/* What: the message, written */}
      <path d="M29 60H91M29 70H86M29 80H91M29 90H74" stroke={PAL.steelDark} strokeWidth="3.4" strokeLinecap="round" opacity=".55" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
