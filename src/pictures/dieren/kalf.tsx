import { type JSX } from 'react';
import { Ground } from '../kit';
import { Koe } from '../echt/dieren';

/*
 * The cow of the sector Dieren (4 December 2026), copied from "de koe" (./koe.tsx) so the farm
 * words read as a set: a black-and-white dairy cow, side view, head to the left.
 */

export default {
  // "het kalf": the calf — the cow of "de koe", young: smaller, brown-and-white, on longer legs,
  // with a bigger head and big eyes, no udder.
  'w.kalf': () => (
    <g>
      <Ground cx={62} cy={104} rx={40} ry={3.8} />
      <g transform="translate(11.4 10.4) scale(0.9)">
        <Koe kalf />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
