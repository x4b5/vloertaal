import { kies } from '../echt/veertiende';
import { rotplek } from '../echt/tweeentwintigste';
import type { JSX } from 'react';

/** A big molar: a crown with two cusps on top and two roots, seen from the front. */
export default {
  // "het gaatje": the cavity (a small hole in a tooth) — one big clean molar with a small dark hole in
  // the top, between its two cusps (a dark hole, no patch: unlike "de vulling"). Friendly, no pain marks.
  'w.gaatje': () => <g>{kies()}{rotplek()}</g>,
} as Record<string, () => JSX.Element>;
