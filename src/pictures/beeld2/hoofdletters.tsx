import { hoofdletters } from '../echt/vierde';
import type { JSX } from 'react';

export default {
  // "de hoofdletters": the capital letters (A, B, C) — the form of "invullen": the top field is written
  // in small joined writing; the name field under it, picked out in yellow, is a row of separate boxes,
  // and in every box one big, tall block that fills it from top to bottom: one capital per box ("Schrijf
  // je naam in hoofdletters"). Beside it the keyboard's capital key (the shift key, its hollow up arrow):
  // big letters. No real letters drawn.
  'w.hoofdletters': hoofdletters,
} as Record<string, () => JSX.Element>;
