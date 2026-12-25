import { deurGroen } from './echt/panden';
import { melkkarton } from './echt/werkdingen';
import { hangslotDicht } from './echt/dagelijks';
import { onderdeel } from './echt/dagelijks';
import type { JSX } from 'react';
import { Calendar } from './kitMeer';
import { PAL } from './kit';

/**
 * Word pictures, group 33 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * Five words that were taught without a picture (`picture: false`) but are one plain thing to
 * draw (the owner's request, 2 November 2026: a picture where it helps, kept simple; no picture
 * where a drawing would be complex or could be mistaken for another word in the same lesson).
 */

export default {
  // "de deur": the door — a plain green door, closed, in its frame, with a yellow handle.
  // (The word's id is "bijzonderheid": the word became "de deur", the id stayed.)
  'w.bijzonderheid': () => deurGroen(),

  // "op slot": locked — a closed padlock: the steel shackle shut into a yellow body with a keyhole.
  'w.opslot': hangslotDicht,

  // "het onderdeel": the part (of a car or machine) — one grey cog with a hole in the middle.
  'w.onderdeel': onderdeel,

  // "het cijfer": the mark, the grade — a test paper with a big red 8 on it.
  'w.cijfer': () => (
    <g>
      <rect x="24" y="16" width="72" height="92" rx="5" fill={PAL.paperShade} />
      <rect x="24" y="12" width="72" height="92" rx="5" fill={PAL.white} />
      <path d="M34 26H66M34 35H58" stroke={PAL.mist} strokeWidth="4" strokeLinecap="round" />
      <circle cx="62" cy="55" r="11" fill="none" stroke={PAL.red} strokeWidth="7" />
      <circle cx="62" cy="80" r="13.5" fill="none" stroke={PAL.red} strokeWidth="7" />
    </g>
  ),

  // "de houdbaarheidsdatum": the best-before date — a carton of milk with a small calendar
  // (one day marked) in front of it.
  'w.houdbaarheidsdatum': () => (
    <g>
      {melkkarton()}
      <Calendar x={60} y={62} w={44} h={42} mark={6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
