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
        <Inzittend who="amina" raam="M19.0 61.2L25.2 55.2L39.8 55.0L37.2 62.8Z" x={27.8} y={62.8} s={0.115} />
        <Inzittend who="henk" raam="M19.0 61.2L25.2 55.2L39.8 55.0L37.2 62.8Z" x={35.0} y={63.2} s={0.105} />
        <Inzittend who="jada" raam="M39.6 63.2L42.2 55.4L46.8 55.6L51.2 57.0L55.6 65.1Z" x={45.2} y={64.0} s={0.115} />
        <Inzittend who="bram" raam="M55.9 56.0L72.2 53.0L86.5 60.9L63.5 65.2Z" x={68.8} y={62.8} s={0.115} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
