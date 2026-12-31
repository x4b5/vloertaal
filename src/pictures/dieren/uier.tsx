import { type JSX } from 'react';
import { PAL } from '../kit';
import { Koe } from '../echt/dieren';

/*
 * The cow of the sector Dieren (4 December 2026), copied from "de koe" (./koe.tsx) so the farm
 * words read as a set: a black-and-white dairy cow, side view, head to the left.
 */

export default {
  // "de uier": the udder — the cow of "de koe" whole, from the side, and a yellow ring round the pink
  // udder with its teats between the hind legs, so the eye goes there. (Before: the udder alone in a
  // round close-up window, which read as a glove.)
  'w.uier': () => (
    <g>
      <ellipse cx="60" cy="105" rx="50" ry="4" fill="#000" opacity=".14" />
      <Koe />
      <circle cx="81" cy="83" r="13" fill="none" stroke={PAL.yellow} strokeWidth="3.6" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
