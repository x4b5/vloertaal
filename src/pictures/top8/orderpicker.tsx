import { pickerHek } from '../echt/magazijnwagens';
import { pickerKooi } from '../echt/magazijnwagens';
import { pickerAchter } from '../echt/magazijnwagens';
import type { JSX } from 'react';
import { Figure } from '../bust';
import { Move, PAL } from '../kit';

export default {
  // "de orderpicker": the order picker (the worker who collects the orders; also the small truck you stand
  // on to pick up high) — Jada stands in the yellow cage of an order-picker truck that has lifted her up
  // its steel mast to a high shelf of a blue rack; she reaches out with her hand scanner to a box there.
  // On the intro card the cage with Jada goes up the mast (once: she is lifted to the shelf).
  'w.orderpicker': () => (
    <g>
      {pickerAchter()}
      {/* The cage with Jada, lifted up; her arm out with the hand scanner */}
      <Move kind="from" dy={30} once>
        {pickerKooi()}
        <Figure who="jada" x={37} y={59.5} s={0.56} step={0.1} near={[[16, -58.500], [24.500, -66]]}>
          <g transform="translate(-13.400 -4.200)">
          <rect x="34" y="-73" width="17" height="10" rx="2.6" fill={PAL.slate} />
          <rect x="36.6" y="-64" width="6" height="9" rx="1.6" fill={PAL.slateDark} />
          <rect x="47" y="-71" width="3.6" height="6" rx="1" fill={PAL.red} />
          </g>
        </Figure>
        {pickerHek()}
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
