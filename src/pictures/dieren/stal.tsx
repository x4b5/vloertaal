import { stalbouw, staldak } from '../echt/slotronde3';
import { type JSX } from 'react';
import { Koe } from '../echt/dieren';

/*
 * The cow of the sector Dieren (4 December 2026), copied from "de koe" (./koe.tsx) so the farm
 * words read as a set: a black-and-white dairy cow, side view, head to the left.
 */

export default {
  // "de stal": the cowshed — the gable end of a stable: a dark roof with its open ridge, the gable
  // in wooden boards, concrete posts, and through the open front the cow of "de koe" standing in
  // the dark inside.
  'w.stal': () => (
    <g>
      {stalbouw()}
      <g transform="translate(26 46) scale(0.57)">
        <Koe />
      </g>
      {staldak()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
