import { benzinekan, gevaarkast } from '../echt/dagding';
import type { JSX } from 'react';
import { Hand, Move, PAL, SKIN } from '../kit';

export default {
  // "opbergen": to put away — a yellow cabinet for hazardous products, its door open to the left with a
  // red lock on its edge; a hand puts a red product can with a small hazard diamond on the shelf, next to
  // a can that is already there.
  // Once and slowly: the hand puts the can in (it happens once).
  'w.opbergen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {gevaarkast()}
      {/* The hand puts the red can on the top shelf */}
      <Move kind="from" dx={-30} dy={-8} once>
        {benzinekan()}
        {/* The handle on top of the can, through his fist */}
        <path d="M61 32V27Q61 24 64 24H77Q80 24 80 27V32" fill="none" stroke="#8e1f17" strokeWidth="4" />
        <Hand pose="grip" x={69} y={15.500} rotate={172} scale={0.52} skin={SKIN.henk} sleeve={['#3d5a80', PAL.navyShade]} arm={84} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
