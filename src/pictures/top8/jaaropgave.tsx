import type { JSX } from 'react';
import { Calendar } from '../kitMeer';
import { PAL, Shine } from '../kit';

export default {
  // "de jaaropgave": the annual statement (a paper from your employer with your pay of the whole year) —
  // one sheet: at the top a plain company mark (a blue square with a white roof shape, no real logo) and
  // two address lines; on it a calendar page of twelve months (the whole year); at its bottom corner a big
  // gold coin (the pay). No text or digits.
  'w.jaaropgave': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <rect x="18" y="10" width="70" height="96" rx="4" fill={PAL.paperShade} transform="translate(3 4)" />
      <rect x="18" y="10" width="70" height="96" rx="4" fill={PAL.white} />
      {/* The company mark and address */}
      <rect x="25" y="17" width="15" height="15" rx="3" fill={PAL.blue} />
      <path d="M28 28L32.5 22L37 28Z" fill={PAL.white} />
      <path d="M46 20H72M46 27H62" stroke={PAL.line} strokeWidth="2.6" />
      {/* The year: twelve months */}
      <Calendar x={26} y={40} w={54} h={46} mark={-1} />
      <path d="M26 96H56" stroke={PAL.line} strokeWidth="2.6" />
      <Shine d="M22 20Q22 14 27 13.5" width={2.4} opacity={0.5} />
      {/* The pay: a big coin */}
      <circle cx="88" cy="88" r="20" fill={PAL.yellowShade} />
      <circle cx="86.6" cy="86.4" r="19" fill={PAL.yellow} />
      <circle cx="86.6" cy="86.4" r="13" fill="none" stroke={PAL.yellowShade} strokeWidth="2.6" />
      <Shine d="M74 80Q76 72 84 70" width={3} opacity={0.7} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
