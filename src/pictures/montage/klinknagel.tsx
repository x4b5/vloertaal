import { klinknagel } from '../echt/werkplaats';
import type { JSX } from 'react';

export default {
  // "de klinknagel": the rivet — big, cut through the middle: two plates lie on each other (a blue one
  // on a navy one, their cut faces towards us), and the rivet holds them together: a round domed head
  // on top, the shank through the hole in both plates, and below them the shank squashed flat into a
  // second, wider head. The plates' cut faces are lighter than their tops, so it reads as a section.
  'w.klinknagel': () => (
    <g>
      {klinknagel()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
