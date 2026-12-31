import { wasportaal, sopje, wasborstel } from '../echt/fabriek';
import type { JSX } from 'react';
import { Ground, PAL, r1 } from '../kit';
import { Car } from './parts';
import { Film } from '../film';

export default {
  // "de wasstraat": the car wash — a red car under the spray bar of a car wash, water raining down, white
  // foam on its roof and side, and in front of it the big round blue brush standing upright (its
  // bristles in bands) that it drives into.
  'w.wasstraat': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={58} cy={104} rx={52} ry={4} />
      {wasportaal()}
      {/* The car goes on slowly, the brush turns against it, the foam goes along */}
      <Film ms={4200} draw={(t) => (
        <>
          <g transform={`translate(${r1(-16 * (1 - t))} 0)`}>
            <g transform="translate(46 94) scale(0.86)"><Car body={PAL.red} /></g>
            {sopje()}
          </g>
          {wasborstel(Math.floor(t * 48) % 6)}
        </>
      )} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
