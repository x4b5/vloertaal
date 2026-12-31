import { Inzittend } from '../basis/inzittend';
import { Auto } from '../echt/voertuigen';
import type { JSX } from 'react';
import { Ground, Move, PAL } from '../kit';

export default {
  // "meerijden": to ride along (in someone else's car) — a red car seen from the front: behind the
  // windscreen Henk drives (his hands on the wheel) and Jada rides along next to him, smiling. On the
  // intro card the car comes towards you down the road (once, slowly: a vehicle comes in).
  'w.meerijden': () => (
    <g>
      <Ground cx={60} cy={95} rx={52} ry={6} />
      <Move kind="slow" dx={-44} once>
        <Auto kleur={PAL.red} x={60} y={102} s={1.02} />
        <Inzittend who="henk" raam="M55.6 58.7L66.3 56L73.2 55.2L86.6 66.5L78.9 68.8L64.3 71.8Z" x={69} y={66.5} s={0.125} />
        <Inzittend who="jada" raam="M40.1 67.4L42.7 56.5L47.8 57.1L51.7 60.3L59.2 71.3Z" x={46.6} y={67} s={0.125} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
