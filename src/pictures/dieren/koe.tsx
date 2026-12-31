import { type JSX } from 'react';
import { Ground } from '../kit';
import { Koe } from '../echt/dieren';

/*
 * The cow of the sector Dieren (4 December 2026): a black-and-white dairy cow, side view, head to
 * the left, standing on y 104. The same drawing (copied, not imported) is in "melken", "uier",
 * "oormerk", "voeren", "drinkbak", "melkrobot", "stal" and, smaller and brown-and-white, in "het
 * kalf", so the farm words read as a set. Change it here first, then in the copies.
 */

export default {
  // "de koe": the cow — a black-and-white dairy cow, side view, head to the left: the white body
  // with black patches, the pink udder with its teats between the hind legs, hooves, a friendly eye.
  'w.koe': () => (
    <g>
      <Ground cx={64} cy={104} rx={46} ry={4} />
      <g transform="translate(2 0)">
        <Koe />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
