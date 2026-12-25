import { stationshal, treinbord } from '../echt/slotronde';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Clock } from '../kitMeer';

export default {
  // "het station": the station — a brick station building: a tall middle hall with a big clock in its
  // gable and a wide arched entrance, a lower wing on each side, and on the left wing a blue sign with
  // a white train front (the station sign).
  'w.station': () => (
    <g strokeLinejoin="round">
      {stationshal()}
      <Clock cx={60} cy={44} r={11} hour={8} minute={0} rim={PAL.slate} rimShade={PAL.slateDark} />
      {treinbord()}
      {/* The station sign: a blue square with a white train front */}
    </g>
  ),
} as Record<string, () => JSX.Element>;
