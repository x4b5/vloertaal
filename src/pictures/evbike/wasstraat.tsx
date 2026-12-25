import { wasportaal, sopje, wasborstel } from '../echt/fabriek';
import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Car } from './parts';

export default {
  // "de wasstraat": the car wash — a red car under the spray bar of a car wash, water raining down, white
  // foam on its roof and side, and in front of it the big round blue brush standing upright (its
  // bristles in bands) that it drives into.
  'w.wasstraat': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={58} cy={104} rx={52} ry={4} />
      {wasportaal()}
      <g transform="translate(46 94) scale(0.86)">
        <Car body={PAL.red} />
      </g>
      {sopje()}
      {wasborstel()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
