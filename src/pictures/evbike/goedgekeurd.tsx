import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { Ground, PAL } from '../kit';
import { Car } from './parts';

export default {
  // "goedgekeurd": passed — the red car of "de APK" and beside it, big, a green round stamp with a white
  // tick: the car is OK. Its pair "afgekeurd" is the same car with a red cross.
  'w.goedgekeurd': () => (
    <g>
      <Ground cx={48} cy={104} rx={44} ry={4} />
      <g transform="translate(46 94) scale(0.86)">
        <Car body={PAL.red} />
      </g>
      <Tick x={86} y={36} r={24} color={PAL.ok} shade={PAL.okShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
