import { stationshal, treinbord } from '../echt/slotronde';
import { stationZij } from '../echt/eenendertigste';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Clock } from '../kitMeer';

export default {
  // "het station": the station — a brick station building: a tall middle hall with a big clock in its
  // gable and a wide arched entrance, a lower wing on each side, and on the left wing a blue sign with
  // a white train front (the station sign).
  'w.station': () => (
    <g strokeLinejoin="round">
      {stationZij()}
      {/* The front, a little askew: we stand to its left */}
      <g transform="matrix(.87 -.1 0 1 15 2)">
      {stationshal()}
      <Clock cx={60} cy={44} r={11} hour={8} minute={0} rim={PAL.slate} rimShade={PAL.slateDark} />
      {/* The station sign: a blue square with a white train front */}
      {treinbord()}
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
