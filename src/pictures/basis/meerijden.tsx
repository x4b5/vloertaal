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
        <Inzittend who="henk" raam="M55.9 56.0L72.2 53.0L86.5 60.9L63.5 65.2Z" x={68.8} y={62.8} s={0.115} />
        <Inzittend who="jada" raam="M39.6 63.2L42.2 55.4L46.8 55.6L51.2 57.0L55.6 65.1Z" x={45.2} y={64.0} s={0.115} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
