import { blusKoker, blusLap } from '../echt/veilig';
import type { JSX } from 'react';
import { Hand, Move, SKIN } from '../kit';

export default {
  // "de blusdeken": the fire blanket — a red pouch on the wall with a white flame mark, and two hands
  // pulling the off-white blanket half out of its bottom by its two black tapes.
  // Once and slowly: the hands pull the blanket down out of the pouch.
  'w.blusdeken': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The blanket comes down out of the case, pulled by its tape */}
      <Move kind="from" dy={-30} once>
        {blusLap()}
        {/* A fist round each tape */}
        <Hand pose="fist" x={41} y={112} rotate={-4} scale={0.62} skin={SKIN.amina} sleeve={['#357646', '#2a5e38']} arm={70} />
        <Hand pose="fist" mirror x={95} y={111} rotate={4} scale={0.62} skin={SKIN.amina} sleeve={['#357646', '#2a5e38']} arm={70} />
      </Move>
      {blusKoker()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
