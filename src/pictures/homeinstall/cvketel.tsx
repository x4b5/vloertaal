import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

export default {
  // "de cv-ketel": the central-heating boiler — a white wall-hung combi boiler (its grey shade side and
  // depth edge, so it reads on the white card) with a small dark display showing an orange flame and two
  // buttons, and under it its pipes going down: three copper pipes with their taps and the yellow gas pipe.
  'w.cvketel': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The pipes under it */}
      <g strokeWidth="5">
        <path d="M40 86V112" stroke={PAL.clay} />
        <path d="M52 86V112" stroke={PAL.clay} />
        <path d="M68 86V112" stroke={PAL.yellow} />
        <path d="M80 86V112" stroke={PAL.clay} />
      </g>
      <g fill={PAL.brass}>
        <rect x="36" y="94" width="8" height="6" rx="1" />
        <rect x="48" y="94" width="8" height="6" rx="1" />
        <rect x="76" y="94" width="8" height="6" rx="1" />
      </g>
      <rect x="64" y="94" width="8" height="6" rx="1" fill={PAL.yellowDark} />
      {/* The casing: depth edge, body, shade side */}
      <rect x="28" y="10" width="64" height="78" rx="4" fill={PAL.steel} transform="translate(2.6 3)" />
      <rect x="28" y="10" width="64" height="78" rx="4" fill={PAL.paper} />
      <path d="M82 10H88Q92 10 92 14V84Q92 88 88 88H82Z" fill={PAL.paperShade} />
      <path d="M28 72H92" stroke={PAL.silver} strokeWidth="1.6" />
      {/* The display with the flame, and the buttons */}
      <rect x="40" y="26" width="34" height="20" rx="2" fill={PAL.slateDark} />
      <path d="M57 30Q66 38 63 42Q61 44 57 44Q52 44 51 41Q50 36 55 33Q55 37 57 38Q58 34 57 30Z" fill={PAL.orange} />
      <path d="M57 44Q54 44 54 41Q55 38 57 37Q59 40 59 42Q59 44 57 44Z" fill={PAL.yellow} />
      <circle cx="46" cy="58" r="3.6" fill={PAL.steel} />
      <circle cx="58" cy="58" r="3.6" fill={PAL.steel} />
      <circle cx="70" cy="58" r="2.4" fill={PAL.lime} />
      <Shine d="M33 18V64" width={2.6} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
