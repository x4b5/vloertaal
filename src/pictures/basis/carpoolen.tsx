import { Inzittend } from '../basis/inzittend';
import { Ground } from '../kit';
import { Auto } from '../echt/voertuigen';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';

export default {
  // "carpoolen": to carpool (drive to work together in one car) — one small blue car, full: four
  // colleagues in its windows (two in front, two in the back), on the road. On the intro card the car
  // drives in from the left and stops (once, slowly: a vehicle comes in).
  'w.carpoolen': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={95} rx={52} ry={6} />
      <Move kind="slow" dx={-44} once>
        <Auto kleur={PAL.blue} x={60} y={102} s={1.02} />
        <Inzittend who="amina" raam="M15.5 63.4L23.4 56.7L40.8 56.4L38.2 67.2Z" x={25.6} y={65} s={0.12} />
        <Inzittend who="henk" raam="M15.5 63.4L23.4 56.7L40.8 56.4L38.2 67.2Z" x={33.6} y={65.6} s={0.115} />
        <Inzittend who="jada" raam="M40.1 67.4L42.7 56.5L47.8 57.1L51.7 60.3L59.2 71.3Z" x={46.6} y={67} s={0.125} />
        <Inzittend who="bram" raam="M55.6 58.7L66.3 56L73.2 55.2L86.6 66.5L78.9 68.8L64.3 71.8Z" x={69} y={66.5} s={0.125} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
