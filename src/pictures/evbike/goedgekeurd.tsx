import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { Ground, PAL } from '../kit';
import { Car } from './parts';

export default {
  // "goedgekeurd": passed — the red car of "de APK" and beside it, big, a green round stamp with a white
  // tick: the car is OK. Its pair "afgekeurd" is the same car with a red cross.
  'w.goedgekeurd': () => (
    <g>
      <Ground cx={58} cy={107} rx={54} ry={5} />
      <g transform="translate(56 96) scale(1.12)">
        <Car body={PAL.red} />
      </g>
      <Tick x={94} y={28} r={19} color={PAL.ok} shade={PAL.okShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
