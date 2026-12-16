import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

export default {
  // "het ziektebriefje" (BE): the sick note from your doctor — one sheet of paper with the red medical
  // cross at the top, grey lines (no words), the doctor's blue signature and round blue stamp at the
  // bottom. Not the clipboard of "de arbeidsarts", no person: only the note itself.
  'be.w.doorbetalen': () => (
    <g transform="rotate(-6 60 60)">
      {/* The sheet, with its depth edge */}
      <rect x="24" y="16" width="70" height="92" rx="2" fill={PAL.paperShade} transform="translate(3 4)" />
      <rect x="24" y="16" width="70" height="92" rx="2" fill={PAL.white} />
      <path d="M76 16H92A2 2 0 0 1 94 18V106A2 2 0 0 1 92 108H76Z" fill={PAL.paper} />
      {/* The medical cross in the top left: the red disc of the doctor's papers ("het recept"), not a
          red square, which reads as a flag (review, 16 December 2026) */}
      <circle cx="43" cy="35" r="13" fill={PAL.red} />
      <path d="M43 28V42M36 35H50" stroke={PAL.white} strokeWidth="5" strokeLinecap="round" />
      {/* Lines of text, as grey bars */}
      <path d="M62 28H86M62 38H80M32 58H86M32 68H86M32 78H70" stroke="#9aa5ab" strokeWidth="3.4" strokeLinecap="round" />
      {/* The doctor's signature and stamp */}
      <path d="M34 98Q38 88 42 96T50 94Q54 90 56 97Q60 92 64 96" fill="none" stroke={PAL.blue} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="80" cy="94" r="9" fill="none" stroke={PAL.sky} strokeWidth="2.6" />
      <circle cx="80" cy="94" r="4" fill={PAL.sky} opacity=".6" />
      <Shine d="M28 52V24" width={2.6} opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
